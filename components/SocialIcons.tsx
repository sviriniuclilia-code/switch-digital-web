import { FaInstagram, FaFacebookF, FaTiktok, FaLinkedinIn } from "react-icons/fa6";
import { contactInfo } from "@/lib/content";

/* Iconițele rețelelor sociale, folosite în Contact, în subsol și în secțiunea
   cu Alex și Switchy. Linkurile vin din `info` (admin / baza de date), iar un
   câmp gol ia valoarea din contactInfo. Un link gol nu apare deloc. */

const NETWORKS = [
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
  { key: "tiktok", label: "TikTok", Icon: FaTiktok },
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedinIn },
] as const;

type Key = (typeof NETWORKS)[number]["key"];

export function socialLinks(info?: Partial<Record<string, string>>, only?: Key[]) {
  const merged = { ...contactInfo, ...Object.fromEntries(Object.entries(info || {}).filter(([, v]) => v)) } as Record<string, string>;
  return NETWORKS.filter((n) => (!only || only.includes(n.key)) && merged[n.key]).map((n) => ({ ...n, href: merged[n.key] }));
}

const STYLES = {
  /* butoane rotunde pe fundal închis (Contact) */
  dark: { link: "grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-cyan hover:text-cyan-light", icon: "h-[18px] w-[18px]" },
  /* iconițe mici, discrete (subsol) */
  footer: { link: "text-muted2 transition hover:text-cyan-light", icon: "h-4 w-4" },
  /* butoane rotunde pe fundal alb (secțiunea Switchy) */
  light: { link: "grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition hover:border-cyan hover:text-cyan-dark", icon: "h-4 w-4" },
};

export default function SocialIcons({
  info,
  variant = "dark",
  only,
  className = "",
}: {
  info?: Partial<Record<string, string>>;
  variant?: keyof typeof STYLES;
  only?: Key[];
  className?: string;
}) {
  const s = STYLES[variant];
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks(info, only).map(({ key, label, href, Icon }) => (
        <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={s.link}>
          <Icon className={s.icon} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
