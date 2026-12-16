
export type Widget={id:string;symbol:string;nl:string;en:string;fr:string};
export const WEB_WIDGETS:Widget[]=[
{id:"home",symbol:"layout",nl:"Homepage",en:"Homepage",fr:"Accueil"},
{id:"about",symbol:"text",nl:"Over ons",en:"About us",fr:"À propos"},
{id:"horses",symbol:"grid",nl:"Paardencatalogus",en:"Horse catalogue",fr:"Catalogue de chevaux"},
{id:"sales",symbol:"tag",nl:"Paarden te koop",en:"Horses for sale",fr:"Chevaux à vendre"},
{id:"breeding",symbol:"grid",nl:"Fokkerij & hengsten",en:"Breeding & stallions",fr:"Élevage et étalons"},
{id:"properties",symbol:"layout",nl:"Vastgoedaanbod",en:"Property listings",fr:"Biens immobiliers"},
{id:"shop",symbol:"bag",nl:"Webshop",en:"Online store",fr:"Boutique"},
{id:"auctions",symbol:"chart",nl:"Veilingen",en:"Auctions",fr:"Enchères"},
{id:"gallery",symbol:"image",nl:"Fotogalerij",en:"Photo gallery",fr:"Galerie photos"},
{id:"news",symbol:"text",nl:"Nieuws & resultaten",en:"News & results",fr:"Actualités et résultats"},
{id:"events",symbol:"calendar",nl:"Evenementen",en:"Events",fr:"Événements"},
{id:"booking",symbol:"calendar",nl:"Afspraken & reservaties",en:"Appointments & bookings",fr:"Rendez-vous et réservations"},
{id:"contact",symbol:"mail",nl:"Contactformulier",en:"Contact form",fr:"Formulaire de contact"},
{id:"language",symbol:"globe",nl:"Meerdere talen",en:"Multiple languages",fr:"Plusieurs langues"},
{id:"cms",symbol:"edit",nl:"Zelf inhoud aanpassen",en:"Content management",fr:"Gestion de contenu"},
{id:"newsletter",symbol:"mail",nl:"Nieuwsbrief",en:"Newsletter",fr:"Newsletter"},
{id:"seo",symbol:"search",nl:"Geavanceerde SEO",en:"Advanced SEO",fr:"SEO avancé"}
];
export const APP_WIDGETS:Widget[]=[
{id:"dashboard",symbol:"grid",nl:"Dashboard",en:"Dashboard",fr:"Tableau de bord"},
{id:"horses",symbol:"grid",nl:"Paardenbeheer",en:"Horse management",fr:"Gestion des chevaux"},
{id:"riders",symbol:"calendar",nl:"Ruiterplanning",en:"Rider scheduling",fr:"Planning des cavaliers"},
{id:"staff",symbol:"calendar",nl:"Personeelsplanning",en:"Staff scheduling",fr:"Planning du personnel"},
{id:"tasks",symbol:"check",nl:"Takenbeheer",en:"Task management",fr:"Gestion des tâches"},
{id:"walker",symbol:"calendar",nl:"Molen & paddocks",en:"Walker & paddocks",fr:"Marcheur et paddocks"},
{id:"medical",symbol:"plus",nl:"Medisch dossier",en:"Health records",fr:"Dossier médical"},
{id:"vaccines",symbol:"plus",nl:"Vaccinaties & ontworming",en:"Vaccines & deworming",fr:"Vaccins et vermifuges"},
{id:"farrier",symbol:"calendar",nl:"Hoefsmid",en:"Farrier",fr:"Maréchal-ferrant"},
{id:"feed",symbol:"grid",nl:"Voederplanning",en:"Feeding schedule",fr:"Planning alimentaire"},
{id:"breeding",symbol:"grid",nl:"Fokkerijbeheer",en:"Breeding management",fr:"Gestion de l’élevage"},
{id:"events",symbol:"calendar",nl:"Wedstrijden & evenementen",en:"Shows & events",fr:"Concours et événements"},
{id:"finance",symbol:"chart",nl:"Kosten & financiën",en:"Costs & finances",fr:"Coûts et finances"},
{id:"files",symbol:"file",nl:"Documenten",en:"Documents",fr:"Documents"},
{id:"clients",symbol:"users",nl:"Klantenportaal",en:"Client portal",fr:"Portail client"},
{id:"stock",symbol:"bag",nl:"Voorraadbeheer",en:"Inventory",fr:"Stocks"},
{id:"notifications",symbol:"bell",nl:"Meldingen",en:"Notifications",fr:"Notifications"},
{id:"ai",symbol:"spark",nl:"AI-assistent",en:"AI assistant",fr:"Assistant IA"},
{id:"roles",symbol:"users",nl:"Gebruikers & rechten",en:"Users & permissions",fr:"Utilisateurs et droits"},
{id:"reports",symbol:"chart",nl:"Rapporten",en:"Reports",fr:"Rapports"}
];
export function widgetsFor(kind:"website"|"app"){return kind==="website"?WEB_WIDGETS:APP_WIDGETS;}
