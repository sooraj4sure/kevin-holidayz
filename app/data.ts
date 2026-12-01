// Kevin Holidayz Tours & Travels, Kizhakkambalam, Kerala — Demo v1.
// Verified facts only (WhatsApp business profile + Facebook, 2026-12-01).
// Phone / WhatsApp +91 97466 90239. Email kevinholidayzkerala@gmail.com.
// Instagram @kevin.holidayz. Address: Kizhakkambalam, Kerala 683561.
// Services: taxi services, group tours, holiday packages (backwaters,
// hill stations, temples). Domain kevinholidayz.com exists but does not
// load — this demo is the website for that domain.
// PRICES: only ONE published price exists — the Kerala Classic 4N/5D
// monsoon trip at ₹15,500 per person (their own Facebook post). Every
// other price on this site is a SAMPLE, labelled as such, for the client
// to confirm — final prices are confirmed on WhatsApp before booking.
// ITINERARIES: every itinerary is a SAMPLE, labelled as such on the page.
// No awards, no review counts, no star ratings, no testimonials, no
// founder names anywhere — none are verified.
// Photos are Pexels stock stand-ins in public/photos/ — all verified
// HTTP 200 on images.pexels.com and visually checked 2026-12-01:
// hero 40054115 (houseboat on backwaters); munnar 39917705 (misty tea
// gardens); alleppey 12066477 (Alappuzha houseboat); kerala-classic
// 28700142 (houseboat among lotus); wayanad 30609934 (Wayanad hills);
// thekkady 18821945 (lake and forested hills); kochi 16773106 (Chinese
// fishing nets, Kochi); vagamon 14844302 (misty Vagamon sunrise);
// kovalam 31084858 (Kovalam beach and lighthouse); athirappilly
// 14847155 (Athirappilly Falls); kumarakom 33249971 (houseboat,
// Kumarakom). To be swapped for the client's own photos later.

export const BUSINESS_NAME = "Kevin Holidayz";
export const BUSINESS_FULL = "Kevin Holidayz Tours & Travels";
export const TAGLINE = "Kerala, planned around you";
export const HERO_TAGLINE = "God's Own Country, one trip at a time";
export const PHONE_DISPLAY = "+91 97466 90239";
export const PHONE_TEL = "tel:+919746690239";
export const EMAIL = "kevinholidayzkerala@gmail.com";
export const INSTAGRAM_HANDLE = "@kevin.holidayz";
export const INSTAGRAM_URL = "https://www.instagram.com/kevin.holidayz";
export const LOCATION_LABEL = "Kizhakkambalam, Kerala 683561";
export const WEBSITE_DOMAIN = "kevinholidayz.com";

const wa = (text: string) =>
  `https://wa.me/919746690239?text=${encodeURIComponent(text)}`;

export const WHATSAPP_URL = wa(
  "Hi Kevin Holidayz, I want to plan a trip to Kerala."
);
export const WHATSAPP_ENQUIRY_URL = wa(
  "Hi Kevin Holidayz, I am planning a trip. Please share package details."
);

export const HERO_TAG = "Kizhakkambalam · Kerala Tour Experts";
export const HERO_HEADING = "Kerala, planned around you";
export const HERO_SUBLINE =
  "Backwater houseboats, misty tea gardens, beaches and waterfalls — holiday packages, group tours and taxi services, planned by a local Kerala team.";

export const TRUST_ITEMS = [
  { title: "Kerala Local Team", sub: "Based in Kizhakkambalam, Kerala" },
  { title: "Houseboats & Backwaters", sub: "Alleppey & Kumarakom stays" },
  { title: "Taxi & Group Tours", sub: "Clean vehicles, experienced drivers" },
];

export type ItineraryDay = { day: string; title: string; text: string };

export type Package = {
  slug: string;
  title: string;
  destination: string; // region, e.g. Munnar | Alleppey
  style: string; // Hills | Backwaters | Beach | Heritage | Waterfalls
  tag: string;
  durationLabel: string;
  nights: number | null;
  days: number | null;
  priceLabel: string;
  pricePerPerson: number | null; // published price only; null = on WhatsApp
  priceNote: string;
  src: string;
  alt: string;
  short: string;
  detail: string;
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  highlights: string[];
  bestFor: string[]; // family | couple | friends | adventure | beach | relax | hills | budget
  groupSize: string;
  bestSeason: string;
};

