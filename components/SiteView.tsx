"use client";

import { useState, useEffect, useRef } from "react";
import type { Lang } from "@/lib/content";
import { formText, privacyPath, SERVICE_CODES, switchyText } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";
import Logo from "./Logo";
import { I } from "./icons";

/* Numărătoare crescătoare pentru statistici (ex. 0 → 100%) */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (!m) { setDisplay(value); return; }
    const prefix = m[1];
    const target = parseInt(m[2], 10);
    const suffix = m[3];
    if (target === 0) { setDisplay(value); return; }

    const reduce = typeof window !== "undefined" &&
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setDisplay(value); return; }

    const el = ref.current;
    if (!el) return;

    setDisplay(prefix + "0" + suffix);
    let started = false;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const dur = 1300;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(prefix + Math.round(target * eased) + suffix);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      });
    }, { threshold: 0.6 });

    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

/* Ordinea butoanelor sociale. Un link gol nu apare. */
export function socialLinks(info: Partial<Record<string, string>>) {
  return [
    { label: "Instagram", href: info.instagram },
    { label: "Facebook", href: info.facebook },
    { label: "TikTok", href: info.tiktok },
    { label: "LinkedIn", href: info.linkedin },
  ].filter((s): s is { label: string; href: string } => !!s.href);
}

type Info = { email: string; phone: string; location: string; instagram: string; facebook: string; tiktok: string; linkedin: string };

