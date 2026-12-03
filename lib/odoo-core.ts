/* Logica pură a integrării cu Odoo CRM: configurare, mapare câmpuri, apel API.
   Fără bază de date și fără `server-only`, ca să poată fi testată direct
   (vezi tests/odoo.test.ts). Partea cu baza de date e în lib/odoo.ts. */

import type { ServiceCode } from "./content";

export type OdooConfig = {
  url: string; // ex. http://localhost:8069 (fără / la final)
  db: string;
  apiKey: string;
  teamId: number;
  sourceId?: number; // sursa UTM „Site web”
  mediumId?: number; // mediul UTM „Website”
  tagIds: Partial<Record<ServiceCode, number>>;
  timeoutMs: number;
};

/** Ce știm despre un lead din baza site-ului (exact cât trebuie pentru Odoo). */
export type LeadForOdoo = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  service: string | null;
  consentAt: Date | null;
  consentTextVersion: string | null;
  odooAttempts: number;
};

function toInt(v: string | undefined): number | undefined {
  if (!v) return undefined;
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

/** „existing:1, odoo:2" → { existing: 1, odoo: 2 }. Ignoră ce nu înțelege. */
export function parseTagIds(raw: string | undefined): Partial<Record<ServiceCode, number>> {
  const out: Partial<Record<ServiceCode, number>> = {};
  for (const part of (raw || "").split(",")) {
    const [code, id] = part.split(":").map((s) => s.trim());
    const n = toInt(id);
    if (code && n) out[code as ServiceCode] = n;
  }
  return out;
}

/** Configurarea din variabilele de mediu. `null` = integrarea e oprită. */
export function readOdooConfig(env: Record<string, string | undefined> = process.env): OdooConfig | null {
  const url = env.ODOO_URL?.trim().replace(/\/+$/, "");
  const db = env.ODOO_DB?.trim();
  const apiKey = env.ODOO_API_KEY?.trim();
  const teamId = toInt(env.ODOO_TEAM_ID);
  if (!url || !db || !apiKey || !teamId) return null;
  return {
    url,
    db,
    apiKey,
    teamId,
    sourceId: toInt(env.ODOO_SOURCE_ID),
    mediumId: toInt(env.ODOO_MEDIUM_ID),
    tagIds: parseTagIds(env.ODOO_TAG_IDS),
    timeoutMs: toInt(env.ODOO_TIMEOUT_MS) ?? 5000,
  };
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Data în ora Moldovei, ex. „2026-11-26 21:03”. */
export function formatChisinau(d: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Chisinau",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(d);
  const g = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${g("year")}-${g("month")}-${g("day")} ${g("hour")}:${g("minute")}`;
}

/** Marcajul unic pus în descriere: după el găsim lead-ul în Odoo la o retrimitere. */
export function siteRef(leadId: string) {
  return `Ref. site: ${leadId}`;
}

/** Descrierea (câmp HTML în Odoo): mesajul, consimțământul, referința. */
export function buildDescription(lead: LeadForOdoo) {
  const lines: string[] = [];
  if (lead.message) {
    lines.push(`<p>${escapeHtml(lead.message).replace(/\r?\n/g, "<br>")}</p>`);
  }
  if (lead.consentAt) {
    const v = lead.consentTextVersion ? `, text v${escapeHtml(lead.consentTextVersion)}` : "";
    lines.push(`<p>Consimțământ prelucrare date: da, ${formatChisinau(lead.consentAt)} (Europe/Chisinau)${v}</p>`);
  }
  lines.push(`<p><small>${escapeHtml(siteRef(lead.id))}</small></p>`);
  return lines.join("");
}

/** Valorile pentru `crm.lead.create` (vezi specificația, secțiunea 4). */
export function buildLeadVals(lead: LeadForOdoo, cfg: OdooConfig): Record<string, unknown> {
  const vals: Record<string, unknown> = {
    name: `Site: ${lead.name}`,
    contact_name: lead.name,
    email_from: lead.email,
    description: buildDescription(lead),
    type: "opportunity",
    team_id: cfg.teamId,
    user_id: false, // nerepartizat: altfel responsabil ar deveni utilizatorul tehnic
  };
  if (lead.phone) vals.phone = lead.phone;
  if (cfg.sourceId) vals.source_id = cfg.sourceId;
  if (cfg.mediumId) vals.medium_id = cfg.mediumId;
  const tagId = lead.service ? cfg.tagIds[lead.service as ServiceCode] : undefined;
  if (tagId) vals.tag_ids = [[6, 0, [tagId]]];
  return vals;
}

export class OdooError extends Error {}

type FetchLike = typeof fetch;

/** Un apel JSON-2: POST /json/2/<model>/<method>. Mesajele de eroare nu conțin cheia. */
export async function callOdoo(
  cfg: OdooConfig,
  model: string,
  method: string,
  body: Record<string, unknown>,
  fetchImpl: FetchLike = fetch,
): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), cfg.timeoutMs);
  let res: Response;
  try {
    res = await fetchImpl(`${cfg.url}/json/2/${model}/${method}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `bearer ${cfg.apiKey}`,
        "X-Odoo-Database": cfg.db,
      },
      body: JSON.stringify(body),
      signal: ctrl.signal,
      cache: "no-store",
    });
  } catch (e: any) {
    throw new OdooError(e?.name === "AbortError" ? `timeout după ${cfg.timeoutMs} ms` : `Odoo indisponibil (${e?.cause?.code || e?.message || "rețea"})`);
  } finally {
    clearTimeout(timer);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (data && typeof data === "object" && "message" in data ? String((data as any).message) : res.statusText) || "eroare";
    throw new OdooError(`HTTP ${res.status}: ${msg.slice(0, 200)}`);
  }
  return data;
}

/**
 * Creează oportunitatea în Odoo și întoarce ID-ul ei.
 * La o retrimitere (odooAttempts > 0) caută întâi după „Ref. site”: dacă prima
 * încercare a ajuns în Odoo dar răspunsul s-a pierdut (timeout), nu facem dublură.
 */
export async function pushLeadToOdoo(lead: LeadForOdoo, cfg: OdooConfig, fetchImpl: FetchLike = fetch): Promise<number> {
  if (lead.odooAttempts > 0) {
    const found = await callOdoo(cfg, "crm.lead", "search", {
      domain: [["description", "ilike", siteRef(lead.id)]],
      limit: 1,
      context: { active_test: false },
    }, fetchImpl);
    if (Array.isArray(found) && typeof found[0] === "number") return found[0];
  }
  const ids = await callOdoo(cfg, "crm.lead", "create", { vals_list: [buildLeadVals(lead, cfg)] }, fetchImpl);
  if (!Array.isArray(ids) || typeof ids[0] !== "number") {
    throw new OdooError("răspuns neașteptat de la Odoo");
  }
  return ids[0];
}