export const PACKAGES: Package[] = [
  {
    slug: "munnar-hills-2n-3d",
    title: "Munnar Hills Escape",
    destination: "Munnar",
    style: "Hills",
    tag: "Hill Station",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹8,999 per person",
    pricePerPerson: 8999,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/munnar.jpg",
    alt: "Misty tea gardens rolling over the hills of Munnar",
    short:
      "Tea gardens, misty viewpoints and cool mountain air — a slow three days in the hills of Munnar.",
    detail:
      "Three days in Munnar — endless tea gardens, misty mornings and viewpoints over the Western Ghats. A slow hill-station break, planned around you.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Munnar · Tea gardens",
        text: "Arrive in Munnar and settle in. An easy afternoon among the tea gardens and a viewpoint at sunset.",
      },
      {
        day: "Day 2",
        title: "Munnar sightseeing",
        text: "A full day of Munnar — tea museum, Mattupetty dam and lake, echo point and the rolling green hills.",
      },
      {
        day: "Day 3",
        title: "Morning in the hills · Departure",
        text: "A slow morning in the hills, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Munnar (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Tea garden and viewpoint visits",
    ],
    excludes: [
      "Travel to and from Munnar (arranged on request)",
      "Entry tickets and activities (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Tea gardens and misty viewpoints",
      "Mattupetty dam and lake",
      "Cool mountain air",
      "Private car with driver",
    ],
    bestFor: ["family", "couple", "friends", "hills", "relax"],
    groupSize: "2 – 12 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "alleppey-houseboat-1n-2d",
    title: "Alleppey Houseboat Stay",
    destination: "Alleppey",
    style: "Backwaters",
    tag: "Houseboat",
    durationLabel: "1 Night · 2 Days",
    nights: 1,
    days: 2,
    priceLabel: "₹7,499 per person",
    pricePerPerson: 7499,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/alleppey.jpg",
    alt: "A traditional houseboat cruising on Alleppey's backwaters",
    short:
      "A night on a houseboat on the backwaters — Kerala meals on board, palm-lined canals and a slow sunset.",
    detail:
      "A night on a traditional houseboat on Alleppey's backwaters — board by noon, cruise the palm-lined canals, Kerala meals on board, and wake up on the water.",
    itinerary: [
      {
        day: "Day 1",
        title: "Board the houseboat · Backwaters",
        text: "Board the houseboat in Alleppey by noon. Cruise the backwaters through villages and paddy fields, with lunch on board.",
      },
      {
        day: "Day 1",
        title: "Sunset on the water",
        text: "An evening on the deck as the sun sets over the water, then dinner on the houseboat.",
      },
      {
        day: "Day 2",
        title: "Morning cruise · Disembark",
        text: "A slow morning cruise with breakfast on board, then disembark in Alleppey by late morning.",
      },
    ],
    includes: [
      "1 night houseboat stay on the backwaters",
      "All meals on board (lunch, dinner, breakfast)",
      "Private houseboat for your group",
      "Cruise through the backwater canals",
    ],
    excludes: [
      "Travel to and from Alleppey (arranged on request)",
      "Personal expenses",
      "Anything not listed in inclusions",
    ],
    highlights: [
      "Sleep on the backwaters",
      "Kerala meals on board",
      "Private houseboat",
      "Sunset on the deck",
    ],
    bestFor: ["couple", "family", "relax", "budget"],
    groupSize: "2 – 10 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "kerala-classic-4n-5d",
    title: "Kerala Classic Holiday",
    destination: "Kochi · Munnar · Alleppey",
    style: "Backwaters",
    tag: "Most Booked",
    durationLabel: "4 Nights · 5 Days",
    nights: 4,
    days: 5,
    priceLabel: "₹15,500 per person",
    pricePerPerson: 15500,
    priceNote: "Our published offer · Twin-sharing",
    src: "/photos/kerala-classic.jpg",
    alt: "A houseboat among pink lotus flowers on Kerala's backwaters",
    short:
      "The classic Kerala trip — Kochi, Munnar's tea gardens and a night on an Alleppey houseboat, in five days.",
    detail:
      "Our most-booked Kerala holiday: four nights and five days across Kochi, Munnar and Alleppey, ending with a night on a houseboat on the backwaters. The price below is our published offer.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Kochi",
        text: "Arrive in Kochi, settle in, and an easy evening in Fort Kochi — Chinese fishing nets and the old streets.",
      },
      {
        day: "Day 2",
        title: "Kochi to Munnar",
        text: "Drive to Munnar through waterfalls and spice gardens. An evening among the tea gardens.",
      },
      {
        day: "Day 3",
        title: "Munnar sightseeing",
        text: "A full day in Munnar — tea museum, Mattupetty dam and lake, echo point and the viewpoints.",
      },
      {
        day: "Day 4",
        title: "Munnar to Alleppey · Houseboat",
        text: "Drive down to Alleppey and board your houseboat by noon — an afternoon and evening on the backwaters.",
      },
      {
        day: "Day 5",
        title: "Disembark · Departure",
        text: "Disembark in the morning after breakfast on board, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stays (3 nights) + 1 night houseboat stay",
      "Daily breakfast, all meals on the houseboat",
      "Private car with driver for the whole trip",
      "Sightseeing as per the sample plan",
    ],
    excludes: [
      "Travel to and from Kerala (arranged on request)",
      "Entry tickets (paid on the spot)",
      "Lunch and dinner outside the houseboat",
    ],
    highlights: [
      "Kochi, Munnar and Alleppey in one trip",
      "1 night on an Alleppey houseboat",
      "Tea gardens and Fort Kochi",
      "Private car with driver throughout",
    ],
    bestFor: ["family", "couple", "friends", "relax"],
    groupSize: "2 – 15 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "wayanad-escape-2n-3d",
    title: "Wayanad Escape",
    destination: "Wayanad",
    style: "Hills",
    tag: "Hill Station",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹9,499 per person",
    pricePerPerson: 9499,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/wayanad.jpg",
    alt: "Green hills and valleys of Wayanad under a cloudy sky",
    short:
      "Waterfalls, caves and green valleys — three days in Wayanad, the quieter side of Kerala's hills.",
    detail:
      "Three days in Wayanad — waterfalls, ancient caves, spice farms and green valleys. The quieter side of Kerala's hills, away from the crowds.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Wayanad",
        text: "Arrive in Wayanad and settle in. An easy evening walk through the green surroundings.",
      },
      {
        day: "Day 2",
        title: "Waterfalls and caves",
        text: "A full day out — waterfalls, the Edakkal caves and viewpoints over the valleys.",
      },
      {
        day: "Day 3",
        title: "Spice farms · Departure",
        text: "A morning visit to a spice farm, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Wayanad (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Sightseeing as per the sample plan",
    ],
    excludes: [
      "Travel to and from Wayanad (arranged on request)",
      "Entry tickets (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Waterfalls and Edakkal caves",
      "Spice farms",
      "Green valleys, away from crowds",
      "Private car with driver",
    ],
    bestFor: ["family", "friends", "adventure", "hills", "relax"],
    groupSize: "2 – 12 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "thekkady-periyar-2n-3d",
    title: "Thekkady & Periyar",
    destination: "Thekkady",
    style: "Hills",
    tag: "Wildlife",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹9,999 per person",
    pricePerPerson: 9999,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/thekkady.jpg",
    alt: "The Periyar lake surrounded by forested hills in Thekkady",
    short:
      "Boating on Periyar lake, spice gardens and the forest — three days in Thekkady, home of the Periyar wildlife sanctuary.",
    detail:
      "Three days in Thekkady — a boat ride on Periyar lake, spice gardens, and the forest air of the Periyar wildlife sanctuary. A green, slow break in the hills.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Thekkady",
        text: "Arrive in Thekkady and settle in. An evening walk through the spice gardens.",
      },
      {
        day: "Day 2",
        title: "Periyar lake boating",
        text: "A morning boat ride on Periyar lake, then the afternoon in the spice gardens and local markets.",
      },
      {
        day: "Day 3",
        title: "Morning in the forest · Departure",
        text: "A slow morning in the hills, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Thekkady (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Spice garden visit",
    ],
    excludes: [
      "Travel to and from Thekkady (arranged on request)",
      "Periyar boating tickets (paid on the spot)",
      "Entry tickets, lunch, dinner and personal expenses",
    ],
    highlights: [
      "Boat ride on Periyar lake",
      "Spice gardens",
      "Forest air and green hills",
      "Private car with driver",
    ],
    bestFor: ["family", "couple", "friends", "adventure", "hills"],
    groupSize: "2 – 12 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "kochi-heritage-1n-2d",
    title: "Kochi Heritage Day",
    destination: "Kochi",
    style: "Heritage",
    tag: "Heritage",
    durationLabel: "1 Night · 2 Days",
    nights: 1,
    days: 2,
    priceLabel: "₹5,999 per person",
    pricePerPerson: 5999,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/kochi.jpg",
    alt: "A fisherman working the Chinese fishing nets in Kochi",
    short:
      "Fort Kochi's fishing nets, old streets and spice markets — a two-day taste of Kerala's port city.",
    detail:
      "Two days in Kochi — the Chinese fishing nets at Fort Kochi, old colonial streets, spice markets and the harbour. A short, easy break in Kerala's port city.",
    itinerary: [
      {
        day: "Day 1",
        title: "Fort Kochi",
        text: "Arrive in Kochi and spend the day in Fort Kochi — Chinese fishing nets, St. Francis Church and the old streets.",
      },
      {
        day: "Day 2",
        title: "Spice markets · Departure",
        text: "A morning in the spice markets and Jew Town, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Kochi (1 night)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Fort Kochi sightseeing",
    ],
    excludes: [
      "Travel to and from Kochi (arranged on request)",
      "Entry tickets (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Chinese fishing nets",
      "Fort Kochi's old streets",
      "Spice markets and Jew Town",
      "Easy short break",
    ],
    bestFor: ["couple", "family", "friends", "relax", "budget"],
    groupSize: "2 – 15 travellers",
    bestSeason: "Year-round",
  },
  {
    slug: "vagamon-meadows-2n-3d",
    title: "Vagamon Meadows",
    destination: "Vagamon",
    style: "Hills",
    tag: "Hill Station",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹8,499 per person",
    pricePerPerson: 8499,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/vagamon.jpg",
    alt: "Misty green mountains at sunrise in Vagamon",
    short:
      "Rolling green meadows, misty mornings and pine forests — three slow days in Vagamon's hills.",
    detail:
      "Three days in Vagamon — rolling green meadows, misty mornings, pine forests and viewpoints. One of Kerala's quietest hill stations, made for slow days.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Vagamon",
        text: "Arrive in Vagamon and settle in. An easy evening walk through the meadows.",
      },
      {
        day: "Day 2",
        title: "Meadows and viewpoints",
        text: "A full day in the meadows — viewpoints, pine forests and the rolling green hills.",
      },
      {
        day: "Day 3",
        title: "Misty morning · Departure",
        text: "A misty morning in the hills, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Vagamon (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Meadow and viewpoint visits",
    ],
    excludes: [
      "Travel to and from Vagamon (arranged on request)",
      "Entry tickets and activities (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Rolling green meadows",
      "Misty mornings",
      "Pine forests",
      "Quiet, slow hill station",
    ],
    bestFor: ["family", "couple", "friends", "hills", "relax"],
    groupSize: "2 – 12 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "kovalam-beach-2n-3d",
    title: "Kovalam Beach Holiday",
    destination: "Kovalam",
    style: "Beach",
    tag: "Beach",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹9,999 per person",
    pricePerPerson: 9999,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/kovalam.jpg",
    alt: "Kovalam beach with its lighthouse under a dramatic sky",
    short:
      "Sandy beaches, the lighthouse and slow sea evenings — three days on the Kovalam coast.",
    detail:
      "Three days in Kovalam — sandy beaches, the famous lighthouse, and slow evenings by the sea. Kerala's classic beach break, with time to do nothing at all.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Kovalam",
        text: "Arrive in Kovalam and settle in. An easy evening on the beach, watching the lighthouse light up.",
      },
      {
        day: "Day 2",
        title: "Beach day · Lighthouse",
        text: "A full beach day — the lighthouse viewpoint, the crescent beaches and the seaside cafes.",
      },
      {
        day: "Day 3",
        title: "Morning by the sea · Departure",
        text: "A slow morning by the sea, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Kovalam (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Lighthouse viewpoint visit",
    ],
    excludes: [
      "Travel to and from Kovalam (arranged on request)",
      "Water activities (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Kovalam's crescent beaches",
      "The lighthouse viewpoint",
      "Slow sea evenings",
      "Seaside cafes",
    ],
    bestFor: ["couple", "family", "friends", "beach", "relax"],
    groupSize: "2 – 12 travellers",
    bestSeason: "Oct – Mar",
  },
  {
    slug: "athirappilly-falls-1n-2d",
    title: "Athirappilly Waterfalls",
    destination: "Athirappilly",
    style: "Waterfalls",
    tag: "Waterfalls",
    durationLabel: "1 Night · 2 Days",
    nights: 1,
    days: 2,
    priceLabel: "₹5,499 per person",
    pricePerPerson: 5499,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/athirappilly.jpg",
    alt: "The wide Athirappilly Falls cascading over rocky cliffs",
    short:
      "Kerala's largest waterfall, forest walks and river views — a two-day escape to Athirappilly.",
    detail:
      "Two days at Athirappilly — Kerala's largest waterfall, forest walks and the river below. A short, green escape, best when the falls are full.",
    itinerary: [
      {
        day: "Day 1",
        title: "Athirappilly Falls",
        text: "Arrive at Athirappilly and spend the day at the falls — viewpoints, forest paths and the river.",
      },
      {
        day: "Day 2",
        title: "Vazhachal Falls · Departure",
        text: "A morning at the nearby Vazhachal Falls, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay near Athirappilly (1 night)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Falls viewpoints",
    ],
    excludes: [
      "Travel to and from Athirappilly (arranged on request)",
      "Entry tickets (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Kerala's largest waterfall",
      "Forest walks",
      "Vazhachal Falls nearby",
      "Best in the monsoon",
    ],
    bestFor: ["family", "friends", "adventure", "relax"],
    groupSize: "2 – 15 travellers",
    bestSeason: "Jun – Sep",
  },
  {
    slug: "kumarakom-backwaters-2n-3d",
    title: "Kumarakom Backwaters",
    destination: "Kumarakom",
    style: "Backwaters",
    tag: "Backwaters",
    durationLabel: "2 Nights · 3 Days",
    nights: 2,
    days: 3,
    priceLabel: "₹9,499 per person",
    pricePerPerson: 9499,
    priceNote: "Sample price · Final price confirmed on WhatsApp",
    src: "/photos/kumarakom.jpg",
    alt: "A houseboat on the calm backwaters of Kumarakom",
    short:
      "Quiet backwaters, bird watching and village canals — three slow days in Kumarakom, by the Vembanad lake.",
    detail:
      "Three days in Kumarakom — quiet backwaters, bird watching on the Vembanad lake, and village canals. The slower, greener side of Kerala's backwaters.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Kumarakom",
        text: "Arrive in Kumarakom and settle in by the lake. An easy evening walk along the water.",
      },
      {
        day: "Day 2",
        title: "Backwaters and bird sanctuary",
        text: "A day on the water — a backwater cruise and the bird sanctuary, with the lake all around.",
      },
      {
        day: "Day 3",
        title: "Morning by the lake · Departure",
        text: "A slow morning by the lake, then departure with the final plan confirmed on WhatsApp.",
      },
    ],
    includes: [
      "Hotel stay in Kumarakom (2 nights)",
      "Private car with driver for sightseeing",
      "Daily breakfast",
      "Backwater cruise",
    ],
    excludes: [
      "Travel to and from Kumarakom (arranged on request)",
      "Bird sanctuary entry (paid on the spot)",
      "Lunch, dinner and personal expenses",
    ],
    highlights: [
      "Quiet backwaters",
      "Bird sanctuary on Vembanad lake",
      "Village canals",
      "Slow, green break",
    ],
    bestFor: ["couple", "family", "relax", "budget"],
    groupSize: "2 – 10 travellers",
    bestSeason: "Oct – Mar",
  },
];

