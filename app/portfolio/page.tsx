"use client";
import {useState} from "react";
import Link from "next/link";
import {StudioFrame,StudioBack} from "../components/studio";
import {useStudioLanguage,localLink} from "../lib/studio-language";
import "./portfolio-studio.css";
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
 const [lang,setLang]=useStudioLanguage();const [all,setAll]=useState(false);const t=copy[lang];const projects=PROJECTS.filter(p=>all||["bomaco","hippique"].includes(p.id));
 return <StudioFrame lang={lang} onLanguage={setLang}><div className="studio-content"><StudioBack lang={lang} href="/websites"/><h1>Portfolio.</h1><div className="studio-portfolio-grid">{projects.map(p=><a key={p.id} href={p.url} className="studio-portfolio-item" target={p.external?"_blank":undefined} rel={p.external?"noopener noreferrer":undefined}><div className="studio-portfolio-image">{p.image?<img src={p.image} alt={p.title} loading="lazy"/>:<strong>{p.title}</strong>}</div><div className="studio-portfolio-label"><div><h2>{p.title}</h2><p>{p.client==="Demo"?t.concept:t.project} · {p.sector}</p></div><span>↗</span></div></a>)}</div><div className="studio-portfolio-footer"><button className="studio-secondary" onClick={()=>setAll(v=>!v)}>{all?t.filters[0]:t.filters[1]}</button><Link className="studio-secondary" href={localLink("/websites/configurator",lang)}>{lang==="nl"?"Stel je website samen":lang==="en"?"Build your website":"Composez votre site"} ↗</Link></div></div></StudioFrame>;
}
