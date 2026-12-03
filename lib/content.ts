export type Lang = "ro" | "en" | "ru";

export const locales: Lang[] = ["ro", "en", "ru"];
export const defaultLocale: Lang = "ro";

/* Adresa paginii de întrebări frecvente în fiecare limbă.
   Adresele diferă intenționat: fiecare limbă merită un cuvânt pe care
   oamenii chiar îl caută. Folosită și de comutatorul de limbă din Header. */
export const faqPath: Record<Lang, string> = {
  ro: "/intrebari-frecvente",
  en: "/en/faq",
  ru: "/ru/faq",
};

export const content = {
  ro: {
    nav: { services: "Servicii", about: "Despre", process: "Proces", contact: "Contact", faq: "Întrebări frecvente" },
    cta: "Diagnostic gratuit",
    hero: {
      badge: "Chișinău, Moldova",
      title: "Mai puține aplicații, costuri mai mici, procese care chiar merg.",
      sub: "Pentru antreprenori și IMM-uri: identificăm soluțiile digitale potrivite și le folosim la maximum — fără licențe inutile.",
      primary: "Diagnostic gratuit",
      secondary: "Vezi serviciile",
    },
    switchRows: ["Soluții digitale", "Optimizare", "Procese stabilite"],
    stats: [
      { k: "Gratuit", v: "Diagnosticul inițial" },
      { k: "Plan scris", v: "Cu costuri și termene" },
      { k: "Zero", v: "Licențe inutile" },
    ],
    services: {
      eyebrow: "Servicii",
      title: "Ce facem pentru afacerea ta",
      sub: "Digitalizează azi, ca să poți folosi AI mâine.",
      items: [
        { icon: "search", title: "Analiză și consultanță de procese", desc: "Îți analizăm procesele și obiectivele și îți arătăm exact ce merită digitalizat și cu ce prioritate." },
        { icon: "layers", title: "Alegerea soluțiilor potrivite", desc: "Pornim de la ce ai deja — Microsoft 365, Google Workspace sau altele — și îl folosim la maximum. Dacă îți lipsește un sistem, avem și o variantă fără licență plătită: Odoo Community, open-source. Plătești doar adaptarea la firma ta și găzduirea." },
        { icon: "bolt", title: "Implementare și automatizare", desc: "Configurăm sistemele, automatizăm sarcinile repetitive și conectăm tot ce folosești." },
        { icon: "headset", title: "Optimizare și suport", desc: "Monitorizăm, îmbunătățim și rămânem alături pe termen lung." },
        { icon: "sparkles", title: "Pregătire și integrare AI", desc: "AI funcționează doar pe procese ordonate și date curate. Le punem la punct, apoi integrăm instrumentele care aduc valoare reală." },
      ],
    },
    values: {
      eyebrow: "De ce Switch Digital",
      title: "Cinci principii care ne ghidează",
      items: [
        { title: "Accesibilitate", desc: "Soluții pe care orice afacere și le poate permite." },
        { title: "Simplitate", desc: "Transformăm complexitatea tehnică în pași clari." },
        { title: "Transparență", desc: "Recomandări oneste, prețuri și termene clare de la început." },
        { title: "Expertiză", desc: "Alegem tehnologia potrivită nevoii tale, nu cea la modă." },
        { title: "Parteneriat", desc: "Rămânem alături de tine după implementare, nu doar în ofertă." },
      ],
    },
    process: {
      eyebrow: "Proces",
      title: "Cum lucrăm, în 4 pași",
      steps: [
        { n: "01", title: "Analiză", desc: "Înțelegem afacerea, procesele și obiectivele tale." },
        { n: "02", title: "Soluție și plan", desc: "Alegem soluția potrivită nevoii și bugetului și îți prezentăm un plan clar, cu costuri și termene." },
        { n: "03", title: "Implementare", desc: "Configurăm, integrăm și instruim echipa." },
        { n: "04", title: "Suport pe termen lung", desc: "Optimizăm continuu și rămânem disponibili." },
      ],
    },
    about: {
      eyebrow: "Despre noi",
      title: "Misiunea noastră",
      mission: "Multe firme plătesc pentru soluții digitale pe care le folosesc doar parțial — apoi cumpără altele. Noi pornim invers: întâi scoatem tot ce se poate din ce ai deja, apoi completăm doar ce lipsește cu adevărat.",
      founderName: "Lilia Sviriniuc",
      founderRole: "Fondatoare",
      founderBio: "Șapte ani în management și implementare de soluții digitale: am coordonat echipe mari, pe care le-am optimizat și digitalizat, am implementat sisteme ERP în companii din Moldova. Peste tot am văzut același lucru: Office 365 redus la Word și stocare de fișiere, Odoo folosit pentru o singură funcție — deși acoperă aproape tot ce-i trebuie unei afaceri. Soluția era mereu să se cumpere altceva. Am pornit Switch Digital ca să schimb ordinea asta — și s-o fac pentru cât mai multe afaceri, nu doar pentru una.",
    },
    faq: {
      eyebrow: "Întrebări frecvente",
      title: "Ce ne întreabă cel mai des",
      sub: "Dacă nu găsești răspunsul aici, scrie-ne — adăugăm întrebarea.",
      items: [
        { q: "Ce înseamnă, concret, „diagnostic gratuit”?", a: "O discuție despre procesele tale, urmată de un rezumat scris: ce merită digitalizat la tine și în ce ordine. Fără costuri și fără obligația de a continua cu noi. Rezumatul rămâne al tău — îl poți folosi singur sau cu altcineva." },
        { q: "Cât costă?", a: "Depinde de ce se dovedește necesar — de aceea prețul vine după plan, nu înainte. Stabilim întâi ce merită făcut și în ce ordine, apoi estimăm efortul și îl calculăm la o rată orară. Primești estimarea înainte să înceapă lucrul, nu la final." },
        { q: "Cât durează?", a: "Depinde destul de mult, așa că nu-ți dăm o cifră înainte să ne uităm. Un proiect poate însemna câteva săptămâni sau două-trei luni, iar diferența o fac trei lucruri: dacă ai deja sisteme sau pornim de la zero, cât de așezate sunt procesele tale, și cât de disponibilă e echipa ta pentru întrebări și instruire. Planul pe care îl primești după diagnostic conține termene, nu doar costuri." },
        { q: "Ce se întâmplă după diagnostic?", a: "Primești rezumatul și decizi tu. Dacă vrei să mergem mai departe, îți facem o ofertă cu pași, costuri și termene clare. Dacă nu, nu te caută nimeni săptămânal." },
        { q: "Am deja un om de IT. De ce aș avea nevoie de voi?", a: "Probabil chiar poate să implementeze. Un specialist care cunoaște bine funcționalitățile duce treaba la capăt — are nevoie doar de indicații unde anume merită intervenit. Diferența e în altă parte: analiza fluxurilor de lucru. A ști cum funcționează un sistem nu e același lucru cu a ști ce proces din firma ta merită schimbat, în ce ordine și de ce. De aceea putem lucra și doar până acolo: facem analiza și planul de implementare, iar omul tău îl duce mai departe." },
        { q: "Am deja Microsoft 365. Ce mai puteți face pentru mine?", a: "De obicei, destul de mult. În firmele cu care lucrăm vedem des același lucru: Office 365 rămâne Word, Excel și un loc de ținut fișiere, deși acoperă mult mai mult. Primul lucru pe care îl căutăm nu e ce să cumperi, ci ce ai și nu folosești." },
        { q: "Sunteți legați de un anumit furnizor de software?", a: "Nu. Alegem soluția potrivită nevoii tale, nu te potrivim pe tine unei soluții. Lucrăm cu Microsoft 365, Google Workspace, Odoo și altele — iar dacă ce ai deja acoperă nevoia, îți spunem asta în loc să-ți vindem altceva. Iar dacă ai nevoie de un sistem nou — CRM, vânzări, stocuri, facturare — avem și o variantă fără licență plătită: Odoo Community, open-source. Nu plătești abonament per utilizator, doar adaptarea la procesele tale și găzduirea." },
        { q: "Lucrați doar cu companii mari?", a: "Nu, dimpotrivă. Lucrăm cu antreprenori și firme mici și mijlocii. La scara asta se văd cel mai repede rezultatele: sunt mai puține sisteme de aliniat și deciziile se iau fără trei niveluri de aprobare." },
        { q: "Dacă folosesc AI, mai am nevoie de sisteme digitale?", a: "Da. AI-ul nu le înlocuiește, lucrează pe ele — răspunde pe baza datelor la care are acces. Dacă informația despre clienți e împrăștiată prin email, WhatsApp și convorbiri pe care nu le-a notat nimeni, n-are ce citi. Sistemele digitale sunt locul unde datele devin structurate, iar acolo AI-ul chiar ajută." },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Hai să vedem unde pierzi timp",
      sub: "Îți facem un diagnostic al proceselor și primești un rezumat scris cu ce merită digitalizat și în ce ordine. Gratuit, fără obligații.",
      name: "Nume",
      namePh: "Numele tău",
      email: "Email",
      emailPh: "email@exemplu.md",
      phone: "Telefon",
      phonePh: "+373 ...",
      message: "Mesaj",
      messagePh: "Spune-ne despre afacerea ta și ce vrei să optimizezi.",
      send: "Trimite mesajul",
      sent: "Mesajul a fost trimis. Îți mulțumim!",
      error: "A apărut o eroare. Încearcă din nou.",
      detailsTitle: "Date de contact",
      follow: "Urmărește-ne",
    },
    footer: { rights: "Toate drepturile rezervate.", tagline: "Tehnologia care îți optimizează afacerea." },
  },

  en: {
    nav: { services: "Services", about: "About", process: "Process", contact: "Contact", faq: "FAQ" },
    cta: "Free assessment",
    hero: {
      badge: "Chișinău, Moldova",
      title: "Fewer apps, lower costs, processes that actually work.",
      sub: "For entrepreneurs and small businesses: we identify the right digital solutions and use them to the fullest — with no unnecessary licenses.",
      primary: "Free assessment",
      secondary: "See services",
    },
    switchRows: ["Digital solutions", "Optimization", "Established processes"],
    stats: [
      { k: "Free", v: "Initial assessment" },
      { k: "Written plan", v: "With costs and timelines" },
      { k: "Zero", v: "Unnecessary licenses" },
    ],
    services: {
      eyebrow: "Services",
      title: "What we do for your business",
      sub: "Digitize today, so you can use AI tomorrow.",
      items: [
        { icon: "search", title: "Process analysis & consulting", desc: "We analyze your processes and goals and show you exactly what's worth digitizing and in what order." },
        { icon: "layers", title: "Choosing the right solutions", desc: "We start from what you already have — Microsoft 365, Google Workspace or others — and use it to the fullest. If you're missing a system, we also have a no-license option: Odoo Community, open source. You only pay for tailoring it to your business and for hosting." },
        { icon: "bolt", title: "Implementation & automation", desc: "We set up systems, automate repetitive tasks and connect everything you use." },
        { icon: "headset", title: "Optimization & support", desc: "We monitor, improve and stay with you for the long run." },
        { icon: "sparkles", title: "AI readiness & integration", desc: "AI only works on organized processes and clean data. We put those in order first, then integrate the tools that bring real value." },
      ],
    },
    values: {
      eyebrow: "Why Switch Digital",
      title: "Five principles that guide us",
      items: [
        { title: "Accessibility", desc: "Solutions any business can afford." },
        { title: "Simplicity", desc: "We turn technical complexity into clear steps." },
        { title: "Transparency", desc: "Honest advice, clear pricing and timelines from the start." },
        { title: "Expertise", desc: "We pick the right technology for your need, not the trendy one." },
        { title: "Partnership", desc: "We stay with you after implementation, not just in the quote." },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "How we work, in 4 steps",
      steps: [
        { n: "01", title: "Analysis", desc: "We understand your business, processes and goals." },
        { n: "02", title: "Solution & plan", desc: "We choose the right solution for your need and budget and present a clear plan, with costs and timelines." },
        { n: "03", title: "Implementation", desc: "We configure, integrate and train your team." },
        { n: "04", title: "Long-term support", desc: "We keep optimizing and stay available." },
      ],
    },
    about: {
      eyebrow: "About us",
      title: "Our mission",
      mission: "Many businesses pay for digital tools they only partly use — then buy more. We start the other way around: first we get everything out of what you already have, then we add only what's genuinely missing.",
      founderName: "Lilia Sviriniuc",
      founderRole: "Founder",
      founderBio: "Seven years in management and digital-solution implementation: I've led large teams, optimizing and digitizing them, and implemented ERP systems in companies across Moldova. Everywhere I saw the same thing: Office 365 reduced to Word and file storage, Odoo used for a single function, though it covers almost everything a business needs. The answer was always to buy something new. I started Switch Digital to reverse that order — and to do it for as many businesses as possible, not just one.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "What people ask us most",
      sub: "If your question isn't here, write to us — we'll add it.",
      items: [
        { q: "What exactly is the free assessment?", a: "A conversation about your processes, followed by a written summary: what's worth digitizing and in what order. No cost, no obligation to continue with us. The summary is yours — use it on your own or with someone else." },
        { q: "What does it cost?", a: "It depends on what turns out to be needed — which is why the price comes after the plan, not before. We first establish what's worth doing and in what order, then estimate the effort and calculate it at an hourly rate. You get the estimate before work starts, not at the end." },
        { q: "How long does it take?", a: "It varies quite a bit, so we won't give you a number before we've looked. A project can mean a few weeks or two to three months, and three things make the difference: whether you already have systems or we start from scratch, how settled your processes are, and how available your team is for questions and training. The plan you get after the assessment includes timelines, not just costs." },
        { q: "What happens after the assessment?", a: "You get the summary and you decide. If you want to go further, we prepare an offer with clear steps, costs and timelines. If not, nobody calls you every week." },
        { q: "We already have an IT person. Why would we need you?", a: "They probably can implement it. A specialist who knows the functionality well will get it done — they just need guidance on where it's worth intervening. The difference is elsewhere: analyzing the workflows. Knowing how a system works isn't the same as knowing which process in your company is worth changing, in what order, and why. So we can also work just that far: we do the analysis and the implementation plan, and your person takes it from there." },
        { q: "We already have Microsoft 365. What more can you do?", a: "Usually quite a lot. In the companies we work with we often see the same thing: Office 365 stays Word, Excel and a place to keep files, though it covers far more. The first thing we look for isn't what you should buy, but what you have and don't use." },
        { q: "Are you tied to a particular software vendor?", a: "No. We pick the right solution for your need, we don't fit you to a solution. We work with Microsoft 365, Google Workspace, Odoo and others — and if what you already have covers the need, we'll tell you that instead of selling you something else. And if you need a new system — CRM, sales, inventory, invoicing — we also have a no-license option: Odoo Community, open source. No per-user subscription; you only pay for tailoring it to your processes and for hosting." },
        { q: "Do you only work with large companies?", a: "No, quite the opposite. We work with entrepreneurs and small to medium businesses. At that scale results show fastest: there are fewer systems to align and decisions don't need three levels of approval." },
        { q: "If I use AI, do I still need digital systems?", a: "Yes. AI doesn't replace them, it runs on them — it answers based on the data it can access. If your customer information is scattered across email, WhatsApp and calls nobody wrote down, there's nothing for it to read. Digital systems are where data becomes structured, and that's where AI actually helps." },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's find where you're losing time",
      sub: "We assess your processes and you get a written summary of what's worth digitizing and in what order. Free, no strings attached.",
      name: "Name",
      namePh: "Your name",
      email: "Email",
      emailPh: "email@example.md",
      phone: "Phone",
      phonePh: "+373 ...",
      message: "Message",
      messagePh: "Tell us about your business and what you'd like to optimize.",
      send: "Send message",
      sent: "Message sent. Thank you!",
      error: "Something went wrong. Please try again.",
      detailsTitle: "Contact details",
      follow: "Follow us",
    },
    footer: { rights: "All rights reserved.", tagline: "Technology that optimizes your business." },
  },

  ru: {
    nav: { services: "Услуги", about: "О нас", process: "Процесс", contact: "Контакты", faq: "Вопросы и ответы" },
    cta: "Бесплатная диагностика",
    hero: {
      badge: "Кишинёв, Молдова",
      title: "Меньше приложений, ниже затраты, процессы, которые работают.",
      sub: "Для предпринимателей и малого бизнеса: подбираем подходящие цифровые решения и используем их на полную — без лишних лицензий.",
      primary: "Бесплатная диагностика",
      secondary: "Смотреть услуги",
    },
    switchRows: ["Цифровые решения", "Оптимизация", "Выстроенные процессы"],
    stats: [
      { k: "Бесплатно", v: "Первичная диагностика" },
      { k: "План", v: "Со сроками и стоимостью" },
      { k: "Ноль", v: "Лишних лицензий" },
    ],
    services: {
      eyebrow: "Услуги",
      title: "Что мы делаем для вашего бизнеса",
      sub: "Оцифруйте сегодня, чтобы завтра использовать ИИ.",
      items: [
        { icon: "search", title: "Анализ и консалтинг процессов", desc: "Разбираем ваши процессы и цели и показываем, что именно стоит оцифровать и в каком порядке." },
        { icon: "layers", title: "Подбор подходящих решений", desc: "Начинаем с того, что у вас уже есть, — Microsoft 365, Google Workspace или другое — и используем это на полную. Если не хватает системы, есть вариант без платной лицензии: Odoo Community, open source. Вы платите только за настройку под ваш бизнес и хостинг." },
        { icon: "bolt", title: "Внедрение и автоматизация", desc: "Настраиваем системы, автоматизируем рутинные задачи и связываем всё, чем вы пользуетесь." },
        { icon: "headset", title: "Оптимизация и поддержка", desc: "Следим, улучшаем и остаёмся рядом надолго." },
        { icon: "sparkles", title: "Подготовка и внедрение ИИ", desc: "ИИ работает только на упорядоченных процессах и чистых данных. Сначала приводим их в порядок, затем внедряем инструменты, которые дают реальную пользу." },
      ],
    },
    values: {
      eyebrow: "Почему Switch Digital",
      title: "Пять принципов, которыми мы руководствуемся",
      items: [
        { title: "Доступность", desc: "Решения, которые может позволить себе любой бизнес." },
        { title: "Простота", desc: "Превращаем техническую сложность в понятные шаги." },
        { title: "Прозрачность", desc: "Честные рекомендации, ясные цены и сроки с самого начала." },
        { title: "Экспертиза", desc: "Выбираем технологию под вашу задачу, а не модную." },
        { title: "Партнёрство", desc: "Остаёмся с вами после внедрения, а не только в коммерческом предложении." },
      ],
    },
    process: {
      eyebrow: "Процесс",
      title: "Как мы работаем, в 4 шага",
      steps: [
        { n: "01", title: "Анализ", desc: "Разбираемся в вашем бизнесе, процессах и целях." },
        { n: "02", title: "Решение и план", desc: "Подбираем решение под задачу и бюджет и представляем понятный план со сроками и стоимостью." },
        { n: "03", title: "Внедрение", desc: "Настраиваем, интегрируем и обучаем команду." },
        { n: "04", title: "Долгосрочная поддержка", desc: "Постоянно улучшаем и остаёмся на связи." },
      ],
    },
    about: {
      eyebrow: "О нас",
      title: "Наша миссия",
      mission: "Многие компании платят за цифровые решения, которые используют лишь частично, — и покупают новые. Мы идём от обратного: сначала извлекаем всё возможное из того, что у вас уже есть, а затем добавляем только то, чего действительно не хватает.",
      founderName: "Lilia Sviriniuc",
      founderRole: "Основательница",
      founderBio: "Семь лет в управлении и внедрении цифровых решений: я руководила большими командами, оптимизировала и оцифровывала их работу, внедряла ERP-системы в компаниях Молдовы. Везде я видела одно и то же: Office 365, сведённый к Word и хранению файлов; Odoo, используемый для одной функции — хотя он закрывает почти всё, что нужно бизнесу. Решением всегда была покупка чего-то нового. Я основала Switch Digital, чтобы изменить этот порядок — и делать это для многих компаний, а не для одной.",
    },
    faq: {
      eyebrow: "Вопросы и ответы",
      title: "О чём нас спрашивают чаще всего",
      sub: "Если вашего вопроса здесь нет — напишите нам, и мы его добавим.",
      items: [
        { q: "Что такое «бесплатная диагностика» на практике?", a: "Разговор о ваших процессах и письменное резюме: что стоит оцифровать и в каком порядке. Бесплатно и без обязательства работать с нами дальше. Резюме остаётся у вас — можете использовать его сами или с кем-то другим." },
        { q: "Сколько это стоит?", a: "Зависит от того, что окажется нужным — поэтому цена появляется после плана, а не до него. Сначала определяем, что стоит делать и в каком порядке, затем оцениваем объём работы и считаем его по часовой ставке. Оценку вы получаете до начала работ, а не в конце." },
        { q: "Сколько времени это займёт?", a: "По-разному, поэтому мы не называем срок, пока не посмотрим. Проект может занять несколько недель или два-три месяца, и разницу определяют три вещи: есть ли у вас системы или начинаем с нуля, насколько выстроены процессы и насколько ваша команда доступна для вопросов и обучения. План, который вы получаете после диагностики, содержит сроки, а не только стоимость." },
        { q: "Что происходит после диагностики?", a: "Вы получаете резюме и решаете сами. Если хотите продолжить, готовим предложение с понятными шагами, стоимостью и сроками. Если нет — вам никто не звонит каждую неделю." },
        { q: "У нас уже есть свой IT-специалист. Зачем нам вы?", a: "Скорее всего, он действительно может это внедрить. Специалист, который хорошо знает функциональность, доведёт дело до конца — ему нужны только указания, где именно стоит вмешаться. Разница в другом: в анализе рабочих процессов. Знать, как работает система, — не то же самое, что понимать, какой процесс в вашей компании стоит менять, в каком порядке и зачем. Поэтому мы можем сделать только эту часть: анализ и план внедрения, а ваш специалист продолжит сам." },
        { q: "У нас уже есть Microsoft 365. Что ещё вы можете сделать?", a: "Обычно довольно много. В компаниях, с которыми мы работаем, мы часто видим одно и то же: Office 365 остаётся Word, Excel и местом для файлов, хотя умеет гораздо больше. Первое, что мы ищем, — не что вам купить, а что у вас есть и не используется." },
        { q: "Вы привязаны к конкретному поставщику ПО?", a: "Нет. Мы подбираем решение под вашу задачу, а не подгоняем вас под решение. Работаем с Microsoft 365, Google Workspace, Odoo и другими — и если то, что у вас уже есть, закрывает потребность, мы так и скажем, вместо того чтобы продавать что-то ещё. А если нужна новая система — CRM, продажи, склад, счета — у нас есть вариант без платной лицензии: Odoo Community, open source. Никакой подписки за пользователя: вы платите только за настройку под ваши процессы и хостинг." },
        { q: "Вы работаете только с крупными компаниями?", a: "Нет, скорее наоборот. Мы работаем с предпринимателями и малым и средним бизнесом. На этом масштабе результат виден быстрее всего: меньше систем нужно согласовывать, а решения принимаются без трёх уровней утверждения." },
        { q: "Если я использую ИИ, нужны ли мне цифровые системы?", a: "Да. ИИ их не заменяет, он работает на них — отвечает на основе данных, к которым имеет доступ. Если информация о клиентах разбросана по почте, WhatsApp и звонкам, которые никто не записал, читать ему нечего. Цифровые системы — это место, где данные становятся структурированными, и именно там ИИ действительно помогает." },
      ],
    },
    contact: {
      eyebrow: "Контакты",
      title: "Давайте посмотрим, где вы теряете время",
      sub: "Проводим диагностику ваших процессов, и вы получаете письменное резюме: что стоит оцифровать и в каком порядке. Бесплатно, без обязательств.",
      name: "Имя",
      namePh: "Ваше имя",
      email: "Email",
      emailPh: "email@primer.md",
      phone: "Телефон",
      phonePh: "+373 ...",
      message: "Сообщение",
      messagePh: "Расскажите о своём бизнесе и о том, что хотите улучшить.",
      send: "Отправить сообщение",
      sent: "Сообщение отправлено. Спасибо!",
      error: "Произошла ошибка. Попробуйте ещё раз.",
      detailsTitle: "Контактные данные",
      follow: "Мы в соцсетях",
    },
    footer: { rights: "Все права защищены.", tagline: "Технологии, которые оптимизируют ваш бизнес." },
  },
} as const;

export const contactInfo = {
  email: "contact@switchdigital.md",
  phone: "+373 60 360 488",
  location: "Chișinău, Moldova",
  instagram: "https://www.instagram.com/switchdigital_md/",
  facebook: "https://www.facebook.com/profile.php?id=61597170840144",
  tiktok: "https://www.tiktok.com/@switchdigital.md",
  linkedin: "https://www.linkedin.com/company/switchdigitalmd",
};

/* ------------------------------------------------------------------ */
/* Formularul de contact: servicii, consimțământ, confidențialitate.   */
/* Stau în afara `content`, intenționat: `content` se poate salva în    */
/* baza de date din /admin, iar o copie mai veche n-ar avea cheile noi. */
/* ------------------------------------------------------------------ */

/* Adresa paginii de confidențialitate în fiecare limbă (ca la FAQ). */
export const privacyPath: Record<Lang, string> = {
  ro: "/confidentialitate",
  en: "/en/privacy",
  ru: "/ru/privacy",
};

/* Versiunea textului de consimțământ. Se salvează pe fiecare lead, ca să
   știm la ce text a fost de acord omul. Schimb-o când schimbi textul bifei
   sau politica de confidențialitate. */
export const CONSENT_VERSION = "2026-11";

/* Codurile serviciilor. Ordinea e și ordinea din formular.
   În Odoo, fiecare cod devine o etichetă CRM (vezi lib/odoo.ts). */
export const SERVICE_CODES = ["existing", "odoo", "automation", "consulting", "other"] as const;
export type ServiceCode = (typeof SERVICE_CODES)[number];

export const formText: Record<
  Lang,
  {
    service: string;
    servicePh: string;
    services: Record<ServiceCode, string>;
    consentBefore: string;
    consentLink: string;
    consentAfter: string;
    consentRequired: string;
    sent: string;
    error: string;
    privacy: string;
  }
> = {
  ro: {
    service: "Ce serviciu te interesează?",
    servicePh: "Alege (opțional)",
    services: {
      existing: "Optimizarea instrumentelor pe care le am",
      odoo: "Sistem nou fără licență plătită (Odoo)",
      automation: "Automatizare / AI",
      consulting: "Consultanță",
      other: "Altceva",
    },
    consentBefore: "Sunt de acord cu prelucrarea datelor mele personale conform ",
    consentLink: "Politicii de confidențialitate",
    consentAfter: ".",
    consentRequired: "Bifează acordul pentru prelucrarea datelor ca să poți trimite mesajul.",
    sent: "Mesajul a fost trimis. Îți mulțumim!",
    error: "A apărut o eroare. Încearcă din nou.",
    privacy: "Confidențialitate",
  },
  en: {
    service: "Which service are you interested in?",
    servicePh: "Choose (optional)",
    services: {
      existing: "Getting more from tools I already have",
      odoo: "New system with no license fees (Odoo)",
      automation: "Automation / AI",
      consulting: "Consulting",
      other: "Other",
    },
    consentBefore: "I agree to the processing of my personal data in accordance with the ",
    consentLink: "Privacy Policy",
    consentAfter: ".",
    consentRequired: "Please tick the data processing consent to send your message.",
    sent: "Message sent. Thank you!",
    error: "Something went wrong. Please try again.",
    privacy: "Privacy",
  },
  ru: {
    service: "Какая услуга вас интересует?",
    servicePh: "Выберите (необязательно)",
    services: {
      existing: "Оптимизация инструментов, которые у меня уже есть",
      odoo: "Новая система без платной лицензии (Odoo)",
      automation: "Автоматизация / ИИ",
      consulting: "Консалтинг",
      other: "Другое",
    },
    consentBefore: "Я согласен(на) на обработку моих персональных данных в соответствии с ",
    consentLink: "Политикой конфиденциальности",
    consentAfter: ".",
    consentRequired: "Отметьте согласие на обработку данных, чтобы отправить сообщение.",
    sent: "Сообщение отправлено. Спасибо!",
    error: "Произошла ошибка. Попробуйте ещё раз.",
    privacy: "Конфиденциальность",
  },
};

/* ------------------------------------------------------------------ */
/* Secțiunea cu Alex și Switchy (personajele din reels).                */
/* Stă în afara `content` din același motiv ca formText.                */
/* ------------------------------------------------------------------ */
export const switchyText: Record<
  Lang,
  { eyebrow: string; title: string; body: string; cta: string; follow: string; alt: string }
> = {
  ro: {
    eyebrow: "Înainte să cumperi încă o aplicație",
    title: "Stai puțin… nu cumva o ai deja?",
    body: "Alex are o firmă și multe idei. Când apare o nevoie nouă, se gândește la încă o aplicație. Switchy îi arată că funcția căutată e deja în sistemul lui, doar că n-a fost pornită. Asta facem și noi: căutăm întâi ce ai deja.",
    cta: "Vezi ce poți porni la tine",
    follow: "Poveștile lui Alex și Switchy, pe",
    alt: "Alex ține o pictogramă de aplicație nouă, iar Switchy îi arată aceeași funcție, deja existentă, pe monitorul lui",
  },
  en: {
    eyebrow: "Before you buy one more app",
    title: "Wait… don't you already have it?",
    body: "Alex runs a business and has plenty of ideas. When a new need comes up, he thinks of one more app. Switchy shows him the feature is already in his system, just never switched on. That's what we do too: we look at what you already have first.",
    cta: "See what you can switch on",
    follow: "Alex and Switchy's stories, on",
    alt: "Alex holds a new app icon while Switchy points to the same feature, already available, on his screen",
  },
  ru: {
    eyebrow: "Прежде чем покупать ещё одно приложение",
    title: "Погодите… а может, оно у вас уже есть?",
    body: "У Алекса свой бизнес и много идей. Когда появляется новая задача, он думает о ещё одном приложении. Switchy показывает ему, что нужная функция уже есть в его системе — просто её не включили. Мы делаем так же: сначала смотрим, что у вас уже есть.",
    cta: "Узнать, что можно включить у вас",
    follow: "Истории Алекса и Switchy — в",
    alt: "Алекс держит значок нового приложения, а Switchy показывает ту же функцию, уже доступную на его экране",
  },
};
