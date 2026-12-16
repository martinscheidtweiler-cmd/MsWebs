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
];

const copy={
nl:{nav:["Websites","Apps","Portfolio","Abonnementen","Gratis demo"],login:"Klantengedeelte",book:"Plan een gesprek",title:"Goed design.\nEchte projecten.",intro:"Een selectie websites en digitale concepten. Ontdek hoe we ideeën omzetten in digitale producten.",filters:["Paardenwereld","Alle projecten"],search:"Zoek een project",empty:"Geen projecten gevonden.",view:"Bekijk project",concept:"Concept",project:"Project",footer:"Digital design & technology voor de paardenwereld."},
en:{nav:["Websites","Apps","Work","Subscriptions","Free demo"],login:"Client area",book:"Book a call",title:"Great design.\nReal projects.",intro:"A selection of websites and digital concepts. Explore how we turn ideas into digital products.",filters:["Horse industry","All projects"],search:"Search projects",empty:"No projects found.",view:"View project",concept:"Concept",project:"Project",footer:"Digital design & technology for the horse industry."},
fr:{nav:["Sites web","Applications","Portfolio","Abonnements","Démo gratuite"],login:"Espace client",book:"Prendre rendez-vous",title:"Un design soigné.\nDe vrais projets.",intro:"Une sélection de sites et de concepts digitaux.",filters:["Monde équestre","Tous les projets"],search:"Rechercher",empty:"Aucun projet trouvé.",view:"Voir le projet",concept:"Concept",project:"Projet",footer:"Design digital et technologie pour le monde équestre."}
};

export default function PortfolioPage(){
 const [lang,setLang]=useStudioLanguage();const t=copy[lang];const projects=PROJECTS;
 return <StudioFrame lang={lang} onLanguage={setLang}><div className="studio-content"><StudioBack lang={lang} href="/websites"/><div className="studio-eyebrow"><span className="studio-dot"/>SELECTED WORK / EQUESTRIAN</div><h1>{lang==="nl"?"Geselecteerd werk.":lang==="en"?"Selected work.":"Projets sélectionnés."}</h1><div className="studio-portfolio-grid">{projects.map(p=><a key={p.id} href={p.url} className="studio-portfolio-item" target={p.external?"_blank":undefined} rel={p.external?"noopener noreferrer":undefined}><div className="studio-portfolio-image">{p.image?<img src={p.image} alt={p.title} loading="lazy"/>:<strong>{p.title}</strong>}</div><div className="studio-portfolio-label"><div><h2>{p.title}</h2><p>{p.client==="Demo"?t.concept:t.project} · {p.sector}</p></div><span>↗</span></div></a>)}</div><div className="studio-portfolio-footer"><Link className="studio-secondary" href={localLink("/afspraak?kind=website",lang)}>{lang==="nl"?"Maak een afspraak":lang==="en"?"Book an appointment":"Prendre rendez-vous"} ↗</Link></div></div></StudioFrame>;
}
