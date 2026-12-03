# Switch Digital — website

Site-ul switchdigital.md: **Next.js 14 + TypeScript + Tailwind CSS**, în română, engleză și rusă, cu font Poppins găzduit local. Rulează pe **Vercel**, cu baza de date **Neon (Postgres)**.

## Ce face

- **Pagini:** principală (`/`, `/en`, `/ru`), întrebări frecvente (`/intrebari-frecvente`, `/en/faq`, `/ru/faq`), confidențialitate (`/confidentialitate`, `/en/privacy`, `/ru/privacy`).
- **Formular de contact:** validare, limită de cereri, protecție anti-spam și bifă de acord obligatorie (Legea 195/2024). Fiecare lead se salvează întâi în baza de date, apoi se trimite în **Odoo CRM**.
- **Admin (`/admin`):** editezi textele și datele de contact, vezi lead-urile și retrimiți în Odoo ce n-a ajuns.
- **SEO:** `sitemap.xml`, `robots.txt`, `llms.txt`, hreflang între limbi, date structurate pentru firmă (cu profilurile sociale) și pentru FAQ.

## Rulare locală

```bash
npm install
cp .env.example .env      # completezi DATABASE_URL, SESSION_SECRET etc.
npm run seed              # creează contul de admin (o singură dată)
npm run dev               # http://localhost:3000
```

Verificări înainte de publicare:

```bash
npm test                  # testele integrării Odoo
npx tsc --noEmit          # verificarea tipurilor
npm run build             # build-ul de producție
```

## Variabile de mediu

Lista completă e în `.env.example`. Pe scurt:

| Variabilă | La ce folosește |
|---|---|
| `DATABASE_URL` | Baza de date Neon |
| `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Autentificarea în `/admin` |
| `ODOO_URL`, `ODOO_DB`, `ODOO_API_KEY`, `ODOO_TEAM_ID` | Trimiterea lead-urilor în Odoo. Dacă lipsesc, lead-urile se salvează doar în baza de date. |
| `ODOO_SOURCE_ID`, `ODOO_MEDIUM_ID`, `ODOO_TAG_IDS` | Opționale: sursa, canalul și eticheta CRM pentru fiecare serviciu (`existing:1,odoo:2,...`) |
| `CRON_SECRET` | Protejează retrimiterea automată (`/api/cron/odoo-sync`, programată în `vercel.json`) |

## Unde editezi

- **Texte (RO/EN/RU):** `lib/content.ts` → obiectul `content`. Se pot edita și din `/admin`. Atenție: după prima salvare din admin, textele din baza de date au prioritate față de cele din cod.
- **Formular, confidențialitate, secțiunea cu Alex și Switchy:** tot în `lib/content.ts` (`formText`, `switchyText`). Acestea rămân în cod, nu în admin.
- **Date de contact și rețele sociale:** `contactInfo` din `lib/content.ts` sau din `/admin`. Un câmp lăsat gol în admin ia valoarea din cod.
- **Culori:** `tailwind.config.ts` (`ink`, `cyan` etc.).
- **Imagini:** `public/` (logo-uri, `lilia.jpg`, `switchy-alex.webp`).

## Structura

```
app/            # pagini, API (lead, admin, cron), layout, sitemap, robots
components/     # SiteView (pagina principală), Header, Footer, FaqView, PrivacyView
lib/            # content (texte), site (texte din DB sau din cod), db, schema,
                # validation, ratelimit, auth, odoo + odoo-core (integrarea CRM)
drizzle/        # schema SQL inițială
scripts/        # seed-admin
tests/          # testele integrării Odoo
public/         # imagini, llms.txt
```