export const packageWhatsAppUrl = (pkg: Package, extra?: string) =>
  wa(
    `Hi Kevin Holidayz, I want to book the ${pkg.title} (${pkg.durationLabel}, ${pkg.priceLabel}).${extra ? ` ${extra}` : ""} Please confirm the price and dates.`
  );

export const planWhatsAppUrl = (pkg: Package, people?: number, budget?: number) =>
  wa(
    `Hi Kevin Holidayz, your trip planner suggested the ${pkg.title} (${pkg.durationLabel}, ${pkg.priceLabel})${people ? ` for ${people} traveller${people > 1 ? "s" : ""}` : ""}${budget ? ` with a budget around ₹${budget.toLocaleString("en-IN")}` : ""}. Please confirm the price and dates.`
  );

export const enquiryWhatsAppUrl = (
  name: string,
  phone: string,
  trip: string,
  date: string,
  message: string
) =>
  wa(
    `Hi Kevin Holidayz, I want to plan a trip.\nName: ${name}\nPhone: ${phone}\nTrip: ${trip}\nDate: ${date || "Flexible"}${message ? `\nDetails: ${message}` : ""}`
  );

// Enquiry form (contact page): name, phone, package, group size,
// preferred month, message — opens WhatsApp with it all prefilled.
export const enquiryFormWhatsAppUrl = (
  name: string,
  phone: string,
  pkg: string,
  groupSize: string,
  month: string,
  message: string
) =>
  wa(
    `Hi Kevin Holidayz, I want to plan a trip.\nName: ${name}${phone ? `\nPhone: ${phone}` : ""}\nPackage: ${pkg}${groupSize ? `\nGroup size: ${groupSize}` : ""}${month ? `\nPreferred month: ${month}` : ""}${message ? `\nDetails: ${message}` : ""}`
  );

