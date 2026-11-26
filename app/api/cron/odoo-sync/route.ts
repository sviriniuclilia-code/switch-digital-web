import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { ensureSchema } from "@/lib/db";
import { syncPending, MAX_AUTO_ATTEMPTS } from "@/lib/odoo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Retrimiterea automată a lead-urilor netrimise în Odoo.
   Vercel Cron o apelează după programul din vercel.json și trimite
   `Authorization: Bearer <CRON_SECRET>`. Fără secret corect: 401. */
function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const got = Buffer.from(req.headers.get("authorization") || "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  await ensureSchema();
  const summary = await syncPending({ limit: 20, maxAttempts: MAX_AUTO_ATTEMPTS });
  return NextResponse.json({ ok: true, ...summary });
}
