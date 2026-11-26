import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";
import { leads } from "@/lib/schema";
import { leadSchema } from "@/lib/validation";
import { rateLimit, clientIp } from "@/lib/ratelimit";
import { CONSENT_VERSION } from "@/lib/content";
import { syncLead } from "@/lib/odoo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const rl = rateLimit(`lead:${ip}`, 5, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: "Prea multe cereri. Încearcă mai târziu." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cerere invalidă." }, { status: 400 });
  }

  // honeypot: dacă e completat, e un bot. Îi răspundem „succes” fără să salvăm nimic,
  // înainte de validare, ca să nu afle ce câmpuri lipsesc.
  if (body && typeof body === "object" && (body as any).company) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const consentMissing = parsed.error.issues.some((i) => i.path[0] === "consent");
    return NextResponse.json(
      { ok: false, error: consentMissing ? "Trebuie să fii de acord cu prelucrarea datelor." : "Datele nu sunt valide." },
      { status: 400 },
    );
  }

  const { name, email, phone, message, service, lang } = parsed.data;
  let id: string;
  try {
    await ensureSchema();
    const [row] = await db
      .insert(leads)
      .values({
        name,
        email,
        phone: phone || null,
        message: message || null,
        service: service || null,
        lang: lang || null,
        consentAt: new Date(),
        consentTextVersion: CONSENT_VERSION,
      })
      .returning({ id: leads.id });
    id = row.id;
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Eroare de server." }, { status: 500 });
  }

  // Lead-ul e salvat. Trimiterea în Odoo nu poate strica răspunsul pentru vizitator:
  // dacă eșuează, lead-ul rămâne „netrimis” și îl reia cron-ul sau butonul din /admin.
  try {
    await syncLead(id);
  } catch (e) {
    console.error("[odoo] Eroare neașteptată la sincronizare:", e);
  }

  return NextResponse.json({ ok: true });
}
