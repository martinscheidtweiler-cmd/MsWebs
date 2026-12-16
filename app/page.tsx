"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import "./globals.css";
import "./ms-home.css";


type Lang = "nl" | "fr" | "en";

const times = [
  "07:00", "07:30", "08:00", "08:30",
  "09:00", "09:30", "18:00", "18:30",
];

const translations = {
  nl: {
    heroLine1: "Een website die",
    heroAccentWord: "nieuwe klanten oplevert.",
    heroText: "Professioneel, snel en goed vindbaar in Google. Wij bouwen een website die écht werkt voor jouw zaak — online binnen 2 werkdagen, vanaf €29,99/maand.",
    portfolioBtn: "Bekijk portfolio",
    planningBtn: "Afspraak inplannen",
    heroStat1Num: "2 dgn",
    heroStat1Label: "Eerste versie",
    heroStat2Num: "€29",
    heroStat2Label: "Vanaf per maand",
    heroStat3Num: "156",
    heroStat3Label: "Projecten opgeleverd",
    heroStat4Num: "100%",
    heroStat4Label: "Op maat gebouwd",
    marqueeItems: "Kapsalon · Elektricien · Verwarming · Vastgoed · Events · Barbershop · Wellness · Bouwbedrijf · Paardensport · Webshop · Zelfstandige · Tandarts",
    process1Title: "Kennismaking",
    process1Text: "We starten met een call van 30 minuten waarin we bespreken wat je bedrijf doet en welke stijl je mooi vindt.",
    process2Title: "Eerste versie",
    process2Text: "Binnen ongeveer 2 dagen ontvang je de eerste versie van je website.",
    process3Title: "Afwerking",
    process3Text: "Daarna werken we alles verder af tot je volledig tevreden bent.",
    plannerLabel: "Afspraak inplannen",
    plannerTitle: "Kies direct een moment.",
    plannerText: "De eerstvolgende vrije afspraak wordt automatisch geselecteerd.",
    chooseDate: "Kies datum",
    chooseTime: "Kies uur",
    selectedMoment: "Gekozen moment",
    occupied: "Bezet",
    continue: "Verder",
    at: "om",
    modalTitle: "Afspraak aanvragen",
    modalText: "Vul kort je gegevens in. De rest bespreken we tijdens de call.",
    choosePackage: "Kies je pakket",
    noPackage: "Ik weet het nog niet",
    name: "Naam *",
    email: "E-mail *",
    phone: "Telefoon",
    company: "Bedrijf",
    description: "Omschrijf kort wat je zoekt...",
    primaryColor: "Hoofdkleur",
    secondaryColor: "Tweede kleur",
    accentColor: "Accentkleur",
    inspiration: "Inspiratie websites",
    addLink: "+ Link toevoegen",
    websiteLinkLabel: "Website link",
    discussCall: "Ik bespreek dit liever gewoon tijdens de call",
    submit: "Afspraak aanvragen",
    sending: "Aanvragen...",
    requiredError: "Vul minstens je naam en e-mail in.",
    bookedError: "Dit tijdslot is al bezet.",
    generalError: "Er ging iets mis. Mogelijk is dit slot net geboekt.",
    perMonth: "/maand",
    clientAreaLink: "Klantengedeelte",
    portfolio: "Portfolio",
    packageLabel: "Pakketten",
    pakketLink: "Pakket & add-ons",
    storyEye: "Reviews",
    storyHeadingL1: "Wat klanten",
    storyHeadingL2: "over ons zeggen",
    portfolioHeadingL1: "Geselecteerde",
    portfolioHeadingL2: "projecten",
    portfolioViewAll: "Volledig portfolio bekijken →",
    pricingHeadingL1: "Eén pakket.",
    pricingHeadingL2: "Alles wat je nodig hebt.",
    pricingSub: "Geen verborgen kosten, geen ingewikkelde keuzes. Eén heldere prijs voor een website die voor jou werkt — vul aan met de add-ons die jouw zaak nodig heeft.",
    packageName: "Website Essential",
    packagePrice: "€29,99",
    packageNote: "Geen setup kosten · Premium service voor iedereen",
    packageDesc: "Eén vast bedrag per maand. Jouw website altijd online, veilig en up-to-date — zonder dat je er zelf naar moet omkijken.",
    packageFeatures: [
      "Volledig op maat ontwerp",
      "Mobielvriendelijk & snel geladen",
      "Hosting, SSL & domein inbegrepen",
      "30 min/mnd aanpassingen",
      "Basis SEO-optimalisatie",
      "Online binnen 2 werkdagen",
      "Premium onderhoud & voorrang bij support",
    ],
    addonsEye: "Add-ons",
    addonsSub: "Combineer de opties die jij nodig hebt. Geen verborgen kosten.",
    addonPerMonth: "/mnd",
    viewAllAddons: "Bekijk alle add-ons →",
    howEye: "Hoe werkt het",
    howHeadingL1: "Van call tot",
    howHeadingL2: "live website.",
    howSub: "Een transparant proces zonder verrassingen. Jij vertelt wat je wil — wij bouwen het.",
    bookingFeature1: "Gratis kennismakingsgesprek",
    bookingFeature2: "30 minuten via Google Meet",
    bookingFeature3: "Geen verplichtingen",
    successTitle: "Afspraak aangevraagd! ✨",
    successConfirm: "Een bevestiging wordt verstuurd naar",
    newBooking: "+ Nieuwe afspraak maken",
    footerTagline: "Professionele websites die nieuwe klanten opleveren voor zelfstandigen en KMO's.",
    footerAppointment: "Afspraak",
  },
  fr: {
    heroLine1: "Un site qui",
    heroAccentWord: "attire de nouveaux clients.",
    heroText: "Professionnel, rapide et bien visible sur Google. Nous créons un site qui fonctionne vraiment pour votre activité — en ligne en 2 jours ouvrables, à partir de 29,99€/mois.",
    portfolioBtn: "Voir le portfolio",
    planningBtn: "Prendre rendez-vous",
    heroStat1Num: "2 j",
    heroStat1Label: "Première version",
    heroStat2Num: "29€",
    heroStat2Label: "À partir de par mois",
    heroStat3Num: "156",
    heroStat3Label: "Projets livrés",
    heroStat4Num: "100%",
    heroStat4Label: "Sur mesure",
    marqueeItems: "Salon de coiffure · Électricien · Chauffage · Immobilier · Événements · Barbershop · Bien-être · Construction · Sport équestre · Boutique en ligne · Indépendant · Dentiste",
    process1Title: "Premier appel",
    process1Text: "Nous commençons par un appel de 30 minutes pour comprendre votre activité et le style souhaité.",
    process2Title: "Première version",
    process2Text: "Environ 2 jours plus tard, vous recevez la première version de votre site.",
    process3Title: "Finalisation",
    process3Text: "Nous ajustons ensuite le site jusqu'à ce que vous soyez entièrement satisfait.",
    plannerLabel: "Prendre rendez-vous",
    plannerTitle: "Choisissez directement un moment.",
    plannerText: "Le premier créneau disponible est automatiquement sélectionné.",
    chooseDate: "Choisir une date",
    chooseTime: "Choisir une heure",
    selectedMoment: "Moment choisi",
    occupied: "Occupé",
    continue: "Continuer",
    at: "à",
    modalTitle: "Demande de rendez-vous",
    modalText: "Remplissez brièvement vos coordonnées. Le reste sera discuté pendant l'appel.",
    choosePackage: "Choisissez votre formule",
    noPackage: "Je ne sais pas encore",
    name: "Nom *",
    email: "E-mail *",
    phone: "Téléphone",
    company: "Entreprise",
    description: "Décrivez brièvement ce que vous cherchez...",
    primaryColor: "Couleur principale",
    secondaryColor: "Deuxième couleur",
    accentColor: "Couleur accent",
    inspiration: "Sites d'inspiration",
    addLink: "+ Ajouter un lien",
    websiteLinkLabel: "Lien du site",
    discussCall: "Je préfère en discuter pendant l'appel",
    submit: "Demander le rendez-vous",
    sending: "Envoi...",
    requiredError: "Remplissez au moins votre nom et e-mail.",
    bookedError: "Ce créneau est déjà réservé.",
    generalError: "Une erreur est survenue. Ce créneau vient peut-être d'être réservé.",
    perMonth: "/mois",
    clientAreaLink: "Espace client",
    portfolio: "Portfolio",
    pakketLink: "Formule & add-ons",
    packageLabel: "Formules",
    storyEye: "Avis",
    storyHeadingL1: "Ce que disent",
    storyHeadingL2: "nos clients",
    portfolioHeadingL1: "Projets",
    portfolioHeadingL2: "sélectionnés",
    portfolioViewAll: "Voir tout le portfolio →",
    pricingHeadingL1: "Une formule.",
    pricingHeadingL2: "Tout ce dont vous avez besoin.",
    pricingSub: "Pas de frais cachés, pas de choix compliqués. Un prix clair pour un site qui fonctionne pour vous — complétez avec les add-ons dont votre activité a besoin.",
    packageName: "Website Essential",
    packagePrice: "29,99€",
    packageNote: "Pas de frais de mise en service · Service premium pour tous",
    packageDesc: "Un montant fixe par mois. Votre site toujours en ligne, sécurisé et à jour — sans que vous ayez à vous en soucier.",
    packageFeatures: [
      "Design entièrement sur mesure",
      "Compatible mobile & chargement rapide",
      "Hébergement, SSL & domaine inclus",
      "30 min/mois de modifications",
      "Optimisation SEO de base",
      "En ligne en 2 jours ouvrables",
      "Maintenance premium & support prioritaire",
    ],
    addonsEye: "Add-ons",
    addonsSub: "Combinez les options dont vous avez besoin. Pas de frais cachés.",
    addonPerMonth: "/mois",
    viewAllAddons: "Voir tous les add-ons →",
    howEye: "Comment ça fonctionne",
    howHeadingL1: "De l'appel au",
    howHeadingL2: "site en ligne.",
    howSub: "Un processus transparent, sans surprises. Vous nous dites ce que vous voulez — nous le construisons.",
    bookingFeature1: "Premier appel gratuit",
    bookingFeature2: "30 minutes via Google Meet",
    bookingFeature3: "Sans engagement",
    successTitle: "Rendez-vous demandé ! ✨",
    successConfirm: "Une confirmation sera envoyée à",
    newBooking: "+ Prendre un nouveau rendez-vous",
    footerTagline: "Des sites web professionnels qui génèrent de nouveaux clients pour indépendants et PME.",
    footerAppointment: "Rendez-vous",
  },
  en: {
    heroLine1: "A website that",
    heroAccentWord: "brings in new customers.",
    heroText: "Professional, fast and easy to find on Google. We build a website that actually works for your business — live within 2 business days, starting at €29.99/month.",
    portfolioBtn: "View portfolio",
    planningBtn: "Book a call",
    heroStat1Num: "2 days",
    heroStat1Label: "First version",
    heroStat2Num: "€29",
    heroStat2Label: "Starting per month",
    heroStat3Num: "156",
    heroStat3Label: "Projects delivered",
    heroStat4Num: "100%",
    heroStat4Label: "Custom built",
    marqueeItems: "Hair Salon · Electrician · Heating · Real Estate · Events · Barbershop · Wellness · Construction · Equestrian · Webshop · Freelancer · Dentist",
    process1Title: "Intro call",
    process1Text: "We start with a 30-minute call to understand your business and preferred style.",
    process2Title: "First version",
    process2Text: "Around 2 days later, you receive the first version of your website.",
    process3Title: "Finishing",
    process3Text: "Then we refine everything until you are completely satisfied.",
    plannerLabel: "Book a call",
    plannerTitle: "Choose a moment directly.",
    plannerText: "The first available appointment is automatically selected.",
    chooseDate: "Choose date",
    chooseTime: "Choose time",
    selectedMoment: "Selected moment",
    occupied: "Booked",
    continue: "Continue",
    at: "at",
    modalTitle: "Request appointment",
    modalText: "Fill in your details briefly. We can discuss the rest during the call.",
    choosePackage: "Choose your package",
    noPackage: "I am not sure yet",
    name: "Name *",
    email: "Email *",
    phone: "Phone",
    company: "Company",
    description: "Briefly describe what you are looking for...",
    primaryColor: "Primary color",
    secondaryColor: "Second color",
    accentColor: "Accent color",
    inspiration: "Inspiration websites",
    addLink: "+ Add link",
    websiteLinkLabel: "Website link",
    discussCall: "I prefer to discuss this during the call",
    submit: "Request appointment",
    sending: "Sending...",
    requiredError: "Please fill in at least your name and email.",
    bookedError: "This time slot is already booked.",
    generalError: "Something went wrong. This slot may have just been booked.",
    perMonth: "/month",
    clientAreaLink: "Client area",
    portfolio: "Portfolio",
    pakketLink: "Package & add-ons",
    packageLabel: "Packages",
    storyEye: "Reviews",
    storyHeadingL1: "What clients",
    storyHeadingL2: "say about us",
    portfolioHeadingL1: "Selected",
    portfolioHeadingL2: "projects",
    portfolioViewAll: "View full portfolio →",
    pricingHeadingL1: "One package.",
    pricingHeadingL2: "Everything you need.",
    pricingSub: "No hidden costs, no complicated choices. One clear price for a website that works for you — add the extras your business needs.",
    packageName: "Website Essential",
    packagePrice: "€29.99",
    packageNote: "No setup fees · Premium service for everyone",
    packageDesc: "One fixed amount per month. Your website always online, secure and up to date — without you having to worry about it.",
    packageFeatures: [
      "Fully custom design",
      "Mobile-friendly & fast loading",
      "Hosting, SSL & domain included",
      "30 min/month of edits",
      "Basic SEO optimisation",
      "Live within 2 business days",
      "Premium maintenance & priority support",
    ],
    addonsEye: "Add-ons",
    addonsSub: "Combine the options your business needs. No hidden costs.",
    addonPerMonth: "/mo",
    viewAllAddons: "View all add-ons →",
    howEye: "How it works",
    howHeadingL1: "From call to",
    howHeadingL2: "live website.",
    howSub: "A transparent process with no surprises. You tell us what you want — we build it.",
    bookingFeature1: "Free intro call",
    bookingFeature2: "30 minutes via Google Meet",
    bookingFeature3: "No commitment",
    successTitle: "Appointment requested! ✨",
    successConfirm: "A confirmation will be sent to",
    newBooking: "+ Book a new appointment",
    footerTagline: "Professional websites that bring new customers to freelancers and SMEs.",
    footerAppointment: "Appointment",
  },
};

