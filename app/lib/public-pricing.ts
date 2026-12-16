export type PricingLang = "nl" | "en" | "fr";
export const PLANS=[
{key:"one-page",name:"One-page",price:19.99,from:false,nl:["One-page website","Eén pagina, mobielvriendelijk","Hosting, SSL en onderhoud"],en:["One-page website","Single page, mobile-friendly","Hosting, SSL and maintenance"],fr:["Site monopage","Une page, adaptée au mobile","Hébergement, SSL et maintenance"]},
{key:"professional",name:"Professional",price:39.99,from:false,nl:["Professionele website","Tot 5 pagina’s","Hosting, onderhoud en basis-SEO"],en:["Professional website","Up to 5 pages","Hosting, maintenance and basic SEO"],fr:["Site professionnel","Jusqu’à 5 pages","Hébergement, maintenance et SEO de base"]},
{key:"essential",name:"Website + CMS",price:59.99,from:false,nl:["Uitgebreide website met CMS","Zelf inhoud beheren","Hosting en onderhoud"],en:["Extended website with CMS","Edit your own content","Hosting and maintenance"],fr:["Site étendu avec CMS","Gestion autonome du contenu","Hébergement et maintenance"]},
{key:"commerce",name:"Webshop",price:79.99,from:false,nl:["Webshop","Producten, voorraad en checkout","Beheerdersomgeving"],en:["Online store","Products, stock and checkout","Admin dashboard"],fr:["Boutique en ligne","Produits, stock et paiement","Espace administrateur"]},
{key:"platform",name:"Platform",price:99.99,from:false,nl:["Paarden- of vastgoedplatform","Catalogus, filters en detailpagina’s","Aanvragen beheren"],en:["Horse or real estate platform","Catalogue, filters and detail pages","Manage enquiries"],fr:["Plateforme équestre ou immobilière","Catalogue, filtres et fiches","Gestion des demandes"]},
{key:"custom",name:"Custom App",price:99.99,from:true,nl:["App op maat","Planning, beheer of andere workflows","Functionaliteiten vooraf afgesproken"],en:["Custom app","Scheduling, management or workflows","Features agreed in advance"],fr:["Application sur mesure","Planning, gestion ou processus","Fonctionnalités convenues à l’avance"]},
{key:"auction",name:"Auction",price:149.99,from:true,nl:["Veilingplatform","Catalogus, registratie en biedingen","Omvang vooraf afgesproken"],en:["Auction platform","Catalogue, registration and bidding","Scope agreed in advance"],fr:["Plateforme d’enchères","Catalogue, inscription et enchères","Périmètre convenu à l’avance"]}
] as const;
export type PlanKey=typeof PLANS[number]["key"];
export const MODULES=[
{key:"language",price:4.99,recurring:true,nl:"Extra taal",en:"Extra language",fr:"Langue supplémentaire"},
{key:"page",price:2.99,recurring:true,nl:"Extra pagina",en:"Extra page",fr:"Page supplémentaire"},
{key:"booking",price:9.99,recurring:true,nl:"Afspraakmodule",en:"Booking module",fr:"Module de réservation"},
{key:"horses",price:9.99,recurring:true,nl:"Paardencatalogus",en:"Horse catalogue",fr:"Catalogue de chevaux"},
{key:"newsletter",price:4.99,recurring:true,nl:"Nieuwsbriefmodule",en:"Newsletter module",fr:"Module newsletter"},
{key:"seo",price:9.99,recurring:true,nl:"Geavanceerde SEO",en:"Advanced SEO",fr:"SEO avancé"},
{key:"edits",price:15,recurring:false,nl:"Extra aanpassingen (30 min)",en:"Extra edits (30 min)",fr:"Modifications supplémentaires (30 min)"}
] as const;
export function formatPrice(price:number,lang:PricingLang):string {
return new Intl.NumberFormat(lang==="nl"?"nl-BE":lang==="fr"?"fr-BE":"en-IE",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2}).format(price);
}
