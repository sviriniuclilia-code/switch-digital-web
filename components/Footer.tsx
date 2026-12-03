import Logo from "./Logo";
import { contactInfo, formText, privacyPath, type Lang } from "@/lib/content";

/* Linkurile sociale din subsol. Vin din `info` (baza de date / admin) dacă
   pagina îl are, altfel din contactInfo din cod. Un link gol nu apare. */
function social(info?: Partial<Record<string, string>>) {
  const i = { ...contactInfo, ...Object.fromEntries(Object.entries(info || {}).filter(([, v]) => v)) } as Record<string, string>;
  return [
    { label: "Instagram", href: i.instagram },
    { label: "Facebook", href: i.facebook },
    { label: "TikTok", href: i.tiktok },
    { label: "LinkedIn", href: i.linkedin },
  ].filter((s) => s.href);
}

export default function Footer({ t, lang = "ro", info }: { t: any; lang?: Lang; info?: Partial<Record<string, string>> }) {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <Logo dark />
        <div className="flex flex-col items-center gap-2 sm:items-end">
          <p className="text-sm text-muted2">{t.footer.tagline}</p>
          <nav aria-label="Social" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted2">
            {social(info).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-light">{s.label}</a>
            ))}
          </nav>
          <p className="text-xs text-muted2">
            © 2026 Switch Digital. {t.footer.rights}{" "}
            <a href={privacyPath[lang]} className="underline hover:text-cyan-light">{formText[lang].privacy}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
