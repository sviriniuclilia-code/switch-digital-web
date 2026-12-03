// Teste pentru logica de sincronizare cu Odoo (lib/odoo-core.ts).
// Rulare: npm test   (runner-ul inclus în Node 22.18+ / 24, fără dependențe)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildDescription,
  buildLeadVals,
  formatChisinau,
  parseTagIds,
  pushLeadToOdoo,
  readOdooConfig,
  OdooError,
  type LeadForOdoo,
  type OdooConfig,
} from "../lib/odoo-core.ts";

const cfg: OdooConfig = {
  url: "http://odoo.test",
  db: "dev",
  apiKey: "cheie-secreta-de-test",
  teamId: 1,
  sourceId: 15,
  mediumId: 1,
  tagIds: { existing: 1, odoo: 2 },
  timeoutMs: 1000,
};

const lead = (over: Partial<LeadForOdoo> = {}): LeadForOdoo => ({
  id: "11111111-2222-3333-4444-555555555555",
  name: "Ion Test",
  email: "ion@example.com",
  phone: "+37360000000",
  message: "Bună ziua",
  service: "odoo",
  consentAt: new Date("2026-11-26T19:03:00Z"),
  consentTextVersion: "2026-11",
  odooAttempts: 0,
  ...over,
});

/** fetch fals: răspunde din listă, în ordine, și ține minte cererile. */
function fakeFetch(responses: Array<{ status: number; body: unknown } | Error>) {
  const calls: Array<{ url: string; init: any; body: any }> = [];
  const impl = (async (url: string, init: any) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    const r = responses.shift();
    if (!r) throw new Error("niciun răspuns pregătit");
    if (r instanceof Error) throw r;
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { "Content-Type": "application/json" } });
  }) as unknown as typeof fetch;
  return { impl, calls };
}

test("readOdooConfig: oprită dacă lipsește oricare variabilă obligatorie", () => {
  const full = { ODOO_URL: "http://x/", ODOO_DB: "dev", ODOO_API_KEY: "k", ODOO_TEAM_ID: "1" };
  assert.ok(readOdooConfig(full));
  for (const key of Object.keys(full)) {
    assert.equal(readOdooConfig({ ...full, [key]: "" }), null, `fără ${key}`);
  }
  assert.equal(readOdooConfig(full)!.url, "http://x", "fără / la final");
  assert.equal(readOdooConfig({ ...full, ODOO_TEAM_ID: "abc" }), null);
});

test("parseTagIds: citește perechile valide și ignoră restul", () => {
  assert.deepEqual(parseTagIds("existing:1, odoo:2,gresit,automation:x"), { existing: 1, odoo: 2 });
  assert.deepEqual(parseTagIds(undefined), {});
});

test("buildLeadVals: maparea din specificație", () => {
  const v = buildLeadVals(lead(), cfg);
  assert.equal(v.name, "Site: Ion Test");
  assert.equal(v.contact_name, "Ion Test");
  assert.equal(v.email_from, "ion@example.com");
  assert.equal(v.phone, "+37360000000");
  assert.equal(v.type, "opportunity");
  assert.equal(v.team_id, 1);
  assert.equal(v.user_id, false);
  assert.equal(v.source_id, 15);
  assert.equal(v.medium_id, 1);
  assert.deepEqual(v.tag_ids, [[6, 0, [2]]]);
});

test("buildLeadVals: fără serviciu sau telefon, câmpurile lipsesc", () => {
  const v = buildLeadVals(lead({ service: null, phone: null }), cfg);
  assert.equal("tag_ids" in v, false);
  assert.equal("phone" in v, false);
  // serviciu fără etichetă configurată
  assert.equal("tag_ids" in buildLeadVals(lead({ service: "consulting" }), cfg), false);
});

test("buildDescription: escapează HTML, include consimțământul și referința", () => {
  const d = buildDescription(lead({ message: "<script>x</script>\nrândul 2" }));
  assert.ok(d.includes("&lt;script&gt;x&lt;/script&gt;<br>rândul 2"));
  assert.ok(!d.includes("<script>"));
  assert.ok(d.includes("Consimțământ prelucrare date: da, 2026-11-26 21:03 (Europe/Chisinau), text v2026-11"));
  assert.ok(d.includes("Ref. site: 11111111-2222-3333-4444-555555555555"));
});

test("formatChisinau: ora Moldovei (UTC+2 iarna, UTC+3 vara)", () => {
  assert.equal(formatChisinau(new Date("2026-01-15T10:00:00Z")), "2026-01-15 12:00");
  assert.equal(formatChisinau(new Date("2026-07-15T10:00:00Z")), "2026-07-15 13:00");
});

test("pushLeadToOdoo: prima încercare face create, cu antetele corecte", async () => {
  const f = fakeFetch([{ status: 200, body: [42] }]);
  assert.equal(await pushLeadToOdoo(lead(), cfg, f.impl), 42);
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].url, "http://odoo.test/json/2/crm.lead/create");
  assert.equal(f.calls[0].init.headers.Authorization, "bearer cheie-secreta-de-test");
  assert.equal(f.calls[0].init.headers["X-Odoo-Database"], "dev");
  assert.equal(f.calls[0].body.vals_list.length, 1);
});

test("pushLeadToOdoo: la retrimitere, dacă există deja în Odoo, nu face dublură", async () => {
  const f = fakeFetch([{ status: 200, body: [7] }]);
  assert.equal(await pushLeadToOdoo(lead({ odooAttempts: 1 }), cfg, f.impl), 7);
  assert.equal(f.calls.length, 1);
  assert.ok(f.calls[0].url.endsWith("/crm.lead/search"));
  assert.deepEqual(f.calls[0].body.domain, [["description", "ilike", "Ref. site: 11111111-2222-3333-4444-555555555555"]]);
});

test("pushLeadToOdoo: la retrimitere, dacă nu există, îl creează", async () => {
  const f = fakeFetch([{ status: 200, body: [] }, { status: 200, body: [43] }]);
  assert.equal(await pushLeadToOdoo(lead({ odooAttempts: 3 }), cfg, f.impl), 43);
  assert.ok(f.calls[1].url.endsWith("/crm.lead/create"));
});

test("pushLeadToOdoo: erorile Odoo devin OdooError, fără cheia în mesaj", async () => {
  const f = fakeFetch([{ status: 401, body: { message: "Invalid apikey" } }]);
  await assert.rejects(pushLeadToOdoo(lead(), cfg, f.impl), (e: Error) => {
    assert.ok(e instanceof OdooError);
    assert.match(e.message, /HTTP 401: Invalid apikey/);
    assert.ok(!e.message.includes(cfg.apiKey));
    return true;
  });
});

test("pushLeadToOdoo: Odoo oprit → OdooError", async () => {
  const err = Object.assign(new TypeError("fetch failed"), { cause: { code: "ECONNREFUSED" } });
  const f = fakeFetch([err]);
  await assert.rejects(pushLeadToOdoo(lead(), cfg, f.impl), /Odoo indisponibil \(ECONNREFUSED\)/);
});

test("pushLeadToOdoo: răspuns neașteptat → OdooError", async () => {
  const f = fakeFetch([{ status: 200, body: { ciudat: true } }]);
  await assert.rejects(pushLeadToOdoo(lead(), cfg, f.impl), OdooError);
});