export default function SiteView({
  data,
  lang,
}: {
  data: { ro: any; en: any; ru?: any; info: Info };
  lang: Lang;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "consent">("idle");
  const t = (data as any)[lang];
  const f = formText[lang];
  const info = data.info;
  const sw = switchyText[lang];

  /* Apariție lină la scroll pentru elementele marcate cu data-reveal */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || ""),
      service: String(fd.get("service") || ""),
      consent: fd.get("consent") === "on",
      lang,
      company: String(fd.get("company") || ""),
    };
    if (!payload.consent) {
      setState("consent");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      if (res.ok && j.ok) {
        setState("sent");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <main className="bg-white">
      <Header lang={lang} t={t} />

      {/* Hero */}
      <section id="top" className="relative -mt-16 overflow-hidden bg-ink pt-16 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan/10 blur-2xl" />
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-muted2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> {t.hero.badge}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted2">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">{t.hero.primary} {I.arrow({ className: "h-4 w-4" })}</a>
              <a href="#servicii" className="btn-ghost border-white/20 text-white hover:border-white/40">{t.hero.secondary}</a>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {t.stats.map((s: any) => (
                <div key={s.k}>
                  <div className="text-xl font-bold text-cyan-light"><CountUp value={s.k} /></div>
                  <div className="mt-1 text-xs text-muted2">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden md:block">
            <div data-reveal className="switch-anim mx-auto flex aspect-square max-w-sm flex-col items-center justify-center gap-7 rounded-[2rem] border border-white/10 bg-white/[0.02] p-8">
              <svg viewBox="0 0 200 120" className="w-3/5">
                <rect className="switch-track" x="6" y="24" width="188" height="72" rx="36" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                <circle className="switch-ripple" cx="150" cy="60" r="34" fill="none" stroke="#06b6d4" strokeWidth="3" />
                <circle className="switch-glow" cx="150" cy="60" r="48" fill="#06b6d4" opacity="0" />
                <g className="switch-knob">
                  <circle cx="150" cy="60" r="34" fill="#06b6d4" />
                  <text x="150" y="73" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="34" fill="#0f172a">S</text>
                </g>
              </svg>
              <div className="flex w-full max-w-[230px] flex-col gap-3.5">
                {(t.switchRows as string[] | undefined ?? (lang === "ro"
                  ? ["Soluții digitale", "Optimizare", "Procese stabilite"]
                  : ["Digital solutions", "Optimization", "Established processes"])
                ).map((label) => (
                  <div key={label} className="switch-row flex items-center gap-2.5 text-sm">
                    <span className="switch-dot h-2.5 w-2.5 shrink-0 rounded-full" />
                    <span className="flex-1 text-left text-slate-300">{label}</span>
                    <span className="switch-chk text-cyan-light">✓</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicii" className="bg-ground">
        <div className="container-x py-20 md:py-24">
          <span className="eyebrow">{t.services.eyebrow}</span>
          <h2 data-reveal className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">{t.services.title}</h2>
          <p data-reveal className="mt-3 max-w-xl text-muted">{t.services.sub}</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {t.services.items.map((s: any, i: number) => {
              const Icon = (I as any)[s.icon] || I.bolt;
              return (
                <div key={s.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }} className={`rounded-xl2 border border-line bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/5 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-cyan/10 text-cyan-dark"><Icon className="h-6 w-6" /></div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-24">
          <span className="eyebrow">{t.values.eyebrow}</span>
          <h2 data-reveal className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">{t.values.title}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {t.values.items.map((v: any, i: number) => (
              <div key={v.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className={`flex gap-4 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <div className="value-badge mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan-dark">{I.check({ className: "h-4 w-4 value-check" })}</div>
                <div>
                  <h3 className="font-semibold text-ink">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="proces" className="bg-ink text-white">
        <div className="container-x py-20 md:py-24">
          <span className="eyebrow text-cyan-light">{t.process.eyebrow}</span>
          <h2 data-reveal className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{t.process.title}</h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((s: any, i: number) => (
              <div key={s.n} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className="border-t border-white/15 pt-6">
                <div className="font-mono text-sm font-semibold text-cyan">{s.n}</div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted2">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alex și Switchy — aceeași poveste ca în reels */}
      <section id="switchy" className="bg-white">
        <div className="container-x grid gap-10 py-20 md:grid-cols-[1fr_1.35fr] md:items-center md:py-24">
          <div data-reveal>
            <span className="eyebrow">{sw.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">{sw.title}</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">{sw.body}</p>
            <a href="#contact" className="btn-primary mt-8">{sw.cta} {I.arrow({ className: "h-4 w-4" })}</a>
            <p className="mt-6 text-sm text-muted">
              {sw.follow}{" "}
              {socialLinks(info).filter((s) => s.label !== "LinkedIn").map((s, i, arr) => (
                <span key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-cyan-dark underline-offset-2 hover:underline">{s.label}</a>
                  {i < arr.length - 2 ? ", " : i === arr.length - 2 ? (lang === "en" ? " and " : lang === "ru" ? " и " : " și ") : "."}
                </span>
              ))}
            </p>
          </div>
          <div data-reveal style={{ transitionDelay: "120ms" }}>
            <img src="/switchy-alex.webp" alt={sw.alt} width={1400} height={716} loading="lazy" className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="despre" className="bg-ground">
        <div className="container-x grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-24">
          <div data-reveal>
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">{t.about.title}</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{t.about.mission}</p>
            <div className="mt-8"><Logo /></div>
          </div>
          <div data-reveal style={{ transitionDelay: "120ms" }} className="rounded-xl2 border border-line bg-white p-8 shadow-lg shadow-ink/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-ink/10">
            <div className="flex items-center gap-5">
              <img src="/lilia.jpg" alt="Lilia Sviriniuc" className="h-28 w-28 rounded-full object-cover" />
              <div>
                <div className="font-semibold text-ink">{t.about.founderName}</div>
                <div className="text-sm text-cyan-dark">{t.about.founderRole}</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">{t.about.founderBio}</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white">
        <div className="container-x py-20 md:py-24">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 data-reveal className="mt-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">{t.contact.title}</h2>
          <p data-reveal className="mt-3 text-muted">{t.contact.sub}</p>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            <form data-reveal onSubmit={onSubmit} className="rounded-xl2 border border-line bg-white p-7 shadow-sm">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.contact.name} ph={t.contact.namePh} name="name" required />
                <Field label={t.contact.email} ph={t.contact.emailPh} name="email" type="email" required />
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label={t.contact.phone} ph={t.contact.phonePh} name="phone" type="tel" />
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-medium text-ink">{f.service}</label>
                  <select id="service" name="service" defaultValue="" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20">
                    <option value="">{f.servicePh}</option>
                    {SERVICE_CODES.map((code) => (
                      <option key={code} value={code}>{f.services[code]}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-ink">{t.contact.message}</label>
                <textarea name="message" rows={4} placeholder={t.contact.messagePh} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted2 focus:border-cyan focus:ring-2 focus:ring-cyan/20" />
              </div>
              <label className="mt-5 flex items-start gap-3 text-sm text-muted">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  onChange={() => state === "consent" && setState("idle")}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-cyan"
                />
                <span>
                  {f.consentBefore}
                  <a href={privacyPath[lang]} target="_blank" className="text-cyan-dark underline hover:text-cyan">{f.consentLink}</a>
                  {f.consentAfter}
                </span>
              </label>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <button type="submit" disabled={state === "sending"} className="btn-primary mt-6 disabled:opacity-60">
                {state === "sending" ? "..." : t.contact.send} {I.arrow({ className: "h-4 w-4" })}
              </button>
              {state === "sent" && <p className="mt-4 text-sm text-cyan-dark">✓ {f.sent}</p>}
              {state === "error" && <p className="mt-4 text-sm text-red-500">{f.error}</p>}
              {state === "consent" && <p className="mt-4 text-sm text-red-500">{f.consentRequired}</p>}
            </form>

            <div data-reveal style={{ transitionDelay: "120ms" }} className="rounded-xl2 bg-ink p-8 text-white">
              <div className="text-lg font-semibold">{t.contact.detailsTitle}</div>
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-center gap-3">{I.mail({ className: "h-5 w-5 text-cyan-light" })}<a className="hover:text-cyan-light" href={`mailto:${info.email}`}>{info.email}</a></li>
                <li className="flex items-center gap-3">{I.phone({ className: "h-5 w-5 text-cyan-light" })}<a className="hover:text-cyan-light" href={`tel:${info.phone.replace(/\s/g, "")}`}>{info.phone}</a></li>
                <li className="flex items-center gap-3">{I.globe({ className: "h-5 w-5 text-cyan-light" })}<span>switchdigital.md</span></li>
                <li className="flex items-center gap-3">{I.pin({ className: "h-5 w-5 text-cyan-light" })}<span>{info.location}</span></li>
              </ul>
              <div className="mt-8 text-xs font-semibold uppercase tracking-widest text-muted2">{t.contact.follow}</div>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks(info).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/15 px-4 py-2 text-sm transition hover:border-cyan">{s.label}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer t={t} lang={lang} info={info} />
    </main>
  );
}

function Field({ label, ph, name, type = "text", required }: { label: string; ph: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink">{label}</label>
      <input name={name} type={type} placeholder={ph} required={required} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted2 focus:border-cyan focus:ring-2 focus:ring-cyan/20" />
    </div>
  );
}