export type Destination = {
  name: string;
  src: string;
  alt: string;
  text: string;
  packageSlug: string;
};

export const DESTINATIONS: Destination[] = [
  {
    name: "Munnar",
    src: "/photos/munnar.jpg",
    alt: "Misty tea gardens rolling over the hills of Munnar",
    text: "Tea gardens, misty mornings and viewpoints over the Western Ghats.",
    packageSlug: "munnar-hills-2n-3d",
  },
  {
    name: "Alleppey",
    src: "/photos/alleppey.jpg",
    alt: "A traditional houseboat cruising on Alleppey's backwaters",
    text: "Houseboats on the backwaters — Kerala's most famous slow journey.",
    packageSlug: "alleppey-houseboat-1n-2d",
  },
  {
    name: "Thekkady",
    src: "/photos/thekkady.jpg",
    alt: "The Periyar lake surrounded by forested hills in Thekkady",
    text: "Boating on Periyar lake, spice gardens and forest air.",
    packageSlug: "thekkady-periyar-2n-3d",
  },
  {
    name: "Kochi",
    src: "/photos/kochi.jpg",
    alt: "A fisherman working the Chinese fishing nets in Kochi",
    text: "Fishing nets, old streets and spice markets in the port city.",
    packageSlug: "kochi-heritage-1n-2d",
  },
  {
    name: "Wayanad",
    src: "/photos/wayanad.jpg",
    alt: "Green hills and valleys of Wayanad under a cloudy sky",
    text: "Waterfalls, caves and green valleys, away from the crowds.",
    packageSlug: "wayanad-escape-2n-3d",
  },
  {
    name: "Kovalam",
    src: "/photos/kovalam.jpg",
    alt: "Kovalam beach with its lighthouse under a dramatic sky",
    text: "Sandy beaches, the lighthouse and slow evenings by the sea.",
    packageSlug: "kovalam-beach-2n-3d",
  },
];

