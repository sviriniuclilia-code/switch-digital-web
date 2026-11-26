import type { MetadataRoute } from "next";
import { faqPath, privacyPath } from "@/lib/content";

const BASE = "https://switchdigital.md";

/* Next.js transformă fișierul ăsta în /sitemap.xml, automat.
   Când adaugi o pagină nouă (ex. blogul), adaugi o intrare aici — altfel
   motoarele o găsesc mai greu sau deloc.

   `alternates.languages` repetă în sitemap legătura dintre limbi, pe lângă
   etichetele hreflang din pagini. Google le folosește pe amândouă. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const homeAlternates = {
    languages: { ro: `${BASE}/`, en: `${BASE}/en`, ru: `${BASE}/ru` },
  };

  const faqAlternates = {
    languages: {
      ro: `${BASE}${faqPath.ro}`,
      en: `${BASE}${faqPath.en}`,
      ru: `${BASE}${faqPath.ru}`,
    },
  };

  const privacyAlternates = {
    languages: {
      ro: `${BASE}${privacyPath.ro}`,
      en: `${BASE}${privacyPath.en}`,
      ru: `${BASE}${privacyPath.ru}`,
    },
  };

  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1, alternates: homeAlternates },
    { url: `${BASE}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9, alternates: homeAlternates },
    { url: `${BASE}/ru`, lastModified: now, changeFrequency: "monthly", priority: 0.9, alternates: homeAlternates },

    { url: `${BASE}${faqPath.ro}`, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: faqAlternates },
    { url: `${BASE}${faqPath.en}`, lastModified: now, changeFrequency: "monthly", priority: 0.7, alternates: faqAlternates },
    { url: `${BASE}${faqPath.ru}`, lastModified: now, changeFrequency: "monthly", priority: 0.7, alternates: faqAlternates },

    { url: `${BASE}${privacyPath.ro}`, lastModified: now, changeFrequency: "yearly", priority: 0.3, alternates: privacyAlternates },
    { url: `${BASE}${privacyPath.en}`, lastModified: now, changeFrequency: "yearly", priority: 0.2, alternates: privacyAlternates },
    { url: `${BASE}${privacyPath.ru}`, lastModified: now, changeFrequency: "yearly", priority: 0.2, alternates: privacyAlternates },
  ];
}