const copy = {
nl:{nav:["Diensten","Projecten","Gratis demo","Abonnementen"],tag:"Digital studio voor de paardenwereld",h1:"De paardenwereld.",h2:"Digitaal vooruit.",intro:"Websites, webshops, apps en veilingplatformen. Exclusief gebouwd voor bedrijven in de paardensector.",website:"Website laten maken",app:"App laten maken",note:"Geen opstartkosten. Eén vast maandabonnement op maat.",sectors:["Sportstallen","Fokkerij","Hippisch vastgoed","Kleding & lifestyle","Veilingen","Evenementen"],serviceTag:"01 / ONZE EXPERTISE",serviceTitle:"Alles wat jouw bedrijf digitaal nodig heeft.",serviceIntro:"Van een sterke eerste indruk tot software die je hele bedrijf ondersteunt.",services:[["Websites","Een premium website voor jouw stal, ruitersportbedrijf of vastgoedportfolio."],["Apps & software","Personeelsplanning, paardenbeheer en mobiele bedrijfsapps op maat."],["E-commerce","Webshops voor ruitersport, kleding, voeding en andere hippische producten."],["Veilingplatformen","Catalogi, registraties en online biedsystemen op maat."],["Hippisch vastgoed","Vastgoedpresentaties, zoekfilters en aanvragen voor paardenaccommodaties."],["Automatisering","Slimme workflows, koppelingen en AI voor dagelijkse bedrijfsprocessen."]],discover:"Bespreek je project",workTag:"02 / GESELECTEERD WERK",workTitle:"Van idee naar digitaal product.",workIntro:"Bekijk bestaande projecten en concepten uit de paardenwereld.",projectTypes:["Springconcours · Website","Hippisch vastgoed · Concept","Paardenmanagement · App"],view:"Bekijk project",all:"Volledig portfolio",demoTag:"03 / GRATIS TESTAPP",demoTitle:"Ervaar wat we bouwen.",demoText:"Probeer onze interactieve stalapp. Vink taken af, voeg eigen taken toe en ontdek hoe een digitale stalplanning werkt. Gratis en zonder account.",download:"Download gratis testapp",open:"Open online demo",demoNote:"HTML-bestand · Open in je browser · Fictieve gegevens",priceTag:"04 / ABONNEMENTEN",priceTitle:"Geen opstartkosten. Wel vooruitgang.",priceText:"Eén maandbedrag op maat van jouw project. Ontwikkeling, hosting en onderhoud binnen de afgesproken omvang. We bespreken de looptijd en functionaliteiten vooraf.",from:"Websites vanaf",month:"/maand",plans:"Bekijk websitepakket",book:"Plan een gesprek",login:"Klantengedeelte"},
en:{nav:["Services","Work","Free demo","Subscriptions"],tag:"Digital studio for the horse industry",h1:"The horse world.",h2:"Digitally forward.",intro:"Websites, e-commerce, apps and auction platforms. Built exclusively for businesses in the horse industry.",website:"Build my website",app:"Build my app",note:"No setup fees. One tailored monthly subscription.",sectors:["Sport stables","Breeding","Equestrian real estate","Clothing & lifestyle","Auctions","Events"],serviceTag:"01 / OUR EXPERTISE",serviceTitle:"Everything your business needs, digitally.",serviceIntro:"From a strong first impression to software that supports your entire business.",services:[["Websites","A premium website for your stable, equestrian business or property portfolio."],["Apps & software","Staff scheduling, horse management and custom mobile business apps."],["E-commerce","Online stores for riding equipment, clothing, feed and other equestrian products."],["Auction platforms","Custom catalogues, registration and online bidding systems."],["Equestrian real estate","Property showcases, search filters and enquiries for horse facilities."],["Automation","Smart workflows, integrations and AI for everyday operations."]],discover:"Discuss your project",workTag:"02 / SELECTED WORK",workTitle:"From idea to digital product.",workIntro:"Explore existing projects and concepts from the horse industry.",projectTypes:["Show jumping · Website","Equestrian real estate · Concept","Horse management · App"],view:"View project",all:"Full portfolio",demoTag:"03 / FREE TEST APP",demoTitle:"Experience what we build.",demoText:"Try our interactive stable app. Complete tasks, add your own and explore digital stable planning. Free, with no account.",download:"Download free test app",open:"Open online demo",demoNote:"HTML file · Open in your browser · Fictional data",priceTag:"04 / SUBSCRIPTIONS",priceTitle:"No setup fees. Just progress.",priceText:"One monthly price tailored to your project. Development, hosting and maintenance within the agreed scope. We agree the term and features up front.",from:"Websites from",month:"/month",plans:"View website package",book:"Book a call",login:"Client area"},
fr:{nav:["Services","Projets","Démo gratuite","Abonnements"],tag:"Studio digital pour le monde équestre",h1:"Le monde équestre.",h2:"Vers le numérique.",intro:"Sites web, boutiques, applications et plateformes d’enchères. Exclusivement pour les entreprises du secteur équestre.",website:"Créer mon site web",app:"Créer mon application",note:"Sans frais de démarrage. Un abonnement mensuel sur mesure.",sectors:["Écuries de sport","Élevage","Immobilier équestre","Mode & lifestyle","Enchères","Événements"],serviceTag:"01 / NOTRE EXPERTISE",serviceTitle:"Tout ce dont votre entreprise a besoin.",serviceIntro:"D'une première impression forte à un logiciel qui accompagne toute votre entreprise.",services:[["Sites web","Un site premium pour votre écurie, entreprise ou portefeuille immobilier."],["Applications & logiciels","Planning du personnel, gestion des chevaux et applications mobiles sur mesure."],["E-commerce","Boutiques pour équipement, vêtements, alimentation et produits équestres."],["Enchères","Catalogues, inscriptions et systèmes d’enchères en ligne sur mesure."],["Immobilier équestre","Présentations de biens, filtres et demandes de renseignements."],["Automatisation","Flux intelligents, intégrations et IA pour vos opérations."]],discover:"Discuter de votre projet",workTag:"02 / PROJETS CHOISIS",workTitle:"De l’idée au produit digital.",workIntro:"Découvrez des projets et concepts du monde équestre.",projectTypes:["Concours hippique · Site","Immobilier équestre · Concept","Gestion équestre · Application"],view:"Voir le projet",all:"Portfolio complet",demoTag:"03 / APPLICATION GRATUITE",demoTitle:"Découvrez ce que nous créons.",demoText:"Essayez notre application interactive. Cochez des tâches, ajoutez les vôtres et découvrez le planning digital. Gratuit et sans compte.",download:"Télécharger la démo",open:"Ouvrir la démo",demoNote:"Fichier HTML · Ouvrir dans votre navigateur · Données fictives",priceTag:"04 / ABONNEMENTS",priceTitle:"Sans frais de démarrage. Avancez.",priceText:"Un tarif mensuel adapté à votre projet. Développement, hébergement et maintenance dans le périmètre convenu. Durée et fonctionnalités définies ensemble.",from:"Sites à partir de",month:"/mois",plans:"Voir la formule web",book:"Prendre rendez-vous",login:"Espace client"}
};
function getDays(lang: Lang) {
  const formatter = new Intl.DateTimeFormat(
    lang === "fr" ? "fr-BE" : lang === "en" ? "en-GB" : "nl-BE",
    { weekday: "short", day: "2-digit", month: "2-digit" }
  );
  return Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return { label: formatter.format(date), value: date.toISOString().split("T")[0] };
  });
}

