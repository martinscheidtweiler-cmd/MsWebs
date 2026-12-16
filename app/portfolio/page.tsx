"use client";
import {useState} from "react";
import Link from "next/link";
import "../ms-home.css";
type Lang="nl"|"en"|"fr";
interface Project {
  id: string;
  title: string;
  client?: string;
  sector: string;
  type: string;
  addons: string[];
  pakket: string;
  languages: string[];
  accent: string;
  url: string;
  external: boolean;
  featured?: boolean;
  year: number;
  desc: string;
  tags?: string[];
  image?: string;
}

/* ─────────────────────────────────────────────
   PROJECT DATA
   Voeg hier nieuwe projecten toe.
   Filters worden automatisch afgeleid.
───────────────────────────────────────────── */

const PROJECTS: Project[] = [
  {
    id: "haarhuys",
    title: "'t Haarhuys",
    client: "Nathalie V.",
    sector: "Kapsalon",
    type: "Multi-pagina",
    addons: ["Webshop Module", "Afspraakmodule"],
    pakket: "Website Essential",
    languages: ["NL"],
    accent: "#c97d4e",
    url: "/templates/haarhuys",
    external: false,
    featured: true,
    year: 2025,
    desc: "Curly hair specialist in Nijlen. Donker luxury design met webshop en workshopmodule.",
    tags: ["Dark", "Webshop", "Workshops"],
    image: "/portfolio/haarhuyspic.png",
  },
  {
    id: "bomaco",
    title: "Bomaco Winter Jumping",
    client: "Bomaco vzw",
    sector: "Events",
    type: "Multi-pagina",
    addons: ["Extra taal", "Afspraakmodule"],
    pakket: "Website Essential",
    languages: ["NL", "FR", "EN"],
    accent: "#3b82f6",
    url: "https://bomaco-website.vercel.app/",
    external: true,
    featured: true,
    year: 2025,
    desc: "Jaarlijks springconcours. Meertalige site met agenda, inschrijvingen en ticketverkoop.",
    tags: ["Paarden", "Events", "Meertalig", "Live"],
    image: "/portfolio/bomacopic.png",
  },
  {
    id: "hippique",
    title: "Hippique.immo",
    client: "Demo",
    sector: "Vastgoed",
    type: "Multi-pagina",
    addons: ["Blog Module"],
    pakket: "Website Essential",
    languages: ["NL"],
    accent: "#ed6e21",
    url: "/templates/alba-immo",
    external: false,
    featured: false,
    year: 2025,
    desc: "Cinematic luxury vastgoedsite voor hippisch & landelijk. Property cards, gallerij en blog.",
    tags: ["Vastgoed", "Luxury", "Cinematic"],
    image: "/portfolio/hippiquepic.png",
  },
  {
    id: "vls",
    title: "VLS Verwarming",
    client: "VLS bvba",
    sector: "Verwarming & Sanitair",
    type: "Multi-pagina",
    addons: ["Google Boost"],
    pakket: "Website Essential",
    languages: ["NL"],
    accent: "#2563eb",
    url: "/templates/vls-verwarming",
    external: false,
    featured: false,
    year: 2025,
    desc: "Premium template met scroll-driven animatie, depannage-CTA en klantreviews.",
    tags: ["Dark", "Animatie", "Lokaal"],
    image: "/portfolio/vlspic.png",
  },
  {
    id: "kapper-nijlen",
    title: "Kapsalon Nijlen",
    client: "IMAD & Mahmoud",
    sector: "Barbershop",
    type: "One-pager",
    addons: ["Afspraakmodule", "Google Boost"],
    pakket: "Website Essential",
    languages: ["NL"],
    image: "/portfolio/kapsalonnijlenpic.png",
    accent: "#e53e3e",
    url: "/templates/kapper-nijlen",
    external: false,
    featured: false,
    year: 2025,
    desc: "Energieke barbershop website met online reservaties en teamoverzicht.",
    tags: ["Rood", "Modern", "Reservaties"],
  },
  {
    id: "edison",
    title: "Edison Electricity",
    client: "Edison bvba",
    sector: "Elektricien",
    type: "Multi-pagina",
    addons: ["Google Boost"],
    pakket: "Website Essential",
    languages: ["NL"],
    accent: "#18b4c8",
    url: "/templates/edison-electricity",
    external: false,
    featured: false,
    year: 2024,
    desc: "32+ jaar ervaring. Teal design met 24/7 noodservice-CTA en projectengalerij.",
    tags: ["Teal", "Noodservice", "Projecten"],
  },
];