export const SERVICES = [
  {
    title: "Holiday Packages",
    text: "Kerala packages planned end to end — hills, backwaters, beaches and waterfalls.",
  },
  {
    title: "Taxi Services",
    text: "Airport transfers, local sightseeing and outstation trips — clean, comfortable vehicles with experienced drivers.",
  },
  {
    title: "Group Tours",
    text: "Group tours for families, friends, colleges and corporates — planned around your group.",
  },
  {
    title: "Houseboat Stays",
    text: "Nights on a traditional houseboat on the backwaters of Alleppey and Kumarakom.",
  },
  {
    title: "Hotel Bookings",
    text: "Stays arranged for you — hotels and resorts across Kerala.",
  },
  {
    title: "Custom Trips",
    text: "Tell us your dates and what you like — we build the trip around you.",
  },
];

export const TAXI_SERVICES = [
  {
    title: "Airport Transfers",
    text: "Pickup and drop at Kochi airport — and any railway station or bus stand in Kerala.",
  },
  {
    title: "Local Sightseeing",
    text: "A car with a driver for the day — Munnar, Kochi, Alleppey or wherever you are staying.",
  },
  {
    title: "Outstation Trips",
    text: "One-way and round trips across Kerala — hill stations, temples and the coast.",
  },
  {
    title: "Group Travel",
    text: "Bigger vehicles for bigger groups — family functions, college trips and corporate outings.",
  },
];

