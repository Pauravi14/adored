(() => {
  const STORAGE_KEY = "adored-lang";

  const strings = {
    en: {
      "meta.title": "Adored Us — Websites, logos & business setup",
      "meta.description":
        "Adored Us helps new businesses with websites, logos, Google Workspace email, Google Maps, blogs, and Instagram.",
      "skip": "Skip to content",
      "nav.menu": "Menu",
      "lang.label": "Language",
      "nav.services": "Services",
      "nav.pricing": "Pricing",
      "nav.samples": "Samples",
      "nav.process": "Process",
      "nav.contact": "Contact",
      "hero.scratch": "Scratch",
      "hero.brand": "Brand",
      "hero.path_aria": "Scratch to Brand",
      "hero.lead":
        "Website, logo, business email, and Google Business Profile — planned simply, built cleanly, handed over so you can edit small things yourself. Led by Pauravi and Souma as partners.",
      "hero.cta_pricing": "See pricing",
      "hero.cta_samples": "Browse samples",
      "services.eyebrow": "Services",
      "services.title": "What we help you launch",
      "services.s1.title": "Business website",
      "services.s1.body":
        "A simple professional site — Home, Services, About, Contact — mobile-friendly and editable for small text updates later.",
      "services.s2.title": "Logo design",
      "services.s2.body":
        "2–3 clean concepts with one revision round. Files ready for website, Google profile, and documents.",
      "services.s3.title": "Domain & business email",
      "services.s3.body":
        "Domain guidance and Google Workspace setup so you can use info@yourbusiness.com.",
      "services.s4.title": "Google Maps & visibility",
      "services.s4.body":
        "Business Profile updates, blogs on your site, and Instagram — booked à la carte.",
      "pricing.eyebrow": "Pricing",
      "pricing.title": "Services & fees",
      "pricing.intro":
        "All prices are <strong>net (excl. VAT)</strong>. Book what you need — each line item is priced separately.",
      "pricing.ongoing": "Ongoing work — à la carte",
      "pricing.blog.title": "Blog",
      "pricing.blog.body":
        "We draft the full post in German (~600–800 words). You review facts; we publish on your site with basic SEO.",
      "pricing.ig.title": "Instagram — full post",
      "pricing.ig.body":
        "A complete feed post — image, German caption, and hashtags. You approve before we publish. Includes up to <strong>2</strong> review rounds; each extra round is <strong>€5</strong>.",
      "pricing.maps.title": "Maps — address & link",
      "pricing.maps.body":
        "Correct address on Google Maps, match website/Impressum, fix Maps link on site — billed per change.",
      "unit.post": "per post",
      "unit.change": "per change",
      "pricing.launch": "Launch studio (new businesses)",
      "pricing.launch.lead": "One-time fees when you build website, logo, and email from scratch.",
      "pricing.website.title": "Website",
      "pricing.website.body":
        "Simple professional business website (about 3–5 pages), mobile-friendly, editable for small text updates, and one revision round. Ask about bundling first-time Google listing setup at launch.",
      "pricing.domain.title": "Domain + Google Workspace setup",
      "pricing.domain.body":
        "Domain selection help, DNS guidance, and business email setup (e.g. info@yourbusiness.com).",
      "pricing.logo.title": "Logo design",
      "pricing.logo.body": "2–3 concepts, one revision round, PNG + SVG/PDF for web and documents.",
      "unit.onetime": "one-time",
      "unit.setup": "one-time setup",
      "pricing.updates": "Website updates",
      "pricing.updates.lead": "Small edits on the live site — no layout or code rework.",
      "pricing.batch.title": "Small updates batch",
      "pricing.batch.body":
        "Small edits on the live site — for example replacing a current image, or replacing existing text (up to 150 words).",
      "unit.batch": "per batch",
      "pricing.extra.title": "Extra page",
      "pricing.extra.body":
        "Additional page beyond the agreed starter structure — includes up to 3 new images and content you provide.",
      "unit.page": "per page",
      "pricing.revision.title": "Extra revision round",
      "pricing.revision.body": "Beyond the included round — website, logo, or blog.",
      "unit.round": "per round",
      "pricing.referral.label": "Referral discount",
      "pricing.referral.body":
        "Get <strong>10% off your total studio fee</strong> when you are referred by someone, or when you refer a new client to us. The discount applies once to the combined studio invoice (all selected studio services together) — not to domain, Google Workspace, or hosting paid to providers. Mention the referrer’s name when you contact us.",
      "pricing.provider": "Provider costs you pay directly",
      "pricing.provider.lead":
        "These are not studio fees. You pay the provider; we guide the setup. Accounts stay in your name.",
      "pricing.provider.domain.title": "Domain name",
      "pricing.provider.domain.body":
        "Your web address (for example yourbusiness.de). Price depends on ending and registrar.",
      "pricing.provider.workspace.title": "Google Workspace",
      "pricing.provider.workspace.body":
        "Business email like info@yourbusiness.com (Business Starter, approx.).",
      "unit.year": "per year",
      "unit.user_month": "per user / month",
      "pricing.provider.hosting.title": "Website hosting / builder",
      "pricing.provider.hosting.body":
        "Only if the chosen website tool needs a paid plan. Some starter options can be low-cost.",
      "unit.month": "per month",
      "pricing.provider.gbp.title": "Google Business Profile",
      "pricing.provider.gbp.body": "Google Maps / local business listing platform fee.",
      "unit.free": "free",
      "samples.eyebrow": "Samples",
      "samples.title": "Website, logo & combination ideas",
      "samples.body":
        "Browse style directions before we start — website looks, logos, and full matched combinations. Pick what fits your business, or tell us what to change.",
      "samples.cta": "Open design samples",
      "process.eyebrow": "Process",
      "process.title": "How we work",
      "process.s1.title": "Meet & decide",
      "process.s1.body": "Structure, style, logo direction, and services.",
      "process.s2.title": "Build & review",
      "process.s2.body": "First draft of website and/or logo concepts for feedback.",
      "process.s3.title": "Launch & hand over",
      "process.s3.body": "Go live, set up email/Google profile, and show you small edits.",
      "about.eyebrow": "About",
      "about.title": "Pauravi & Souma",
      "about.lead":
        "We’re a small studio duo based in Paderborn. Pauravi and Souma work as partners — design, websites, logos, and Google setup for new businesses.",
      "about.p.role": "Design · websites · logos",
      "about.p.body":
        "Computer Engineering master’s student. Builds clean digital setups for new businesses — website, logo direction, and Google basics.",
      "about.s.role": "Build · setup · technical",
      "about.s.body":
        "Partner on builds and technical setup — so your site, email, and business profile land cleanly.",
      "contact.eyebrow": "Contact",
      "contact.title": "Ready to start?",
      "contact.body":
        "Tell us about your business, timeline, and which services you want. Based in Paderborn — meetings or WhatsApp both work.",
      "contact.whatsapp": "WhatsApp",
      "contact.wa_aria": "Chat on WhatsApp",
      "samples.meta.title": "Design Samples — Adored Us",
      "samples.topbar.note": "Design samples",
      "samples.tabs.label": "Sample type",
      "samples.tab.website.label": "Website",
      "samples.tab.website.hint": "Color & layout directions",
      "samples.tab.logo.label": "Logo",
      "samples.tab.logo.hint": "Marks & wordmarks",
      "samples.tab.combo.label": "Combinations",
      "samples.tab.combo.hint": "Matched full sets",
      "samples.tab.live.label": "Live colors",
      "samples.tab.live.hint": "Pick & preview live",
      "samples.empty.strong": "Choose a lane",
      "samples.empty.text": "Pick Website, Logo, Combinations, or Live colors.",
      "samples.live.palette": "Live color palette",
      "samples.live.side": "Sidebar / dark",
      "samples.live.accent": "Button / accent",
      "samples.live.main": "Main background",
      "samples.live.text": "Text",
      "samples.live.copy": "Copy palette hex codes",
      "samples.live.preview": "Live preview",
      "samples.live.copied": "Copied!",
      "samples.live.copy_fail": "Copy failed — select manually",
      "samples.nav.prev": "Previous sample",
      "samples.nav.next": "Next sample",
    },
    de: {
      "meta.title": "Adored Us — Websites, Logos & Business-Setup",
      "meta.description":
        "Adored Us unterstützt neue Unternehmen mit Website, Logo, Google Workspace, Google Maps, Blogs und Instagram.",
      "skip": "Zum Inhalt springen",
      "nav.menu": "Menü",
      "lang.label": "Sprache",
      "nav.services": "Leistungen",
      "nav.pricing": "Preise",
      "nav.samples": "Beispiele",
      "nav.process": "Ablauf",
      "nav.contact": "Kontakt",
      "hero.scratch": "Idee",
      "hero.brand": "Marke",
      "hero.path_aria": "Von der Idee zur Marke",
      "hero.lead":
        "Website, Logo, Business-E-Mail und Google Unternehmensprofil — klar geplant, sauber umgesetzt, mit Übergabe für kleine Textänderungen. Von Pauravi und Souma als Partner-Studio.",
      "hero.cta_pricing": "Preise ansehen",
      "hero.cta_samples": "Beispiele ansehen",
      "services.eyebrow": "Leistungen",
      "services.title": "Wobei wir Sie beim Start helfen",
      "services.s1.title": "Business-Website",
      "services.s1.body":
        "Eine schlanke professionelle Website — Start, Leistungen, Über uns, Kontakt — mobilfreundlich und später für kleine Textupdates nutzbar.",
      "services.s2.title": "Logo-Design",
      "services.s2.body":
        "2–3 klare Konzepte mit einer Korrekturrunde. Dateien für Website, Google-Profil und Dokumente.",
      "services.s3.title": "Domain & Business-E-Mail",
      "services.s3.body":
        "Domain-Beratung und Google-Workspace-Einrichtung für z. B. info@ihrefirma.de.",
      "services.s4.title": "Google Maps & Sichtbarkeit",
      "services.s4.body":
        "Unternehmensprofil-Pflege, Blogs auf Ihrer Website und Instagram — einzeln nach Bedarf buchbar.",
      "pricing.eyebrow": "Preise",
      "pricing.title": "Leistungen & Honorare",
      "pricing.intro":
        "Alle Preise <strong>netto (zzgl. MwSt.)</strong>. Buchen Sie nur, was Sie brauchen — jede Position einzeln.",
      "pricing.ongoing": "Laufende Arbeit — Einzelleistungen",
      "pricing.blog.title": "Blog",
      "pricing.blog.body":
        "Wir schreiben den vollständigen Beitrag auf Deutsch (~600–800 Wörter). Sie prüfen die Fakten; wir veröffentlichen mit Basis-SEO.",
      "pricing.ig.title": "Instagram — kompletter Beitrag",
      "pricing.ig.body":
        "Ein fertiger Feed-Post — Bild, deutscher Text und Hashtags. Sie geben frei, danach veröffentlichen wir. Bis zu <strong>2</strong> Korrekturrunden inklusive; jede weitere Runde <strong>5 €</strong>.",
      "pricing.maps.title": "Maps — Adresse & Link",
      "pricing.maps.body":
        "Adresse auf Google Maps, Abgleich mit Website/Impressum, Maps-Link auf der Website — abgerechnet pro Änderung.",
      "unit.post": "pro Beitrag",
      "unit.change": "pro Änderung",
      "pricing.launch": "Launch-Studio (neue Unternehmen)",
      "pricing.launch.lead": "Einmalige Honorare für Website, Logo und E-Mail von Grund auf.",
      "pricing.website.title": "Website",
      "pricing.website.body":
        "Schlanke Business-Website (ca. 3–5 Seiten), mobilfreundlich, kleine Textupdates möglich, eine Korrekturrunde inklusive. Google-Eintrag beim Start gern im Paket.",
      "pricing.domain.title": "Domain + Google Workspace",
      "pricing.domain.body":
        "Domain-Auswahl, DNS-Hilfe und Business-E-Mail (z. B. info@ihrefirma.de).",
      "pricing.logo.title": "Logo-Design",
      "pricing.logo.body": "2–3 Konzepte, eine Korrekturrunde, PNG + SVG/PDF für Web und Druck.",
      "unit.onetime": "einmalig",
      "unit.setup": "Einmal-Setup",
      "pricing.updates": "Website-Updates",
      "pricing.updates.lead": "Kleine Anpassungen auf der Live-Website — kein Layout- oder Code-Umbau.",
      "pricing.batch.title": "Kleines Update-Paket",
      "pricing.batch.body":
        "Kleine Änderungen auf der Live-Website — z. B. ein Bild ersetzen oder vorhandenen Text austauschen (bis 150 Wörter).",
      "unit.batch": "pro Paket",
      "pricing.extra.title": "Zusätzliche Seite",
      "pricing.extra.body":
        "Weitere Seite über die vereinbarte Startstruktur — inkl. bis zu 3 neuen Bildern und von Ihnen gelieferten Inhalten.",
      "unit.page": "pro Seite",
      "pricing.revision.title": "Zusätzliche Korrekturrunde",
      "pricing.revision.body": "Über die enthaltene Runde hinaus — Website, Logo oder Blog.",
      "unit.round": "pro Runde",
      "pricing.referral.label": "Empfehlungsrabatt",
      "pricing.referral.body":
        "<strong>10 % Rabatt auf das gesamte Studio-Honorar</strong>, wenn Sie empfohlen werden oder uns einen neuen Kunden vermitteln. Einmal auf die kombinierte Studio-Rechnung — nicht auf Domain, Google Workspace oder Hosting beim Anbieter. Nennen Sie den Namen der Person bei der Anfrage.",
      "pricing.provider": "Anbieterkosten — Sie zahlen direkt",
      "pricing.provider.lead":
        "Keine Studio-Honorare. Sie zahlen den Anbieter; wir begleiten die Einrichtung. Konten bleiben auf Ihren Namen.",
      "pricing.provider.domain.title": "Domain",
      "pricing.provider.domain.body":
        "Ihre Webadresse (z. B. ihrefirma.de). Preis je nach Endung und Anbieter.",
      "pricing.provider.workspace.title": "Google Workspace",
      "pricing.provider.workspace.body":
        "Business-E-Mail wie info@ihrefirma.de (Business Starter, ca.).",
      "unit.year": "pro Jahr",
      "unit.user_month": "pro Nutzer / Monat",
      "pricing.provider.hosting.title": "Website-Hosting / Baukasten",
      "pricing.provider.hosting.body":
        "Nur wenn das gewählte Tool einen kostenpflichtigen Plan braucht.",
      "unit.month": "pro Monat",
      "pricing.provider.gbp.title": "Google Unternehmensprofil",
      "pricing.provider.gbp.body": "Plattformgebühr für Google Maps / lokales Profil.",
      "unit.free": "kostenlos",
      "samples.eyebrow": "Beispiele",
      "samples.title": "Ideen für Website, Logo & Kombinationen",
      "samples.body":
        "Stilrichtungen vor dem Start — Website-Looks, Logos und passende Kombinationen. Wählen Sie, was passt, oder sagen Sie, was wir anpassen sollen.",
      "samples.cta": "Design-Beispiele öffnen",
      "process.eyebrow": "Ablauf",
      "process.title": "So arbeiten wir",
      "process.s1.title": "Kennenlernen & Plan",
      "process.s1.body": "Struktur, Stil, Logo-Richtung und Leistungen.",
      "process.s2.title": "Umsetzung & Feedback",
      "process.s2.body": "Erster Entwurf von Website und/oder Logo-Konzepten.",
      "process.s3.title": "Livegang & Übergabe",
      "process.s3.body": "Veröffentlichung, E-Mail/Google-Profil und kleine Selbst-Edits zeigen.",
      "about.eyebrow": "Über uns",
      "about.title": "Pauravi & Souma",
      "about.lead":
        "Ein kleines Partner-Studio in Paderborn — Design, Websites, Logos und Google-Setup für neue Unternehmen.",
      "about.p.role": "Design · Websites · Logos",
      "about.p.body":
        "Master-Studentin Computer Engineering. Saubere digitale Starts — Website, Logo und Google-Basics.",
      "about.s.role": "Umsetzung · Setup · Technik",
      "about.s.body":
        "Partnerin für technische Umsetzung — damit Website, E-Mail und Unternehmensprofil stimmig live gehen.",
      "contact.eyebrow": "Kontakt",
      "contact.title": "Bereit zu starten?",
      "contact.body":
        "Erzählen Sie uns von Ihrem Business, Zeitplan und gewünschten Leistungen. Paderborn — Treffen oder WhatsApp.",
      "contact.whatsapp": "WhatsApp",
      "contact.wa_aria": "Per WhatsApp chatten",
      "samples.meta.title": "Design-Beispiele — Adored Us",
      "samples.topbar.note": "Design-Beispiele",
      "samples.tabs.label": "Beispieltyp",
      "samples.tab.website.label": "Website",
      "samples.tab.website.hint": "Farben & Layout",
      "samples.tab.logo.label": "Logo",
      "samples.tab.logo.hint": "Zeichen & Wortmarke",
      "samples.tab.combo.label": "Kombinationen",
      "samples.tab.combo.hint": "Abgestimmte Sets",
      "samples.tab.live.label": "Live-Farben",
      "samples.tab.live.hint": "Auswählen & ansehen",
      "samples.empty.strong": "Bereich wählen",
      "samples.empty.text": "Website, Logo, Kombinationen oder Live-Farben.",
      "samples.live.palette": "Live-Farbpalette",
      "samples.live.side": "Seitenleiste / dunkel",
      "samples.live.accent": "Button / Akzent",
      "samples.live.main": "Haupt-Hintergrund",
      "samples.live.text": "Text",
      "samples.live.copy": "Farbwerte kopieren",
      "samples.live.preview": "Live-Vorschau",
      "samples.live.copied": "Kopiert!",
      "samples.live.copy_fail": "Kopieren fehlgeschlagen",
      "samples.nav.prev": "Vorheriges Beispiel",
      "samples.nav.next": "Nächstes Beispiel",
    },
  };

  function t(lang, key) {
    return strings[lang]?.[key] ?? strings.en[key] ?? "";
  }

  function getLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "de" ? "de" : "en";
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(lang, el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(lang, el.getAttribute("data-i18n-aria")));
    });

    const titleKey = document.body.dataset.i18nTitle;
    if (titleKey) document.title = t(lang, titleKey);

    const meta = document.querySelector('meta[name="description"]');
    const descKey = document.body.dataset.i18nDesc;
    if (meta && descKey) meta.setAttribute("content", t(lang, descKey));

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.dispatchEvent(new CustomEvent("adored:lang", { detail: { lang } }));
  }

  function setLang(lang) {
    const next = lang === "de" ? "de" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }

  function init() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    apply(getLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.AdoredI18n = { setLang, getLang, t };
})();