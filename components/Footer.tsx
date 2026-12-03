import Logo from "./Logo";
import SocialIcons from "./SocialIcons";
import { formText, privacyPath, type Lang } from "@/lib/content";

export default function Footer({ t, lang = "ro", info }: { t: any; lang?: Lang; info?: Partial<Record<string, string>> }) {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <Logo dark />
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <p className="text-sm text-muted2">{t.footer.tagline}</p>
          <SocialIcons info={info} variant="footer" className="gap-4" />
          <p className="text-xs text-muted2">
            © 2026 Switch Digital. {t.footer.rights}{" "}
            <a href={privacyPath[lang]} className="underline hover:text-cyan-light">{formText[lang].privacy}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
