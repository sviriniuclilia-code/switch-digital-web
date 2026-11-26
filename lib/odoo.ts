import "server-only";
import { and, asc, eq, isNull, lt } from "drizzle-orm";
import { db } from "./db";
import { leads } from "./schema";
import { pushLeadToOdoo, readOdooConfig, type LeadForOdoo } from "./odoo-core";

/* Sincronizarea lead-urilor din baza site-ului către Odoo CRM.
   Regula de bază: lead-ul e deja salvat local ÎNAINTE de orice apel către Odoo,
   deci o eroare aici nu pierde niciodată un lead. */

export const MAX_AUTO_ATTEMPTS = 10;

export type SyncResult =
  | { status: "sent"; odooId: number }
  | { status: "already"; odooId: number }
  | { status: "failed"; error: string }
  | { status: "disabled" }
  | { status: "missing" };

let warnedDisabled = false;

/** Trimite un lead în Odoo (dacă nu a fost deja) și salvează rezultatul. */
export async function syncLead(id: string): Promise<SyncResult> {
  const cfg = readOdooConfig();
  if (!cfg) {
    if (!warnedDisabled) {
      console.warn("[odoo] Integrarea e oprită: lipsesc ODOO_URL / ODOO_DB / ODOO_API_KEY / ODOO_TEAM_ID.");
      warnedDisabled = true;
    }
    return { status: "disabled" };
  }

  const [row] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!row) return { status: "missing" };
  if (row.odooId) return { status: "already", odooId: row.odooId };

  const lead: LeadForOdoo = {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    message: row.message,
    service: row.service,
    consentAt: row.consentAt,
    consentTextVersion: row.consentTextVersion,
    odooAttempts: row.odooAttempts,
  };

  try {
    const odooId = await pushLeadToOdoo(lead, cfg);
    await db
      .update(leads)
      .set({ odooId, odooSyncedAt: new Date(), odooError: null, odooAttempts: row.odooAttempts + 1 })
      .where(and(eq(leads.id, id), isNull(leads.odooId)));
    return { status: "sent", odooId };
  } catch (e: any) {
    const error = String(e?.message || e).slice(0, 300);
    await db
      .update(leads)
      .set({ odooError: error, odooAttempts: row.odooAttempts + 1 })
      .where(eq(leads.id, id));
    console.error(`[odoo] Lead ${id} netrimis: ${error}`);
    return { status: "failed", error };
  }
}

/** Retrimite lead-urile netrimise, cele mai vechi întâi. Folosit de cron și de /admin. */
export async function syncPending(opts: { limit?: number; maxAttempts?: number } = {}) {
  const limit = opts.limit ?? 20;
  const maxAttempts = opts.maxAttempts ?? MAX_AUTO_ATTEMPTS;
  if (!readOdooConfig()) return { disabled: true, sent: 0, failed: 0, checked: 0 };

  const pending = await db
    .select({ id: leads.id })
    .from(leads)
    .where(and(isNull(leads.odooId), lt(leads.odooAttempts, maxAttempts)))
    .orderBy(asc(leads.createdAt))
    .limit(limit);

  let sent = 0;
  let failed = 0;
  for (const { id } of pending) {
    const r = await syncLead(id);
    if (r.status === "sent" || r.status === "already") sent++;
    else if (r.status === "failed") failed++;
  }
  return { disabled: false, sent, failed, checked: pending.length };
}