function isSlotTooSoon(date: string, time: string) {
  const slotDate = new Date(`${date}T${time}:00`);
  const minDate = new Date();
  minDate.setHours(minDate.getHours() + 24);
  return slotDate < minDate;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("nl");
  const t = translations[lang];
  const c = copy[lang];
  const days = useMemo(() => getDays(lang), [lang]);

  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState<{ name: string; email: string; date: string; time: string } | null>(null);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", description: "",
    primary_color: "#7c3cff", secondary_color: "#ff48d4", accent_color: "#ffffff",
    inspiration_links: ["", "", ""], discuss_in_call: false,
  });

  // Load booked slots
  useEffect(() => {
    async function loadBookedSlots() {
      setLoadingSlots(true);
      try {
        const res = await fetch("/api/booked-slots");
        if (!res.ok) throw new Error("slots unavailable");
        const json = await res.json();
        if (json.slots) setBookedSlots(json.slots);
      } catch { setError(t.generalError); return; }
      setLoadingSlots(false);
    }
    loadBookedSlots();
  }, []);

  // Auto-select first available slot
  useEffect(() => {
    if (loadingSlots) return;
    for (const day of days) {
      for (const time of times) {
        const slotKey = `${day.value}_${time}`;
        const booked = bookedSlots.includes(slotKey);
        const tooSoon = isSlotTooSoon(day.value, time);
        if (!booked && !tooSoon) {
          setSelectedDay(day.value);
          setSelectedTime(time);
          return;
        }
      }
    }
  }, [loadingSlots, bookedSlots, days]);

  const selectedSlotKey = `${selectedDay}_${selectedTime}`;
  const selectedSlotBooked = bookedSlots.includes(selectedSlotKey);

  const updateLink = (index: number, value: string) => {
    setForm((prev) => {
      const links = [...prev.inspiration_links];
      links[index] = value;
      return { ...prev, inspiration_links: links };
    });
  };

  const addLink = () => {
    setForm((prev) => ({ ...prev, inspiration_links: [...prev.inspiration_links, ""] }));
  };

  const submitAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!form.name || !form.email) { setError(t.requiredError); return; }
    if (!selectedDay || !selectedTime || selectedSlotBooked || isSlotTooSoon(selectedDay, selectedTime)) { setError(t.bookedError); return; }
    setSending(true);
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointment_date: selectedDay, appointment_time: selectedTime,
          package: selectedPackage || null, name: form.name, email: form.email,
          phone: form.phone || null, company: form.company || null,
          description: form.description || null, primary_color: form.primary_color,
          secondary_color: form.secondary_color, accent_color: form.accent_color,
          inspiration_links: form.inspiration_links.filter(Boolean),
          discuss_in_call: form.discuss_in_call,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error === "slot_taken" ? t.bookedError : t.generalError);
        return;
      }
      setBookedSlots((prev) => [...prev, selectedSlotKey]);
      setModalOpen(false);
      setBookingSuccess({ name: form.name, email: form.email, date: selectedDay, time: selectedTime });
    } catch {
      setError(t.generalError);
    } finally {
      setSending(false);
    }
  };

  const choose = (service: string) => {
    setSelectedPackage("");
    setForm(prev => ({ ...prev, description: service }));
  };
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = Array.from(document.querySelectorAll("[data-motion]"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove("ms-wait"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    elements.forEach(el => { if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("ms-wait"); observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const headline = {
    nl: {first:"Gemaakt voor de", second:"paardenwereld.", web:"Jouw bedrijf.\nJouw website.", apps:"Alles onder controle.", details:"Meer dan een website.", work:"Werk dat voor zich spreekt.", demo:"Probeer het zelf.", price:"Geen opstartkosten.", price2:"Alleen een maandabonnement.", footer:"Digital design & technology voor de paardenwereld."},
    en: {first:"Built for the", second:"horse world.", web:"Your business.\nYour website.", apps:"Everything in sync.", details:"More than a website.", work:"Work that speaks for itself.", demo:"Experience it yourself.", price:"No setup fees.", price2:"Just a monthly subscription.", footer:"Digital design & technology for the horse industry."},
    fr: {first:"Conçu pour le",second:"monde équestre.",web:"Votre entreprise.\nVotre site.",apps:"Tout sous contrôle.",details:"Plus qu’un site web.",work:"Des projets qui parlent.",demo:"Essayez par vous-même.",price:"Sans frais de démarrage.",price2:"Un abonnement mensuel.",footer:"Design digital et technologie pour le monde équestre."}
  }[lang];
  const dashboard = (
    <div className="ms-dashboard" aria-hidden="true"><aside className="ms-dash-sidebar"><b>MS / STABLE</b><span>Overview</span><span>Horses</span><span>Training</span><span>Staff</span><span>Health</span></aside><div className="ms-dash-main"><small>DEMO WORKSPACE / TODAY</small><h3>Good morning.</h3><small>DAILY PLAN</small>{[["09:00 · Atlas","Flatwork"],["10:30 · Nova","Jumping"],["11:00 · Rio","Walker"],["16:00 · Stable","Evening feed"]].map(([label,status])=><div key={label} className="ms-dash-row"><span>{label}</span><span>{status}</span></div>)}<div className="ms-dash-meter"/></div></div>
  );
  return (
    <main className="ms-next" lang={lang}>
      <header className="ms-nav"><div className="ms-shell ms-nav-inner">
        <Link href="/" className="ms-brand"><b>MS</b> webdesign.</Link>
        <nav className="ms-nav-links" aria-label="Main navigation"><a href="#websites">{c.services[0][0]}</a><a href="#apps">{c.services[1][0]}</a><Link href="/portfolio">{c.nav[1]}</Link><Link href="/pakket">{c.nav[3]}</Link><a href="#demo">{c.nav[2]}</a></nav>
        <div className="ms-nav-right"><Link href="/login">{c.login}</Link><select value={lang} aria-label="Language" onChange={e=>setLang(e.target.value as Lang)}><option value="nl">NL</option><option value="en">EN</option><option value="fr">FR</option></select><a className="ms-button small" href="#planning">{c.book}</a></div>
      </div></header>
      <section className="ms-hero">
        <div className="ms-hero-copy ms-enter"><h1>{lang==="nl"?"Digitaal.":lang==="en"?"Digital.":"Digital."}<span>{lang==="nl"?"Voor paardenbedrijven.":lang==="en"?"For the horse world.":"Pour le monde équestre."}</span></h1><p>{lang==="nl"?"Websites, apps en software op maat.":lang==="en"?"Bespoke websites, apps and software.":"Sites web, applications et logiciels sur mesure."}</p><div className="ms-actions"><a className="ms-button" href="#websites">{c.website}</a><a className="ms-button secondary" href="#apps">{c.app}</a></div><p className="ms-note">{lang==="nl"?"Geen opstartkosten. Eén maandabonnement.":lang==="en"?"No setup fees. One monthly subscription.":"Sans frais de démarrage. Un abonnement mensuel."}</p></div>
        <div className="ms-scene" aria-hidden="true" onPointerMove={e=>{if(e.pointerType!=="mouse")return;const rect=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--rx",((.5-(e.clientY-rect.top)/rect.height)*7)+"deg");e.currentTarget.style.setProperty("--ry",(((e.clientX-rect.left)/rect.width-.5)*9)+"deg")}} onPointerLeave={e=>{e.currentTarget.style.setProperty("--rx","0deg");e.currentTarget.style.setProperty("--ry","0deg")}}>
          <div className="ms-stage"><div className="ms-stage-shadow"/><div className="ms-laptop"><div className="ms-laptop-screen"><img src="/portfolio/hippiquepic.png" alt="" fetchPriority="high"/></div><div className="ms-laptop-base"/></div><div className="ms-phone"><small>MS / STABLE</small><b>Today.</b><div className="ms-phone-progress"/><small>DAILY PLAN</small>{["Atlas · Flatwork","Nova · Jumping","Morning hay","Stable tasks"].map(x=><div className="ms-phone-row" key={x}><i/>{x}</div>)}</div></div>
        </div>
      </section>
      
      <section className="ms-product" id="websites"><div className="ms-product-copy" data-motion><h2 style={{whiteSpace:"pre-line"}}>{headline.web}</h2><p>{lang==="nl"?"Een website die jouw bedrijf verdient.":lang==="en"?"A website worthy of your business.":"Un site à la hauteur de votre entreprise."}</p><div className="ms-actions"><a className="ms-button" href="#planning" onClick={()=>choose(c.website)}>{c.website}</a><Link href="/portfolio" className="ms-text-link">{c.all} →</Link></div></div><div className="ms-product-visual"><div className="ms-browser"><div className="ms-browser-bar"><i/><i/><i/><span>Hippique.immo — concept</span></div><img src="/portfolio/hippiquepic.png" alt="Hippique.immo website concept" loading="lazy"/></div></div></section>
      <section className="ms-product reverse" id="apps"><div className="ms-product-copy" data-motion><h2>{headline.apps}</h2><p>{lang==="nl"?"Jouw paarden, planning en bedrijf. In één app.":lang==="en"?"Your horses, people and business. In one app.":"Vos chevaux, votre équipe et votre entreprise. Une seule application."}</p><div className="ms-actions"><a className="ms-button" href="#planning" onClick={()=>choose(c.app)}>{c.app}</a><a href="#demo" className="ms-text-link">{c.nav[2]} →</a></div></div><div className="ms-product-visual">{dashboard}</div></section>
      <section className="ms-other" id="services"><div className="ms-shell"><h2>{lang==="nl"?"Ook voor.":lang==="en"?"Also built for.":"Également pour."}</h2><div className="ms-other-links">{c.services.slice(2).map(([title])=><a href="#planning" key={title} onClick={()=>choose(title)}>{title}<span>↗</span></a>)}</div></div></section>
      <section className="ms-section ms-work" id="work"><div className="ms-shell"><div className="ms-section-head" data-motion><h2>{lang==="nl"?"Geselecteerd werk.":lang==="en"?"Selected work.":"Projets sélectionnés."}</h2></div><div className="ms-work-grid">
        <a className="ms-work-item" href="https://bomaco-website.vercel.app/" target="_blank" rel="noopener noreferrer"><div className="ms-work-image"><img src="/portfolio/bomacopic.png" alt="Bomaco Winter Jumping" loading="lazy"/></div><div className="ms-work-info"><small>{c.projectTypes[0]}</small><h3>Bomaco Winter Jumping</h3><span>{c.view} ↗</span></div></a>
        <Link className="ms-work-item" href="/templates/alba-immo"><div className="ms-work-image"><img src="/portfolio/hippiquepic.png" alt="Hippique.immo concept" loading="lazy"/></div><div className="ms-work-info"><small>{c.projectTypes[1]}</small><h3>Hippique.immo</h3><span>{c.view} ↗</span></div></Link>
      </div><div className="ms-actions"><Link href="/portfolio" className="ms-button secondary">{c.all}</Link></div></div></section>
      <section className="ms-demo-feature" id="demo"><div data-motion><h2>{headline.demo}</h2><p className="ms-intro">{lang==="nl"?"Een gratis, interactieve stalapp.":lang==="en"?"A free, interactive stable app.":"Une application d’écurie interactive et gratuite."}</p><div className="ms-actions"><a className="ms-button" href="/ms-stable-demo.html" download="MS-Stable-Demo.html">{c.download} ↓</a><a className="ms-button secondary" href="/ms-stable-demo.html" target="_blank" rel="noopener noreferrer">{c.open}</a></div><p className="ms-note">{c.demoNote}</p></div>{dashboard}</section>
      <section className="ms-section ms-price-band" id="packages"><div className="ms-shell" data-motion><h2>{headline.price}<br/><span style={{color:"#777"}}>{headline.price2}</span></h2><p className="ms-intro">{lang==="nl"?"Ontwerp, hosting en onderhoud. Eén maandbedrag.":lang==="en"?"Design, hosting and maintenance. One monthly price.":"Design, hébergement et maintenance. Un tarif mensuel."}</p><div className="ms-price-number"><small>{c.from} </small>{t.packagePrice}<small>{c.month}</small></div><div className="ms-actions"><Link href="/pakket" className="ms-button">{c.plans}</Link><a className="ms-button secondary" href="#planning">{c.book}</a></div></div></section>
      {/* ── BOOKING / PLANNER ── */}
      <section id="planning" className="bookingSection ms-contact">
        <div className="bookingInner">
          <div className="bookingLeft reveal-left">
            <div className="sectionEye">{t.plannerLabel}</div>
            <h2>{t.plannerTitle}</h2>
            <p>{t.plannerText}</p>
            <div className="bookingFeatures">
              <div className="bookingFeature">
                <div className="bookingFeatureDot">✓</div>
                {t.bookingFeature1}
              </div>
              <div className="bookingFeature">
                <div className="bookingFeatureDot">✓</div>
                {t.bookingFeature2}
              </div>
              <div className="bookingFeature">
                <div className="bookingFeatureDot">✓</div>
                {t.bookingFeature3}
              </div>
            </div>
          </div>

          <div className="bookingRight reveal-right">
            {bookingSuccess ? (
              <div className="bookingSuccess">
                <div className="successIcon">
                  <svg viewBox="0 0 52 52" className="successCheckSvg">
                    <circle className="successCircle" cx="26" cy="26" r="25" fill="none" />
                    <path className="successCheck" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
                  </svg>
                </div>
                <h3>{t.successTitle}</h3>
                <div className="successSlot">
                  📅 <strong>{bookingSuccess.date}</strong>
                  <span style={{ opacity: 0.4 }}>·</span>
                  <strong>{bookingSuccess.time}</strong>
                </div>
                <p>
                  {t.successConfirm}<br />
                  <strong>{bookingSuccess.email}</strong>
                </p>
                <button
                  type="button"
                  className="successReset"
                  onClick={() => {
                    setBookingSuccess(null);
                    setSelectedDay("");
                    setSelectedTime("");
                    setSelectedPackage("");
                  }}
                >
                  {t.newBooking}
                </button>
              </div>
            ) : (
              <div className="plannerBox">
                {loadingSlots && error && <p role="alert">{error}</p>}
                <h3>{t.chooseDate}</h3>
                <div className="dayGrid">
                  {days.map((day) => (
                    <button
                      type="button"
                      key={day.value}
                      onClick={() => setSelectedDay(day.value)}
                      className={selectedDay === day.value ? "selected" : ""}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>

                <h3>{t.chooseTime}</h3>
                <div className="timeGrid">
                  {times.map((time) => {
                    const slotKey = `${selectedDay}_${time}`;
                    const booked = bookedSlots.includes(slotKey);
                    const tooSoon = selectedDay && isSlotTooSoon(selectedDay, time);
                    const disabled = booked || tooSoon;
                    return (
                      <button
                        type="button"
                        key={time}
                        disabled={!!disabled}
                        onClick={() => setSelectedTime(time)}
                        className={`${selectedTime === time ? "selected" : ""} ${disabled ? "disabled" : ""}`}
                      >
                        {disabled ? t.occupied : time}
                      </button>
                    );
                  })}
                </div>

                <div className="selectedSlot">
                  <span>{t.selectedMoment}</span>
                  <strong>{selectedDay} {t.at} {selectedTime}</strong>
                </div>

                <button
                  type="button"
                  className="confirmBtn"
                  disabled={loadingSlots || selectedSlotBooked || !selectedDay || !selectedTime || isSlotTooSoon(selectedDay, selectedTime)}
                  onClick={() => setModalOpen(true)}
                >
                  {t.continue}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="ms-footer"><div className="ms-shell"><Link className="ms-brand" href="/"><b>MS</b> webdesign.</Link><span>{headline.footer}</span><span>© {new Date().getFullYear()} MS Webdesign</span><Link href="/login">{c.login}</Link><a href="#planning">{c.book}</a></div></footer>
      {/* ── BOOKING MODAL ── */}
      {modalOpen && (
        <div className="bookingOverlay" onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}>
          <div className="bookingModal">
            <button className="modalClose" type="button" onClick={() => setModalOpen(false)}>×</button>

            <div className="modalHead">
              <span className="sectionEyeModal">{t.modalTitle}</span>
              <h2>{selectedDay} {t.at} {selectedTime}</h2>
              <p>{t.modalText}</p>
            </div>

            <form onSubmit={submitAppointment}>
              <div className="formGrid">
                <input placeholder={t.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input placeholder={t.email} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input placeholder={t.phone} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input placeholder={t.company} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>

              <div className="packageSelectBox">
                <b>{t.choosePackage}</b>
                <div className="modalPackageGrid">
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(t.packageName)}
                    className={`modalPack${selectedPackage === t.packageName ? " selected" : ""}`}
                  >
                    <small>{t.packageNote}</small>
                    <h3>{t.packageName}</h3>
                    <div className="modalPriceWrap">
                      <strong>{t.packagePrice}<em>{t.perMonth}</em></strong>
                    </div>
                    <p>{t.packageDesc}</p>
                    <ul>
                      {t.packageFeatures.slice(0, 3).map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage("")}
                    className={`modalPack unsure${selectedPackage === "" ? " selected" : ""}`}
                  >
                    <small>{t.choosePackage}</small>
                    <h3>{t.noPackage}</h3>
                    <p>—</p>
                  </button>
                </div>
              </div>

              <div className="colorPickerGrid">
                <label>
                  {t.primaryColor}
                  <input type="color" value={form.primary_color} onChange={(e) => setForm({ ...form, primary_color: e.target.value })} />
                  <span>{form.primary_color}</span>
                </label>
                <label>
                  {t.secondaryColor}
                  <input type="color" value={form.secondary_color} onChange={(e) => setForm({ ...form, secondary_color: e.target.value })} />
                  <span>{form.secondary_color}</span>
                </label>
                <label>
                  {t.accentColor}
                  <input type="color" value={form.accent_color} onChange={(e) => setForm({ ...form, accent_color: e.target.value })} />
                  <span>{form.accent_color}</span>
                </label>
              </div>

              <textarea
                placeholder={t.description}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />

              <div className="linksBox">
                <b>{t.inspiration}</b>
                {form.inspiration_links.map((link, index) => (
                  <input
                    key={index}
                    type="url"
                    placeholder={`${t.websiteLinkLabel} ${index + 1}`}
                    value={link}
                    onChange={(e) => updateLink(index, e.target.value)}
                  />
                ))}
                <button type="button" onClick={addLink}>{t.addLink}</button>
              </div>

              <label className="checkLine">
                <input
                  type="checkbox"
                  checked={form.discuss_in_call}
                  onChange={(e) => setForm({ ...form, discuss_in_call: e.target.checked })}
                />
                {t.discussCall}
              </label>

              {error && <p className="formError">{error}</p>}
              {success && <p className="formSuccess">{success}</p>}

              <button className="confirmBtn" disabled={sending}>
                {sending ? t.sending : t.submit}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
