import type { Metadata } from "next";
import PrivacyView from "@/components/PrivacyView";
import { getSiteContent } from "@/lib/site";
import { privacyPath } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
  description: "Cum prelucrează Switch Digital datele trimise prin formularul de contact și ce drepturi ai.",
  alternates: {
    canonical: privacyPath.ro,
    languages: { ro: privacyPath.ro, en: privacyPath.en, ru: privacyPath.ru, "x-default": privacyPath.ro },
  },
};

export default async function Page() {
  const data = await getSiteContent();
  return <PrivacyView data={data as any} lang="ro" />;
}
