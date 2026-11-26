import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db, ensureSchema } from "@/lib/db";
import { leads } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import { verifySession, SESSION_COOKIE } from "@/lib/auth";
import { syncLead, syncPending } from "@/lib/odoo";
import { readOdooConfig } from "@/lib/odoo-core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function requireAdmin() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return await verifySession(token);
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  await ensureSchema();
  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(500);
  // Doar adresa Odoo (pentru linkuri), niciodată cheia.
  const cfg = readOdooConfig();
  return NextResponse.json({ ok: true, leads: rows, odooUrl: cfg?.url ?? null });
}

export async function PATCH(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body?.id || !body?.status) return NextResponse.json({ ok: false }, { status: 400 });
  await db.update(leads).set({ status: String(body.status) }).where(eq(leads.id, String(body.id)));
  return NextResponse.json({ ok: true });
}

/** „Retrimite în Odoo”: un lead (`{ id }`) sau toate cele netrimise (`{}`).
 *  Manual, deci fără limita de încercări a cron-ului. */
export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ ok: false }, { status: 401 });
  await ensureSchema();
  const body = await req.json().catch(() => ({}));
  if (body?.id) {
    const result = await syncLead(String(body.id));
    return NextResponse.json({ ok: result.status === "sent" || result.status === "already", result });
  }
  const summary = await syncPending({ limit: 100, maxAttempts: Number.MAX_SAFE_INTEGER });
  return NextResponse.json({ ok: !summary.disabled, summary });
}