export const WHY_US = [
  {
    title: "Kerala Is Home",
    text: "We are based in Kizhakkambalam, Kerala — our trips are planned by a local team that knows these roads, these stays and these seasons.",
  },
  {
    title: "Clean, Comfortable Vehicles",
    text: "Clean and comfortable vehicles, with experienced drivers who know Kerala.",
  },
  {
    title: "Open 24 Hours",
    text: "Message us any hour — we stay one WhatsApp message away, before and during your trip.",
  },
  {
    title: "Prices Confirmed First",
    text: "Every price is confirmed on WhatsApp before you book. No hidden charges, no surprises on the road.",
  },
];

export const BEST_TIME = [
  {
    season: "Oct – Mar",
    title: "Peak Season",
    text: "Pleasant weather across Kerala — the best months for backwaters, beaches and sightseeing.",
  },
  {
    season: "Jun – Sep",
    title: "Monsoon Magic",
    text: "The greenest Kerala — waterfalls at their fullest, fewer crowds, and the hills in the clouds.",
  },
  {
    season: "Apr – May",
    title: "Summer in the Hills",
    text: "Warm in the plains, cool in the hills — head for Munnar, Wayanad and Vagamon.",
  },
  {
    season: "Year-Round",
    title: "Any Month Works",
    text: "Kerala never really closes — it depends on what you want to see. Ask us and we will tell you honestly.",
  },
];

