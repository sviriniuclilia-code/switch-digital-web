import Logo from "./Logo";
import { formText, privacyPath, type Lang } from "@/lib/content";

export default function Footer({ t, lang = "ro" }: { t: any; lang?: Lang }) {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
        <Logo dark />
        <p className="text-sm text-muted2">{t.footer.tagline}</p>
        <p className="text-xs text-muted2">
          © 2026 Switch Digital. {t.footer.rights}{" "}
          <a href={privacyPath[lang]} className="underline hover:text-cyan-light">{formText[lang].privacy}</a>
        </p>
      </div>
    </footer>
  );
}