const copy={
nl:{nav:["Websites","Apps","Portfolio","Abonnementen","Gratis demo"],login:"Klantengedeelte",book:"Plan een gesprek",title:"Goed design.\nEchte projecten.",intro:"Een selectie websites en digitale concepten. Ontdek hoe we ideeën omzetten in digitale producten.",filters:["Paardenwereld","Alle projecten"],search:"Zoek een project",empty:"Geen projecten gevonden.",view:"Bekijk project",concept:"Concept",project:"Project",footer:"Digital design & technology voor de paardenwereld."},
en:{nav:["Websites","Apps","Work","Subscriptions","Free demo"],login:"Client area",book:"Book a call",title:"Great design.\nReal projects.",intro:"A selection of websites and digital concepts. Explore how we turn ideas into digital products.",filters:["Horse industry","All projects"],search:"Search projects",empty:"No projects found.",view:"View project",concept:"Concept",project:"Project",footer:"Digital design & technology for the horse industry."},
fr:{nav:["Sites web","Applications","Portfolio","Abonnements","Démo gratuite"],login:"Espace client",book:"Prendre rendez-vous",title:"Un design soigné.\nDe vrais projets.",intro:"Une sélection de sites et de concepts digitaux.",filters:["Monde équestre","Tous les projets"],search:"Rechercher",empty:"Aucun projet trouvé.",view:"Voir le projet",concept:"Concept",project:"Projet",footer:"Design digital et technologie pour le monde équestre."}
};
export default function PortfolioPage(){
 const [lang,setLang]=useState<Lang>("nl");
 const [all,setAll]=useState(false);
 const [search,setSearch]=useState("");
 const t=copy[lang];
 const projects=PROJECTS.filter(p=>(all||["bomaco","hippique"].includes(p.id))&&[p.title,p.sector,p.desc,...(p.tags||[])].join(" ").toLowerCase().includes(search.toLowerCase().trim()));
 return <main className="ms-next" lang={lang}>
 <header className="ms-nav"><div className="ms-shell ms-nav-inner"><Link href="/" className="ms-brand"><b>MS</b> webdesign.</Link><nav className="ms-nav-links" aria-label="Main navigation">{t.nav.map((label,i)=><Link key={label} href={["/#websites","/#apps","/portfolio","/pakket","/#demo"][i]} aria-current={i===2?"page":undefined}>{label}</Link>)}</nav><div className="ms-nav-right"><Link href="/login">{t.login}</Link><select value={lang} onChange={e=>setLang(e.target.value as Lang)} aria-label="Language"><option value="nl">NL</option><option value="en">EN</option><option value="fr">FR</option></select><Link className="ms-button small" href="/#planning">{t.book}</Link></div></div></header>
 <section className="ms-subhead"><div className="ms-shell ms-enter"><div className="ms-kicker">MS WEBDESIGN / SELECTED WORK</div><h1 style={{whiteSpace:"pre-line"}}>{t.title}</h1><p className="ms-intro">{t.intro}</p></div></section>
 <section className="ms-section ms-shell"><div className="ms-filter"><button aria-pressed={!all} onClick={()=>setAll(false)}>{t.filters[0]}</button><button aria-pressed={all} onClick={()=>setAll(true)}>{t.filters[1]}</button><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search} aria-label={t.search}/></div>
 <div className="ms-work-grid">{projects.map(p=><a key={p.id} href={p.url} className="ms-work-item" target={p.external?"_blank":undefined} rel={p.external?"noopener noreferrer":undefined}><div className="ms-work-image">{p.image?<img src={p.image} alt={p.title} loading="lazy"/>:<div className="ms-work-placeholder">{p.title}</div>}</div><div className="ms-work-info"><small>{p.client==="Demo"?t.concept:t.project} · {p.sector}</small><h3>{p.title}</h3>{lang==="nl"&&<p>{p.desc}</p>}<span>{t.view} ↗</span></div></a>)}</div>{!projects.length&&<p className="ms-intro">{t.empty}</p>}
 </section><section className="ms-price-band"><div className="ms-shell"><div className="ms-kicker">MS WEBDESIGN</div><h2>{lang==="nl"?"Jouw project als volgende?":lang==="en"?"Your project, next?":"Votre projet, ensuite ?"}</h2><div className="ms-actions"><Link href="/#planning" className="ms-button">{t.book}</Link><Link href="/pakket" className="ms-button secondary">{t.nav[3]}</Link></div></div></section>
 <footer className="ms-footer"><div className="ms-shell"><Link href="/" className="ms-brand"><b>MS</b> webdesign.</Link><span>{t.footer}</span><Link href="/login">{t.login}</Link><span>© {new Date().getFullYear()} MS Webdesign</span></div></footer></main>
}
