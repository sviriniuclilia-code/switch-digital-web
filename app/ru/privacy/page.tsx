import type { Metadata } from "next";
import PrivacyView from "@/components/PrivacyView";
import { getSiteContent } from "@/lib/site";
import { privacyPath } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Как Switch Digital обрабатывает данные из формы обратной связи и какие у вас права.",
  alternates: {
    canonical: privacyPath.ru,
    languages: { ro: privacyPath.ro, en: privacyPath.en, ru: privacyPath.ru, "x-default": privacyPath.ro },
  },
};

export default async function Page() {
  const data = await getSiteContent();
  return <PrivacyView data={data as any} lang="ru" />;
}
