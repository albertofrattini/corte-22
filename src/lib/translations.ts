export type Locale = "it" | "en" | "de";

export const translations: Record<Locale, Record<string, string>> = {
  it: {
    // Navbar
    "nav.about": "Chi Siamo",
    "nav.rooms": "Camere",
    "nav.location": "Posizione",
    "nav.contact": "Contatti",
    "nav.book": "Prenota",

    // Hero
    "hero.subtitle": "Bed & Breakfast",
    "hero.tagline": "Nel cuore di Borgomanero, tra laghi e montagne",
    "hero.cta": "Scopri le camere",
    "hero.location": "Borgomanero, Piemonte",

    // About
    "about.label": "La Nostra Storia",
    "about.title": "Dove tradizione e modernità si incontrano",
    "about.p1":
      "Nel cuore di Borgomanero, a pochi passi dal centro storico e a breve distanza dal Lago d'Orta e dal Lago Maggiore, nasce Corte XXII, un bed & breakfast intimo e raffinato.",
    "about.p2":
      "La struttura si trova all'interno di una tipica corte ristrutturata, dove tradizione e modernità si incontrano in ambienti curati nei dettagli. Le camere, ampie e luminose, offrono comfort moderni e un'atmosfera rilassante.",
    "about.p3":
      "Un luogo dove sentirsi a casa, con la cordialità e l'attenzione che rendono il soggiorno un'esperienza piacevole e indimenticabile.",
    "about.historic": "Edificio Storico",
    "about.modern": "Edificio Moderno",
    "about.rooms": "4 Sistemazioni",

    // Buildings
    "buildings.label": "Le Nostre Strutture",
    "buildings.title": "Due anime, un'unica corte",
    "buildings.historic.title": "L'Edificio Storico",
    "buildings.historic.desc":
      "Al suo interno troverete due camere, Camera Sofia e Camera Carolina, con accesso a una cucina condivisa dotata di frigorifero, macchina del caffè, bollitore e microonde, pensata per una piccola colazione in autonomia.",
    "buildings.modern.title": "L'Edificio Moderno",
    "buildings.modern.desc":
      "Nella parte più recente della corte sono disponibili l'appartamento turistico, un accogliente bilocale, e Camera di Letta, una matrimoniale recentemente ristrutturata.",

    // Rooms
    "rooms.label": "Le Camere",
    "rooms.title": "Scegli il tuo soggiorno ideale",
    "rooms.sofia.name": "Camera Sofia",
    "rooms.sofia.floor": "Secondo piano",
    "rooms.sofia.desc":
      "Una graziosa matrimoniale con bagno privato, ideale per coppie in cerca di intimità e tranquillità.",
    "rooms.sofia.capacity": "2 ospiti",
    "rooms.carolina.name": "Camera Carolina",
    "rooms.carolina.floor": "Terzo piano",
    "rooms.carolina.desc":
      "Spaziosa matrimoniale con bagno privato che, all'occorrenza, può trasformarsi in tripla o quadrupla. Perfetta per famiglie o piccoli gruppi.",
    "rooms.carolina.capacity": "2–4 ospiti",
    "rooms.carolina.note": "Raggiungibile tramite scaletta interna, senza ascensore",
    "rooms.apartment.name": "Appartamento Turistico",
    "rooms.apartment.floor": "Edificio moderno",
    "rooms.apartment.desc":
      "Un accogliente bilocale con letto matrimoniale e la possibilità di aggiungere un letto singolo, pensato per chi desidera maggiore indipendenza.",
    "rooms.apartment.capacity": "2–3 ospiti",
    "rooms.letta.name": "Camera di Letta",
    "rooms.letta.floor": "Edificio moderno",
    "rooms.letta.desc":
      "Camera matrimoniale con bagno privato, recentemente ristrutturata. Su richiesta, può essere aggiunto un lettino singolo.",
    "rooms.letta.capacity": "2–3 ospiti",
    "rooms.privateBath": "Bagno privato",
    "rooms.sharedKitchen": "Cucina condivisa",
    "rooms.independent": "Indipendente",
    "rooms.inquire": "Richiedi info",

    // Welcome
    "welcome.label": "Dettagli che fanno la differenza",
    "welcome.title": "Un caloroso benvenuto",
    "welcome.desc":
      "In tutte le sistemazioni troverete un caloroso benvenuto con macchina del caffè e cialde, biscottini, acqua e bustine di tè, per rendere il vostro soggiorno ancora più piacevole.",
    "welcome.coffee": "Caffè e cialde",
    "welcome.water": "Acqua di benvenuto",
    "welcome.tea": "Bustine di tè",
    "welcome.biscuits": "Biscottini artigianali",

    // Location
    "location.label": "Posizione",
    "location.title": "Il punto di partenza perfetto",
    "location.desc":
      "Grazie alla posizione strategica, Corte XXII è il punto di partenza perfetto per scoprire le bellezze del Piemonte: dalle colline novaresi con i loro vini, alle mete culturali e naturali dei laghi circostanti.",
    "location.orta": "Lago d'Orta",
    "location.ortaDesc": "A pochi minuti di auto, uno dei laghi più romantici d'Italia",
    "location.maggiore": "Lago Maggiore",
    "location.maggioreDesc": "Le Isole Borromee e le sponde del lago più grande del Piemonte",
    "location.mountains": "Montagne e Natura",
    "location.mountainsDesc": "Escursioni e panorami mozzafiato sulle Alpi piemontesi",
    "location.wine": "Colline e Vini",
    "location.wineDesc": "Le colline novaresi con i loro vini pregiati e tradizioni enogastronomiche",
    "location.center": "Centro Storico",
    "location.centerDesc": "A pochi passi dal cuore di Borgomanero",

    // Contact
    "contact.label": "Contatti",
    "contact.title": "Prenota il tuo soggiorno",
    "contact.desc":
      "Contattaci per prenotare o per ricevere maggiori informazioni sulle nostre camere e la disponibilità.",
    "contact.email": "Scrivici",
    "contact.phone": "Chiamaci",
    "contact.booking": "Prenota su Booking.com",
    "contact.address": "Indirizzo",

    // Footer
    "footer.tagline": "Nel cuore di Borgomanero, tra laghi e montagne",
    "footer.rights": "Tutti i diritti riservati",
    "footer.privacy": "Privacy Policy",
  },
  en: {
    "nav.about": "About",
    "nav.rooms": "Rooms",
    "nav.location": "Location",
    "nav.contact": "Contact",
    "nav.book": "Book Now",

    "hero.subtitle": "Bed & Breakfast",
    "hero.tagline": "In the heart of Borgomanero, between lakes and mountains",
    "hero.cta": "Discover our rooms",
    "hero.location": "Borgomanero, Piedmont",

    "about.label": "Our Story",
    "about.title": "Where tradition meets modernity",
    "about.p1":
      "In the heart of Borgomanero, just steps from the historic center and a short distance from Lake Orta and Lake Maggiore, Corte XXII is an intimate and refined bed & breakfast.",
    "about.p2":
      "The property is set within a beautifully restored traditional Italian courtyard, where tradition and modernity meet in spaces crafted with attention to detail. The rooms, spacious and bright, offer modern comforts and a relaxing atmosphere.",
    "about.p3":
      "A place to feel at home, with the warmth and care that make every stay a pleasant and unforgettable experience.",
    "about.historic": "Historic Building",
    "about.modern": "Modern Building",
    "about.rooms": "4 Accommodations",

    "buildings.label": "Our Buildings",
    "buildings.title": "Two souls, one courtyard",
    "buildings.historic.title": "The Historic Building",
    "buildings.historic.desc":
      "Inside you will find two rooms, Camera Sofia and Camera Carolina, with access to a shared kitchen equipped with refrigerator, coffee machine, kettle, and microwave, designed for a light self-service breakfast.",
    "buildings.modern.title": "The Modern Building",
    "buildings.modern.desc":
      "In the newer part of the courtyard, you'll find the tourist apartment, a cozy one-bedroom unit, and Camera di Letta, a recently renovated double room.",

    "rooms.label": "Rooms",
    "rooms.title": "Choose your ideal stay",
    "rooms.sofia.name": "Camera Sofia",
    "rooms.sofia.floor": "Second floor",
    "rooms.sofia.desc":
      "A charming double room with private bathroom, ideal for couples seeking intimacy and tranquility.",
    "rooms.sofia.capacity": "2 guests",
    "rooms.carolina.name": "Camera Carolina",
    "rooms.carolina.floor": "Third floor",
    "rooms.carolina.desc":
      "Spacious double room with private bathroom that can be transformed into a triple or quadruple. Perfect for families or small groups.",
    "rooms.carolina.capacity": "2–4 guests",
    "rooms.carolina.note": "Accessible via internal staircase, no elevator",
    "rooms.apartment.name": "Tourist Apartment",
    "rooms.apartment.floor": "Modern building",
    "rooms.apartment.desc":
      "A cozy one-bedroom apartment with double bed and the option to add a single bed, designed for those seeking greater independence.",
    "rooms.apartment.capacity": "2–3 guests",
    "rooms.letta.name": "Camera di Letta",
    "rooms.letta.floor": "Modern building",
    "rooms.letta.desc":
      "Double room with private bathroom, recently renovated. A single bed can be added upon request.",
    "rooms.letta.capacity": "2–3 guests",
    "rooms.privateBath": "Private bathroom",
    "rooms.sharedKitchen": "Shared kitchen",
    "rooms.independent": "Independent",
    "rooms.inquire": "Inquire",

    "welcome.label": "Details that make the difference",
    "welcome.title": "A warm welcome",
    "welcome.desc":
      "In all accommodations you will find a warm welcome with a coffee machine and pods, biscuits, water, and tea bags, to make your stay even more enjoyable.",
    "welcome.coffee": "Coffee & pods",
    "welcome.water": "Welcome water",
    "welcome.tea": "Tea bags",
    "welcome.biscuits": "Artisan biscuits",

    "location.label": "Location",
    "location.title": "The perfect starting point",
    "location.desc":
      "Thanks to its strategic position, Corte XXII is the perfect starting point for discovering the beauty of Piedmont: from the Novara hills with their wines, to the cultural and natural destinations of the surrounding lakes.",
    "location.orta": "Lake Orta",
    "location.ortaDesc": "Just minutes away, one of Italy's most romantic lakes",
    "location.maggiore": "Lake Maggiore",
    "location.maggioreDesc": "The Borromean Islands and the shores of Piedmont's largest lake",
    "location.mountains": "Mountains & Nature",
    "location.mountainsDesc": "Hiking and breathtaking views of the Piedmont Alps",
    "location.wine": "Hills & Wines",
    "location.wineDesc": "The Novara hills with their fine wines and food traditions",
    "location.center": "Historic Center",
    "location.centerDesc": "Just steps from the heart of Borgomanero",

    "contact.label": "Contact",
    "contact.title": "Book your stay",
    "contact.desc":
      "Contact us to book or to receive more information about our rooms and availability.",
    "contact.email": "Write to us",
    "contact.phone": "Call us",
    "contact.booking": "Book on Booking.com",
    "contact.address": "Address",

    "footer.tagline": "In the heart of Borgomanero, between lakes and mountains",
    "footer.rights": "All rights reserved",
    "footer.privacy": "Privacy Policy",
  },
  de: {
    "nav.about": "Über uns",
    "nav.rooms": "Zimmer",
    "nav.location": "Lage",
    "nav.contact": "Kontakt",
    "nav.book": "Buchen",

    "hero.subtitle": "Bed & Breakfast",
    "hero.tagline": "Im Herzen von Borgomanero, zwischen Seen und Bergen",
    "hero.cta": "Zimmer entdecken",
    "hero.location": "Borgomanero, Piemont",

    "about.label": "Unsere Geschichte",
    "about.title": "Wo Tradition auf Moderne trifft",
    "about.p1":
      "Im Herzen von Borgomanero, nur wenige Schritte vom historischen Zentrum und unweit des Ortasees und des Lago Maggiore, befindet sich Corte XXII, ein intimes und raffiniertes Bed & Breakfast.",
    "about.p2":
      "Das Anwesen befindet sich in einem wunderschön restaurierten traditionellen italienischen Innenhof, wo Tradition und Moderne in liebevoll gestalteten Räumen aufeinandertreffen. Die geräumigen und hellen Zimmer bieten modernen Komfort und eine entspannte Atmosphäre.",
    "about.p3":
      "Ein Ort, an dem man sich wie zu Hause fühlt, mit der Herzlichkeit und Aufmerksamkeit, die jeden Aufenthalt zu einem angenehmen und unvergesslichen Erlebnis machen.",
    "about.historic": "Historisches Gebäude",
    "about.modern": "Modernes Gebäude",
    "about.rooms": "4 Unterkünfte",

    "buildings.label": "Unsere Gebäude",
    "buildings.title": "Zwei Seelen, ein Innenhof",
    "buildings.historic.title": "Das historische Gebäude",
    "buildings.historic.desc":
      "Im Inneren finden Sie zwei Zimmer, Camera Sofia und Camera Carolina, mit Zugang zu einer Gemeinschaftsküche mit Kühlschrank, Kaffeemaschine, Wasserkocher und Mikrowelle für ein leichtes Selbstversorger-Frühstück.",
    "buildings.modern.title": "Das moderne Gebäude",
    "buildings.modern.desc":
      "Im neueren Teil des Innenhofs finden Sie das Ferienapartment, eine gemütliche Einzimmerwohnung, und Camera di Letta, ein kürzlich renoviertes Doppelzimmer.",

    "rooms.label": "Zimmer",
    "rooms.title": "Wählen Sie Ihren idealen Aufenthalt",
    "rooms.sofia.name": "Camera Sofia",
    "rooms.sofia.floor": "Zweiter Stock",
    "rooms.sofia.desc":
      "Ein charmantes Doppelzimmer mit eigenem Bad, ideal für Paare, die Intimität und Ruhe suchen.",
    "rooms.sofia.capacity": "2 Gäste",
    "rooms.carolina.name": "Camera Carolina",
    "rooms.carolina.floor": "Dritter Stock",
    "rooms.carolina.desc":
      "Geräumiges Doppelzimmer mit eigenem Bad, das bei Bedarf in ein Dreibett- oder Vierbettzimmer umgewandelt werden kann. Perfekt für Familien oder kleine Gruppen.",
    "rooms.carolina.capacity": "2–4 Gäste",
    "rooms.carolina.note": "Erreichbar über interne Treppe, kein Aufzug",
    "rooms.apartment.name": "Ferienapartment",
    "rooms.apartment.floor": "Modernes Gebäude",
    "rooms.apartment.desc":
      "Ein gemütliches Apartment mit Doppelbett und der Möglichkeit, ein Einzelbett hinzuzufügen, für diejenigen, die mehr Unabhängigkeit wünschen.",
    "rooms.apartment.capacity": "2–3 Gäste",
    "rooms.letta.name": "Camera di Letta",
    "rooms.letta.floor": "Modernes Gebäude",
    "rooms.letta.desc":
      "Doppelzimmer mit eigenem Bad, kürzlich renoviert. Ein Einzelbett kann auf Anfrage hinzugefügt werden.",
    "rooms.letta.capacity": "2–3 Gäste",
    "rooms.privateBath": "Eigenes Bad",
    "rooms.sharedKitchen": "Gemeinschaftsküche",
    "rooms.independent": "Unabhängig",
    "rooms.inquire": "Anfragen",

    "welcome.label": "Details, die den Unterschied machen",
    "welcome.title": "Ein herzliches Willkommen",
    "welcome.desc":
      "In allen Unterkünften finden Sie einen herzlichen Empfang mit Kaffeemaschine und Kapseln, Keksen, Wasser und Teebeuteln, um Ihren Aufenthalt noch angenehmer zu gestalten.",
    "welcome.coffee": "Kaffee & Kapseln",
    "welcome.water": "Willkommenswasser",
    "welcome.tea": "Teebeutel",
    "welcome.biscuits": "Handgemachte Kekse",

    "location.label": "Lage",
    "location.title": "Der perfekte Ausgangspunkt",
    "location.desc":
      "Dank seiner strategischen Lage ist Corte XXII der perfekte Ausgangspunkt, um die Schönheiten des Piemont zu entdecken: von den Hügeln von Novara mit ihren Weinen bis zu den kulturellen und natürlichen Zielen der umliegenden Seen.",
    "location.orta": "Ortasee",
    "location.ortaDesc": "Nur wenige Minuten entfernt, einer der romantischsten Seen Italiens",
    "location.maggiore": "Lago Maggiore",
    "location.maggioreDesc": "Die Borromäischen Inseln und die Ufer des größten Sees im Piemont",
    "location.mountains": "Berge & Natur",
    "location.mountainsDesc": "Wanderungen und atemberaubende Ausblicke auf die piemontesischen Alpen",
    "location.wine": "Hügel & Weine",
    "location.wineDesc": "Die Hügel von Novara mit ihren edlen Weinen und kulinarischen Traditionen",
    "location.center": "Historisches Zentrum",
    "location.centerDesc": "Nur wenige Schritte vom Herzen Borgomaneros",

    "contact.label": "Kontakt",
    "contact.title": "Buchen Sie Ihren Aufenthalt",
    "contact.desc":
      "Kontaktieren Sie uns, um zu buchen oder weitere Informationen über unsere Zimmer und Verfügbarkeit zu erhalten.",
    "contact.email": "Schreiben Sie uns",
    "contact.phone": "Rufen Sie uns an",
    "contact.booking": "Auf Booking.com buchen",
    "contact.address": "Adresse",

    "footer.tagline": "Im Herzen von Borgomanero, zwischen Seen und Bergen",
    "footer.rights": "Alle Rechte vorbehalten",
    "footer.privacy": "Datenschutz",
  },
};
