import "server-only";
import { db, ensureSchema } from "./db";
import { siteContent } from "./schema";
import { eq } from "drizzle-orm";
import { content, contactInfo } from "./content";

export type SiteData = {
  ro: any;
  en: any;
  ru: any;
  info: typeof contactInfo;
};

export const defaults: SiteData = {
  ro: content.ro,
  en: content.en,
  ru: content.ru,
  info: contactInfo,
};

function mergeInfo(saved: Partial<typeof contactInfo> | null | undefined): typeof contactInfo {
  const out: Record<string, string> = { ...contactInfo };
  for (const [k, v] of Object.entries(saved || {})) {
    if (typeof v === "string" && v.trim()) out[k] = v.trim();
  }
  return out as typeof contactInfo;
}

/** Conținutul efectiv: din baza de date dacă există, altfel valorile implicite. */
export async function getSiteContent(): Promise<SiteData> {
  try {
    await ensureSchema();
    const rows = await db.select().from(siteContent).where(eq(siteContent.id, 1)).limit(1);
    if (rows.length) {
      const r = rows[0] as any;
      return {
        ro: r.ro,
        en: r.en,
        // Baza de date poate fi mai veche decât codul și să nu aibă încă rusa.
        ru: r.ru ?? content.ru,
        // Câmpurile goale (sau lipsă, ex. Instagram/TikTok adăugate mai târziu)
        // iau valoarea din cod, ca să nu dispară un link nou.
        info: mergeInfo(r.info),
      };
    }
  } catch {
    // baza de date indisponibilă → folosim valorile implicite
  }
  return defaults;
}
