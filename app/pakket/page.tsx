"use client";

import { useState } from "react";
import Link from "next/link";
import "../ms-home.css";
import { PLANS, MODULES, formatPrice } from "../lib/public-pricing";
import { type Lang } from "../lib/addons-data";

/* ============================================================
   VERTALINGEN
============================================================ */

const translations: Record<Lang, {
  navHome: string;
  navPortfolio: string;
  navPackages: string;
  navPakket: string;
  navClientArea: string;
  navCta: string;
  heroEye: string;
  heroTitleL1: string;
  heroTitleL2: string;
  heroText: string;
  heroBackLink: string;
  domainEye: string;
  domainTitle: string;
  domainText: string;
  domainPlaceholder: string;
  domainBtn: string;
  domainBtnChecking: string;
  domainAvailable: string;
  domainTaken: string;
  domainInvalid: string;
  domainError: string;
  domainCta: string;
  packageEye: string;
  packageTitle: string;
  packagePrice: string;
  packagePer: string;
  packageNote: string;
  packageIntro: string;
  packageCta: string;
  featuresTitle: string;
  addonsEye: string;
  addonsTitle: string;
  addonsSub: string;
  addonPerMonth: string;
  includedLabel: string;
  idealLabel: string;
  ctaTitle: string;
  ctaText: string;
  ctaBtn: string;
  footerTagline: string;
  footerAppointment: string;
}> = {
  nl: {
    navHome: "Home",
    navPortfolio: "Portfolio",
    navPackages: "Pakketten",
    navPakket: "Pakket & add-ons",
    navClientArea: "Klantengedeelte",
    navCta: "Afspraak inplannen",
    heroEye: "Pakket & Add-ons",
    heroTitleL1: "Eén pakket.",
    heroTitleL2: "Zo veel mogelijkheden.",
    heroText: "Op deze pagina leggen we het Website Essential pakket volledig uit en beschrijven we elke add-on in detail — zodat je precies weet wat je krijgt en wat je eventueel kan toevoegen om jouw website helemaal van jou te maken.",
    heroBackLink: "← Terug naar de homepage",
    domainEye: "Domeincheck",
    domainTitle: "Is jouw domeinnaam nog vrij?",
    domainText: "Check meteen of de domeinnaam voor jouw website nog beschikbaar is. Nog geen idee? Geen probleem, we denken graag mee tijdens het kennismakingsgesprek.",
    domainPlaceholder: "bv. jouwbedrijf.be",
    domainBtn: "Check beschikbaarheid",
    domainBtnChecking: "Even checken…",
    domainAvailable: "is nog vrij! 🎉",
    domainTaken: "is helaas al in gebruik.",
    domainInvalid: "Vul een geldige domeinnaam in (bv. jouwbedrijf.be).",
    domainError: "Domeincheck is even niet beschikbaar. Probeer het later opnieuw.",
    domainCta: "Plan je gratis gesprek →",
    packageEye: "Het pakket",
    packageTitle: "Website Essential",
    packagePrice: "€19,99",
    packagePer: "/maand",
    packageNote: "Geen setup kosten · Premium service voor iedereen",
    packageIntro: "Website Essential is ons basispakket — en die basis is alles behalve magertjes. Voor één vast bedrag per maand krijg je een volledig op maat ontworpen website, inclusief hosting, onderhoud en support. Geen verborgen kosten, geen verrassingen achteraf: gewoon een professionele website die werkt voor jouw zaak.",
    packageCta: "Plan een gratis kennismakingsgesprek",
    featuresTitle: "Wat zit er allemaal in?",
    addonsEye: "Add-ons",
    addonsTitle: "Maak je website helemaal van jou",
    addonsSub: "Het Website Essential pakket is je stevige basis. Met deze add-ons bouw je verder uit naar precies wat jouw zaak nodig heeft — kies er één, een paar, of combineer ze allemaal.",
    addonPerMonth: "/mnd",
    includedLabel: "Wat je krijgt",
    idealLabel: "Ideaal voor",
    ctaTitle: "Klaar om te starten?",
    ctaText: "Plan een gratis en vrijblijvend kennismakingsgesprek van 30 minuten. We bespreken je zaak, je wensen en welke add-ons interessant zijn voor jou.",
    ctaBtn: "Plan je gratis gesprek",
    footerTagline: "Professionele websites die nieuwe klanten opleveren voor zelfstandigen en KMO's.",
    footerAppointment: "Afspraak",
  },
  fr: {
    navHome: "Accueil",
    navPortfolio: "Portfolio",
    navPackages: "Formules",
    navPakket: "Formule & add-ons",
    navClientArea: "Espace client",
    navCta: "Prendre rendez-vous",
    heroEye: "Formule & Add-ons",
    heroTitleL1: "Une formule.",
    heroTitleL2: "Une infinité de possibilités.",
    heroText: "Sur cette page, nous expliquons en détail la formule Website Essential et décrivons chaque add-on — pour que vous sachiez exactement ce que vous obtenez et ce que vous pouvez ajouter pour faire de votre site quelque chose qui vous ressemble entièrement.",
    heroBackLink: "← Retour à l'accueil",
    domainEye: "Vérification de domaine",
    domainTitle: "Votre nom de domaine est-il disponible ?",
    domainText: "Vérifiez immédiatement si le nom de domaine de votre site est encore disponible. Pas encore d'idée ? Aucun souci, nous y réfléchirons ensemble lors de l'appel découverte.",
    domainPlaceholder: "ex. votreentreprise.be",
    domainBtn: "Vérifier la disponibilité",
    domainBtnChecking: "Vérification…",
    domainAvailable: "est disponible ! 🎉",
    domainTaken: "est malheureusement déjà pris.",
    domainInvalid: "Indiquez un nom de domaine valide (ex. votreentreprise.be).",
    domainError: "La vérification de domaine est temporairement indisponible. Réessayez plus tard.",
    domainCta: "Planifier mon appel gratuit →",
    packageEye: "La formule",
    packageTitle: "Website Essential",
    packagePrice: "€19,99",
    packagePer: "/mois",
    packageNote: "Pas de frais de mise en service · Service premium pour tous",
    packageIntro: "Website Essential est notre formule de base — et cette base n'a rien de minimaliste. Pour un montant fixe par mois, vous obtenez un site entièrement sur mesure, hébergement, maintenance et support inclus. Pas de frais cachés, pas de surprises par la suite : juste un site professionnel qui fonctionne pour votre activité.",
    packageCta: "Planifier un appel découverte gratuit",
    featuresTitle: "Qu'est-ce qui est inclus ?",
    addonsEye: "Add-ons",
    addonsTitle: "Faites de votre site quelque chose qui vous ressemble",
    addonsSub: "La formule Website Essential est votre base solide. Avec ces add-ons, vous l'enrichissez exactement selon les besoins de votre activité — choisissez-en un, plusieurs, ou combinez-les tous.",
    addonPerMonth: "/mois",
    includedLabel: "Ce que vous obtenez",
    idealLabel: "Idéal pour",
    ctaTitle: "Prêt à démarrer ?",
    ctaText: "Planifiez un appel découverte gratuit et sans engagement de 30 minutes. Nous discuterons de votre activité, de vos souhaits et des add-ons qui pourraient vous intéresser.",
    ctaBtn: "Planifier mon appel gratuit",
    footerTagline: "Des sites web professionnels qui génèrent de nouveaux clients pour indépendants et PME.",
    footerAppointment: "Rendez-vous",
  },
  en: {
    navHome: "Home",
    navPortfolio: "Portfolio",
    navPackages: "Packages",
    navPakket: "Package & add-ons",
    navClientArea: "Client area",
    navCta: "Book a call",
    heroEye: "Package & Add-ons",
    heroTitleL1: "One package.",
    heroTitleL2: "Endless possibilities.",
    heroText: "On this page we explain the Website Essential package in full detail and describe every add-on — so you know exactly what you get and what you can add on top to make your website completely your own.",
    heroBackLink: "← Back to homepage",
    domainEye: "Domain check",
    domainTitle: "Is your domain name still available?",
    domainText: "Check right away whether the domain name for your website is still available. No idea yet? No problem, we're happy to brainstorm during the intro call.",
    domainPlaceholder: "e.g. yourbusiness.be",
    domainBtn: "Check availability",
    domainBtnChecking: "Checking…",
    domainAvailable: "is still available! 🎉",
    domainTaken: "is unfortunately already taken.",
    domainInvalid: "Enter a valid domain name (e.g. yourbusiness.be).",
    domainError: "Domain check is temporarily unavailable. Please try again later.",
    domainCta: "Book my free call →",
    packageEye: "The package",
    packageTitle: "Website Essential",
    packagePrice: "€19,99",
    packagePer: "/month",
    packageNote: "No setup fees · Premium service for everyone",
    packageIntro: "Website Essential is our base package — and that base is anything but basic. For one fixed amount per month, you get a fully custom-designed website, including hosting, maintenance and support. No hidden costs, no surprises afterwards: just a professional website that works for your business.",
    packageCta: "Book a free intro call",
    featuresTitle: "What's included?",
    addonsEye: "Add-ons",
    addonsTitle: "Make your website completely your own",
    addonsSub: "The Website Essential package is your solid foundation. With these add-ons you expand it into exactly what your business needs — pick one, a few, or combine them all.",
    addonPerMonth: "/mo",
    includedLabel: "What you get",
    idealLabel: "Ideal for",
    ctaTitle: "Ready to get started?",
    ctaText: "Book a free, no-obligation 30-minute intro call. We'll discuss your business, your wishes, and which add-ons might be interesting for you.",
    ctaBtn: "Book my free call",
    footerTagline: "Professional websites that bring new customers to freelancers and SMEs.",
    footerAppointment: "Appointment",
  },
};