export const FAQS = [
  {
    q: "How do I book a trip?",
    a: "Message us on WhatsApp with your dates and group size. We confirm the price and the plan, and then your booking is set. Every price is confirmed on WhatsApp before you book.",
  },
  {
    q: "Is the ₹15,500 price per person?",
    a: "Yes — the Kerala Classic 4N/5D holiday is ₹15,500 per person on twin-sharing. It is our published offer. Other package prices on this site are samples — the final price for your dates is confirmed on WhatsApp.",
  },
  {
    q: "What is included in a package?",
    a: "It depends on the package — every package page lists its inclusions and exclusions. Stays, transport and sightseeing are usually included; entry tickets and some meals are not.",
  },
  {
    q: "Can I customise my trip?",
    a: "Yes — tell us your dates, group size and what you like, and we build the trip around you. The trip planner on this page can suggest a plan to start from.",
  },
  {
    q: "Do you arrange taxi-only trips?",
    a: "Yes — airport transfers, local sightseeing and outstation trips, with clean, comfortable vehicles and experienced drivers. Message us on WhatsApp with your route and date.",
  },
  {
    q: "What is the best time to visit Kerala?",
    a: "October to March for the best weather, June to September for the monsoon and the waterfalls at their fullest, and April to May for the hills. Any month works — it depends on what you want to see.",
  },
  {
    q: "What about cancellation?",
    a: "Cancellation and date changes are confirmed on WhatsApp before you book — message us and we will explain the terms for your trip.",
  },
];

export const GALLERY = [
  { src: "/photos/hero.jpg", alt: "A houseboat on Kerala's backwaters" },
  { src: "/photos/munnar.jpg", alt: "Misty tea gardens in Munnar" },
  { src: "/photos/kerala-classic.jpg", alt: "A houseboat among lotus flowers on the backwaters" },
  { src: "/photos/vagamon.jpg", alt: "Misty green mountains at sunrise in Vagamon" },
  { src: "/photos/kovalam.jpg", alt: "Kovalam beach with its lighthouse" },
  { src: "/photos/athirappilly.jpg", alt: "The wide Athirappilly Falls" },
];

export const HERO_PHOTO = "/photos/hero.jpg";
export const HERO_ALT =
  "A traditional houseboat on Kerala's backwaters, with palm trees along the bank";
