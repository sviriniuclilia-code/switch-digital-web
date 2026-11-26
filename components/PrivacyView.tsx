import type { Lang } from "@/lib/content";
import { contactInfo, privacyPath, CONSENT_VERSION } from "@/lib/content";
import Header from "./Header";
import Footer from "./Footer";

/* ⚠️ TEXT PROVIZORIU — DE ÎNLOCUIT cu textul juridic final al Switch Digital
   înainte de publicare. Structura e cea minimă cerută de Legea 195/2024
   (cine prelucrează, ce date, de ce, unde, cât timp, ce drepturi ai).
   Când schimbi textul, schimbă și CONSENT_VERSION din lib/content.ts. */

type Section = { h: string; p: string };

const text: Record<Lang, { eyebrow: string; title: string; draft: string; updated: string; sections: Section[] }> = {
  ro: {
    eyebrow: "Confidențialitate",
    title: "Politica de confidențialitate",
    draft: "Text provizoriu, în curs de revizuire juridică.",
    updated: "Versiunea",
    sections: [
      { h: "Cine prelucrează datele", p: "Switch Digital SRL, Chișinău, Republica Moldova (operatorul datelor). Contact: {email}." },
      { h: "Ce date colectăm", p: "Prin formularul de contact: numele, adresa de email, telefonul (opțional), serviciul care te interesează (opțional) și mesajul tău, plus momentul în care ți-ai dat acordul." },
      { h: "De ce le folosim", p: "Doar ca să-ți răspundem la cerere și să-ți facem, dacă vrei, o ofertă. Nu le vindem și nu le folosim pentru reclame." },
      { h: "Unde sunt păstrate", p: "În baza de date a site-ului și în sistemul nostru de gestionare a clienților (Odoo CRM). Au acces doar persoanele din echipa Switch Digital care se ocupă de cererea ta." },
      { h: "Cât timp le păstrăm", p: "Cât timp discutăm despre cererea ta și cel mult [DE COMPLETAT] după ultimul contact, dacă nu devii client." },
      { h: "Drepturile tale", p: "Conform Legii nr. 195/2024 privind protecția datelor cu caracter personal, poți cere oricând acces la datele tale, corectarea sau ștergerea lor și îți poți retrage acordul. Scrie-ne la {email}." },
    ],
  },
  en: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    draft: "Draft text, under legal review.",
    updated: "Version",
    sections: [
      { h: "Who processes your data", p: "Switch Digital SRL, Chișinău, Republic of Moldova (data controller). Contact: {email}." },
      { h: "What we collect", p: "Through the contact form: your name, email address, phone (optional), the service you are interested in (optional) and your message, plus the time you gave your consent." },
      { h: "Why we use it", p: "Only to reply to your request and, if you wish, to send you an offer. We do not sell it or use it for advertising." },
      { h: "Where it is stored", p: "In the website database and in our customer management system (Odoo CRM). Only Switch Digital team members handling your request have access." },
      { h: "How long we keep it", p: "While we discuss your request and at most [TO BE COMPLETED] after the last contact, unless you become a client." },
      { h: "Your rights", p: "Under Moldovan Law no. 195/2024 on personal data protection, you can ask at any time to access, correct or delete your data, and you can withdraw your consent. Write to us at {email}." },
    ],
  },
  ru: {
    eyebrow: "Конфиденциальность",
    title: "Политика конфиденциальности",
    draft: "Предварительный текст, на юридической проверке.",
    updated: "Версия",
    sections: [
      { h: "Кто обрабатывает данные", p: "Switch Digital SRL, Кишинёв, Республика Молдова (оператор данных). Контакт: {email}." },
      { h: "Какие данные мы собираем", p: "Через форму обратной связи: имя, email, телефон (необязательно), интересующую услугу (необязательно) и ваше сообщение, а также момент, когда вы дали согласие." },
      { h: "Зачем мы их используем", p: "Только чтобы ответить на ваш запрос и, если хотите, подготовить предложение. Мы не продаём данные и не используем их для рекламы." },
      { h: "Где они хранятся", p: "В базе данных сайта и в нашей системе управления клиентами (Odoo CRM). Доступ есть только у сотрудников Switch Digital, которые работают с вашим запросом." },
      { h: "Как долго мы их храним", p: "Пока мы обсуждаем ваш запрос и не более [ЗАПОЛНИТЬ] после последнего контакта, если вы не стали клиентом." },
      { h: "Ваши права", p: "Согласно Закону № 195/2024 о защите персональных данных, вы можете в любой момент запросить доступ к своим данным, их исправление или удаление, а также отозвать согласие. Пишите нам: {email}." },
    ],
  },
};

export default function PrivacyView({ data, lang }: { data: any; lang: Lang }) {
  const t = data[lang];
  const p = text[lang];
  const email = data.info?.email || contactInfo.email;

  return (
    <main className="bg-white" lang={lang}>
      <Header lang={lang} t={t} alternates={privacyPath} />

      {/* `id="top"`: bara de sus îl caută ca să știe cât ține fundalul închis. */}
      <section id="top" className="relative -mt-16 overflow-hidden bg-ink pt-16 text-white">
        <div className="container-x py-16 md:py-20">
          <span className="eyebrow text-cyan-light">{p.eyebrow}</span>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">{p.title}</h1>
          <p className="mt-4 text-sm text-muted2">
            {p.updated} {CONSENT_VERSION} · {p.draft}
          </p>
        </div>
      </section>

      <section className="bg-ground">
        <div className="container-x py-16 md:py-20">
          <div className="max-w-3xl space-y-8 rounded-xl2 border border-line bg-white p-8">
            {p.sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-lg font-semibold text-ink">{s.h}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.p.replaceAll("{email}", email)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer t={t} lang={lang} />
    </main>
  );
}