/* ============================================================
   PAGINA
============================================================ */

export default function PakketPage() {
  const [lang, setLang] = useState<Lang>("nl");
  const t = translations[lang];



  // Domeincheck
  const [domainQuery, setDomainQuery] = useState("");
  const [domainChecking, setDomainChecking] = useState(false);
  const [domainResult, setDomainResult] = useState<{ domain: string; available: boolean } | null>(null);
  const [domainError, setDomainError] = useState("");

  async function checkDomain() {
    const value = domainQuery.trim().toLowerCase();
    setDomainResult(null);
    setDomainError("");

    if (!value || !/^(?!-)[a-z0-9-]{1,63}(?<!-)(\.[a-z0-9-]{1,63})*\.[a-z]{2,24}$/.test(value)) {
      setDomainError(t.domainInvalid);
      return;
    }

    setDomainChecking(true);
    try {
      const res = await fetch(`/api/domain-check?domain=${encodeURIComponent(value)}`);
      const data = await res.json();
      if (!res.ok) {
        setDomainError(data.error || t.domainError);
      } else {
        setDomainResult({ domain: data.domain, available: data.available });
      }
    } catch {
      setDomainError(t.domainError);
    } finally {
      setDomainChecking(false);
    }
  }

  const nav = lang==="nl"?["Websites","Apps","Portfolio","Abonnementen","Gratis demo"]:lang==="en"?["Websites","Apps","Work","Subscriptions","Free demo"]:["Sites web","Applications","Portfolio","Abonnements","Démo gratuite"];
  const c = lang==="nl"?{title:"Jouw digitale partner.",subtitle:"Zonder opstartkosten.",intro:"Een website voor jouw paardenbedrijf, met hosting, onderhoud en ondersteuning in één maandelijks abonnement.",custom:"Apps, webshops & veilingen.",customText:"Een op maat berekend abonnement voor grotere projecten. We spreken de functionaliteiten, ontwikkeltijd en looptijd vooraf af.",customPrice:"Prijs op aanvraag",foot:"Digital design & technology voor de paardenwereld."}:lang==="en"?{title:"Your digital partner.",subtitle:"No setup fees.",intro:"A website for your equestrian business, with hosting, maintenance and support in one monthly subscription.",custom:"Apps, commerce & auctions.",customText:"A tailored subscription for larger projects. Features, development scope and contract length are agreed in advance.",customPrice:"Custom pricing",foot:"Digital design & technology for the horse industry."}:{title:"Votre partenaire digital.",subtitle:"Sans frais de démarrage.",intro:"Un site pour votre entreprise équestre, avec hébergement, maintenance et assistance dans un abonnement mensuel.",custom:"Applications, boutiques et enchères.",customText:"Un abonnement sur mesure pour les grands projets. Le périmètre et la durée sont convenus à l’avance.",customPrice:"Tarif sur mesure",foot:"Design digital et technologie pour le monde équestre."};
  return <main className="ms-next" lang={lang}>
  <header className="ms-nav"><div className="ms-shell ms-nav-inner"><Link href="/" className="ms-brand"><b>MS</b> webdesign.</Link><nav className="ms-nav-links" aria-label="Main navigation">{nav.map((label,i)=><Link key={label} href={["/#websites","/#apps","/portfolio","/pakket","/#demo"][i]} aria-current={i===3?"page":undefined}>{label}</Link>)}</nav><div className="ms-nav-right"><Link href="/login">{t.navClientArea}</Link><select value={lang} onChange={e=>setLang(e.target.value as Lang)} aria-label="Language"><option value="nl">NL</option><option value="en">EN</option><option value="fr">FR</option></select><Link className="ms-button small" href="/#planning">{t.navCta}</Link></div></div></header>
  <section className="ms-subhead ms-pricing-head"><div className="ms-shell ms-enter"><h1>{c.subtitle}</h1><p className="ms-intro">{c.intro}</p></div></section>
  <section className="ms-shell ms-plans"><div className="ms-plan-grid">{PLANS.map(p=><article className="ms-plan" key={p.key}><h2>{p.name}</h2><div className="ms-plan-price">{p.from&&<small>{lang==="nl"?"Vanaf ":lang==="en"?"From ":"À partir de "}</small>}{formatPrice(p.price,lang)}<small>{t.packagePer}</small></div><ul>{p[lang].map(feature=><li key={feature}>{feature}</li>)}</ul><Link className="ms-button" href={p.from?"/?plan="+p.key+"#planning":"/register?plan="+p.key}>{p.from?t.navCta:(lang==="nl"?"Start jouw project":lang==="en"?"Start your project":"Démarrer votre projet")}</Link></article>)}</div><p className="ms-plan-note">{lang==="nl"?"Prijzen excl. btw. Standaardwebsites: minimaal 12 maanden. Grotere projecten: looptijd en omvang vooraf afgesproken. Externe licenties en transactiekosten niet inbegrepen.":lang==="en"?"Prices exclude VAT. Standard websites: minimum 12 months. Larger projects: scope and term agreed in advance. External licences and transaction fees excluded.":"Prix hors TVA. Sites standard : 12 mois minimum. Grands projets : périmètre et durée convenus à l’avance. Licences externes et frais de transaction exclus."}</p></section>
  <section className="ms-section ms-shell ms-module-section"><div className="ms-section-head"><h2>{lang==="nl"?"Uitbreiden wanneer je wilt.":lang==="en"?"Extend whenever you need.":"Évoluez à votre rythme."}</h2><p className="ms-intro">{lang==="nl"?"Voeg alleen toe wat je nodig hebt.":lang==="en"?"Add only what you need.":"Ajoutez uniquement ce dont vous avez besoin."}</p></div><div className="ms-module-links">{MODULES.map(m=><Link key={m.key} href={"/?module="+m.key+"#planning"}><span className="ms-module-name">{m[lang]}</span><span className="ms-module-price">{formatPrice(m.price,lang)}<small>{m.recurring?t.packagePer:lang==="nl"?" / 30 min":lang==="en"?" / 30 min":" / 30 min"}</small></span></Link>)}</div></section>
  <section className="ms-section ms-work"><div className="ms-shell ms-domain"><h2>{t.domainTitle}</h2><p className="ms-intro">{t.domainText}</p><form onSubmit={e=>{e.preventDefault();checkDomain()}}><input value={domainQuery} onChange={e=>setDomainQuery(e.target.value)} placeholder={t.domainPlaceholder} aria-label={t.domainTitle} autoCapitalize="off" autoCorrect="off" spellCheck={false}/><button type="submit" className="ms-button" disabled={domainChecking}>{domainChecking?t.domainBtnChecking:t.domainBtn}</button></form>{domainError&&<p role="alert" style={{color:"#a02323"}}>{domainError}</p>}{domainResult&&<p role="status"><strong>{domainResult.domain}</strong> {domainResult.available?t.domainAvailable:t.domainTaken}</p>}</div></section>
  <section className="ms-section ms-price-band"><div className="ms-shell"><h2>{t.ctaTitle}</h2><p className="ms-intro">{t.ctaText}</p><div className="ms-actions"><Link href="/#planning" className="ms-button">{t.ctaBtn}</Link></div></div></section>
  <footer className="ms-footer"><div className="ms-shell"><Link href="/" className="ms-brand"><b>MS</b> webdesign.</Link><span>{c.foot}</span><Link href="/login">{t.navClientArea}</Link><span>© {new Date().getFullYear()} MS Webdesign</span></div></footer></main>
}
