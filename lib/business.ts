// =========================================================
// BUSINESS_CONFIG — single source of truth for all business facts.
// Fields marked "CONFIRM" are sourced from public listings and should
// be verified by the owner before launch.
// =========================================================
export const BUSINESS_CONFIG = {
  name: "D&T Mobile Mechanic & Roadside Assistance",
  shortName: "D&T Mobile Mechanic",
  tagline: "Mobile mechanic and roadside help that comes to you.",
  phone: "(251) 554-6848",
  phoneHref: "tel:+12515546848",
  smsHref: "sms:+12515546848",
  email: "", // CONFIRM — leave empty to hide mailto links until provided
  address: {
    street: "3053 Kendale Dr",
    city: "Mobile",
    state: "AL",
    zip: "36606",
  },
  serviceAreaLabel: "Mobile, Alabama & surrounding areas",
  // CONFIRM — sourced from public listing snapshots; verify before launch.
  hours: [
    { day: "Mon", open: "Open 24 hours", close: "" },
    { day: "Tue", open: "Open 24 hours", close: "" },
    { day: "Wed", open: "Open 24 hours", close: "" },
    { day: "Thu", open: "Open 24 hours", close: "" },
    { day: "Fri", open: "Open 24 hours", close: "" },
    { day: "Sat", open: "Open 24 hours", close: "" },
    { day: "Sun", open: "7:00 AM", close: "5:00 PM" },
  ],
  // CONFIRM — approximate public snapshot; update as reviews change.
  reviews: {
    rating: 4.5,
    count: 290,
    source: "Google (approximate — verify before launch)",
  },
  // Unconfirmed trust facts stay false until the owner provides proof.
  acceptsCards: false,
  licensed: false,
  insured: false,
  certifications: [] as string[],
};

export type ServiceGroup = "diagnostic" | "electrical" | "brakes-suspension" | "cooling" | "emergency";

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  group: ServiceGroup;
  tagline: string;
  intro: string;
  symptoms: string[];
  whatsIncluded: string[];
  whyMobile: string;
  faqs: ServiceFaq[];
  related: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "mobile-diagnostics",
    name: "Mobile Diagnostics",
    shortName: "Diagnostics",
    group: "diagnostic",
    tagline: "A clear, honest read on what's actually wrong — before you spend a dime on repairs.",
    intro:
      "Warning lights and strange noises rarely tell the whole story. We bring diagnostic equipment to your car, wherever it's parked, and give you a straight answer about what's going on.",
    symptoms: [
      "A check engine or warning light you don't want to ignore",
      "A noise, vibration, or smell that's new or getting worse",
      "A vehicle that's running rough, stalling, or losing power",
      "You just want a second opinion before paying for a repair",
    ],
    whatsIncluded: [
      "On-site diagnostic scan and visual inspection",
      "Plain-language explanation of what we find",
      "An honest read on what's urgent versus what can wait",
      "A clear next step, whether that's a repair on the spot or a referral",
    ],
    whyMobile:
      "You don't have to arrange a tow or sit in a waiting room for a diagnosis. We come to your driveway, office lot, or roadside and start there.",
    faqs: [
      {
        q: "Can you fix the problem the same day?",
        a: "Often, yes — many issues we diagnose can be repaired on-site during the same visit. If it needs a part we don't have on the truck or specialized shop equipment, we'll tell you honestly and help you figure out next steps.",
      },
      {
        q: "Do you charge just to look at it?",
        a: "Reach out and we'll walk you through current diagnostic and visit pricing before we come out, so there are no surprises.",
      },
    ],
    related: ["battery-replacement", "starter-replacement", "alternator-replacement"],
  },
  {
    slug: "battery-replacement",
    name: "Battery Replacement & No-Start Help",
    shortName: "Battery & No-Start",
    group: "electrical",
    tagline: "Won't start? We come to you, test the battery, and get you back on the road.",
    intro:
      "A dead battery is one of the most common reasons a car won't start — and one of the fastest to fix on-site. We test before we replace, so you're not paying for a new battery you didn't need.",
    symptoms: [
      "The car won't start, or cranks slowly",
      "Dashboard lights are dim or flickering",
      "You needed a jump start recently, or more than once",
      "The battery is old and you're not sure if it needs replacing",
    ],
    whatsIncluded: [
      "Battery and charging system test",
      "Jump-start if that's all that's needed",
      "Battery replacement on-site when a new battery is the fix",
      "A check of terminals and connections for corrosion or looseness",
    ],
    whyMobile:
      "A dead battery usually means you're stuck exactly where the car died — a parking lot, your driveway, or the side of the road. We come to that spot instead of asking you to arrange a tow.",
    faqs: [
      {
        q: "How do I know if it's the battery or something else?",
        a: "Slow cranking, dim lights, and a battery more than a few years old all point toward the battery — but a bad alternator or starter can look similar. That's why we test before replacing anything.",
      },
      {
        q: "Do you carry batteries with you?",
        a: "We stock common batteries on the truck. If your vehicle needs something less common, we'll let you know and can typically pick it up and come back the same day.",
      },
    ],
    related: ["alternator-replacement", "starter-replacement", "mobile-diagnostics"],
  },
  {
    slug: "starter-replacement",
    name: "Starter Replacement",
    shortName: "Starter",
    group: "electrical",
    tagline: "A clicking sound or silent crank usually means the starter — we test it on the spot.",
    intro:
      "When the engine won't turn over at all, or you hear a single click when you turn the key, the starter is a common culprit. We test it in place before recommending a replacement.",
    symptoms: [
      "A single click when you turn the key, but the engine doesn't crank",
      "The engine cranks slowly or intermittently",
      "You have to try the key several times before it starts",
      "A grinding sound when starting the car",
    ],
    whatsIncluded: [
      "Starter and battery/charging system test to confirm the cause",
      "Starter replacement on-site",
      "A check of related wiring and connections",
      "A test start before we consider the job done",
    ],
    whyMobile:
      "A car with a bad starter often won't move under its own power. We bring the repair to wherever the vehicle is sitting instead of requiring a tow to a shop.",
    faqs: [
      {
        q: "Is it always the starter if the car won't crank?",
        a: "No — a weak battery or corroded connection can cause the same symptom. We test the full system first so you're not paying to replace a part that isn't the problem.",
      },
      {
        q: "How long does a starter replacement take?",
        a: "It depends on the vehicle and how accessible the starter is, but most on-site starter jobs are completed same-visit.",
      },
    ],
    related: ["alternator-replacement", "battery-replacement", "mobile-diagnostics"],
  },
  {
    slug: "alternator-replacement",
    name: "Alternator Replacement",
    shortName: "Alternator",
    group: "electrical",
    tagline: "Battery light on, or a battery that keeps dying? A failing alternator is often the reason.",
    intro:
      "The alternator keeps your battery charged while you drive. When it starts failing, symptoms can look like a battery problem — which is why we test the whole charging system before replacing parts.",
    symptoms: [
      "A battery or alternator warning light on the dash",
      "Headlights or interior lights dimming, especially at idle",
      "A battery that keeps dying even after replacement",
      "A whining or grinding noise from the front of the engine",
    ],
    whatsIncluded: [
      "Charging system test to confirm the alternator is the issue",
      "Alternator replacement on-site",
      "Belt inspection, since a worn belt can affect charging too",
      "A test drive or run-up to confirm proper charging after the repair",
    ],
    whyMobile:
      "Alternator failure often gets worse gradually, then leaves you stranded when the battery finally drains. We come to wherever that happens.",
    faqs: [
      {
        q: "Can a bad alternator damage my battery?",
        a: "Yes — a failing alternator that undercharges or overcharges can shorten a battery's life. That's why we test both together instead of assuming one or the other.",
      },
      {
        q: "Will you check the battery too?",
        a: "Yes, as part of the charging system test. If the battery also needs attention, we'll tell you honestly rather than replacing more than necessary.",
      },
    ],
    related: ["battery-replacement", "starter-replacement", "mobile-diagnostics"],
  },
  {
    slug: "brake-repair",
    name: "Brake Repair",
    shortName: "Brakes",
    group: "brakes-suspension",
    tagline: "Squealing, grinding, or a soft pedal — brake issues we take seriously, on your schedule.",
    intro:
      "Brakes aren't something to put off. We inspect pads, rotors, and related components on-site and give you a straight assessment of what needs attention now versus what can wait.",
    symptoms: [
      "Squealing or squeaking when braking",
      "Grinding, which can mean pads are worn through",
      "A soft, spongy, or low brake pedal",
      "Pulling to one side when braking, or vibration",
    ],
    whatsIncluded: [
      "Brake inspection: pads, rotors, calipers, and lines",
      "Pad and/or rotor replacement on-site when appropriate",
      "A check of brake fluid condition",
      "An honest call on urgency if something needs shop-level attention",
    ],
    whyMobile:
      "Brake work doesn't have to mean a half-day at a shop. Most standard pad and rotor jobs can be done wherever your car is parked.",
    faqs: [
      {
        q: "Is it safe to keep driving if my brakes are grinding?",
        a: "Grinding usually means the pads are worn through to metal, which reduces stopping power and can damage rotors further. We'd recommend getting it looked at as soon as possible.",
      },
      {
        q: "Do you replace rotors, or just pads?",
        a: "Both, depending on what your vehicle needs. We'll inspect and tell you honestly whether rotors need replacing or can be resurfaced or reused.",
      },
    ],
    related: ["suspension-wheel-bearing", "mobile-diagnostics", "emergency-roadside"],
  },
  {
    slug: "suspension-wheel-bearing",
    name: "Wheel Bearing & Suspension Repair",
    shortName: "Suspension",
    group: "brakes-suspension",
    tagline: "A humming wheel or a rougher ride than usual — suspension and bearing issues, diagnosed on-site.",
    intro:
      "A worn wheel bearing or suspension component can start subtle — a hum, a clunk, uneven tire wear — and get worse over time. We track down the source before recommending a fix.",
    symptoms: [
      "A humming or rumbling noise that changes with speed",
      "Clunking over bumps or when turning",
      "Uneven or accelerated tire wear",
      "A vehicle that feels looser or less stable than usual",
    ],
    whatsIncluded: [
      "Inspection of wheel bearings, ball joints, and related suspension components",
      "Wheel bearing or suspension part replacement on-site when possible",
      "A check for related wear that could cause the same symptom",
      "A test drive to confirm the noise or feel is resolved",
    ],
    whyMobile:
      "Suspension and bearing noises are easy to put off — until they aren't. We make it easy to get it checked without rearranging your whole day.",
    faqs: [
      {
        q: "How do you know if it's a wheel bearing and not something else?",
        a: "Wheel bearing noise typically changes with vehicle speed and sometimes with steering direction. We isolate the source with a hands-on inspection rather than guessing.",
      },
      {
        q: "Is this something that needs immediate attention?",
        a: "It depends on severity. A bearing that's failed badly can affect steering and safety, so we'll give you an honest read on urgency after inspecting it.",
      },
    ],
    related: ["brake-repair", "mobile-diagnostics", "emergency-roadside"],
  },
  {
    slug: "cooling-system-repair",
    name: "Water Pump, Thermostat & Cooling System Repair",
    shortName: "Cooling System",
    group: "cooling",
    tagline: "Overheating or a coolant leak? We track down the cause before you're stuck on the shoulder.",
    intro:
      "An overheating engine can turn into a much bigger repair if it's ignored. We inspect the cooling system — water pump, thermostat, hoses, and radiator — and address the actual cause.",
    symptoms: [
      "The temperature gauge creeping up or into the red",
      "Steam from under the hood",
      "Coolant spots under the vehicle, or a low coolant warning",
      "A sweet smell inside or outside the car",
    ],
    whatsIncluded: [
      "Cooling system inspection: water pump, thermostat, hoses, radiator",
      "Leak detection to find the actual source",
      "Water pump, thermostat, or hose replacement on-site when possible",
      "A coolant top-off and system check after the repair",
    ],
    whyMobile:
      "An overheating vehicle shouldn't keep being driven. We come to you so the car doesn't have to make it to a shop under its own power.",
    faqs: [
      {
        q: "Can I keep driving if my car is overheating?",
        a: "We'd recommend pulling over and shutting the engine off as soon as it's safe. Continuing to drive an overheating engine risks much more expensive damage.",
      },
      {
        q: "Is it always the water pump if the car overheats?",
        a: "No — thermostats, hoses, radiators, and leaks can all cause overheating. We inspect the whole system to find the actual cause before recommending a repair.",
      },
    ],
    related: ["emergency-roadside", "mobile-diagnostics", "brake-repair"],
  },
  {
    slug: "emergency-roadside",
    name: "Emergency Roadside Assistance",
    shortName: "Roadside Assistance",
    group: "emergency",
    tagline: "Stranded now? We come to your exact location and help you get moving again.",
    intro:
      "Whether you're on the shoulder, in a parking lot, or stuck at home before work, roadside breakdowns don't wait for a convenient time. We come directly to you.",
    symptoms: [
      "The car won't start and you need help right where you are",
      "You're stranded on the roadside or highway shoulder",
      "You're traveling through the area and need a repair to get back on the road",
      "You're not sure what's wrong, only that the car isn't moving",
    ],
    whatsIncluded: [
      "On-site assessment of what's keeping the vehicle from running",
      "Common roadside fixes: batteries, starters, alternators, and more",
      "An honest read on whether the issue can be resolved on the spot or needs a shop",
      "Clear communication throughout so you're not left guessing",
    ],
    whyMobile:
      "This is the core of what we do — meeting you where you are, whether that's your driveway, your workplace, or the side of the road.",
    faqs: [
      {
        q: "How fast can you get to me?",
        a: "Response time depends on our current location and how busy we are. Call us and we'll give you an honest estimate rather than a number we can't back up.",
      },
      {
        q: "What if you can't fix it on the roadside?",
        a: "If a repair needs shop equipment or a part we don't have on hand, we'll tell you directly and help you figure out the next step, rather than leaving you without an answer.",
      },
    ],
    related: ["mobile-diagnostics", "battery-replacement", "cooling-system-repair"],
  },
];

export const SERVICE_GROUP_LABELS: Record<ServiceGroup, string> = {
  diagnostic: "Diagnostics",
  electrical: "Electrical & Starting",
  "brakes-suspension": "Brakes & Suspension",
  cooling: "Cooling System",
  emergency: "Emergency Roadside",
};

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Contact us",
    text: "Call, text, or send a quick service request — whichever is easiest.",
  },
  {
    step: 2,
    title: "Tell us what's going on",
    text: "Describe your vehicle and what you're noticing. We'll ask a few questions to get the full picture.",
  },
  {
    step: 3,
    title: "We come to your location",
    text: "Home, work, or the roadside — we bring the repair to you instead of the other way around.",
  },
  {
    step: 4,
    title: "Diagnose and repair on-site",
    text: "Most common issues are handled during the same visit. If a job needs shop equipment, we'll tell you honestly.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "We Come to You",
    text: "No towing, no waiting room. Service at your home, workplace, or roadside location.",
  },
  {
    title: "Honest Communication",
    text: "Clear explanations of what's wrong and what it takes to fix it — no pressure, no runaround.",
  },
  {
    title: "Skilled Diagnostics",
    text: "We test before we replace, so you're not paying for parts you don't need.",
  },
  {
    title: "Fair, Transparent Pricing",
    text: "You'll know what to expect before work begins.",
  },
  {
    title: "Local & Accountable",
    text: "Based in Mobile, Alabama, serving the community we're part of.",
  },
  {
    title: "Convenient Scheduling",
    text: "Built around your day, not the other way around.",
  },
];

export interface Testimonial {
  name: string;
  context: string;
  text: string;
  isPlaceholder: boolean;
}

// Placeholder testimonials only — replace with real customer reviews before launch.
// Do not treat this content as genuine customer quotes.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Placeholder — replace with a real reviewer name",
    context: "Sample placeholder",
    text: "[Placeholder testimonial. Replace with a real customer quote from a verified Google or Facebook review before launch.]",
    isPlaceholder: true,
  },
  {
    name: "Placeholder — replace with a real reviewer name",
    context: "Sample placeholder",
    text: "[Placeholder testimonial. Replace with a real customer quote from a verified Google or Facebook review before launch.]",
    isPlaceholder: true,
  },
  {
    name: "Placeholder — replace with a real reviewer name",
    context: "Sample placeholder",
    text: "[Placeholder testimonial. Replace with a real customer quote from a verified Google or Facebook review before launch.]",
    isPlaceholder: true,
  },
];

// Common themes drawn from public review snapshots — phrasing only, not direct quotes.
export const REVIEW_THEMES = [
  "Fast arrival",
  "On-site convenience",
  "Fair pricing",
  "Helpful diagnostics",
  "Friendly service",
];

export interface FaqEntry {
  q: string;
  a: string;
}

export const GENERAL_FAQS: FaqEntry[] = [
  {
    q: "What happens when I call?",
    a: "We'll ask about your vehicle and what it's doing, give you an honest sense of timing, and let you know what to expect before we head your way.",
  },
  {
    q: "How fast can you get here?",
    a: "It depends on our location and current jobs. We'd rather give you an honest estimate on the phone than a number we can't keep.",
  },
  {
    q: "Do you give estimates before starting work?",
    a: "Yes. We'll walk you through what we find and what it will take to fix before any repair begins.",
  },
  {
    q: "What if the repair needs a shop?",
    a: "Some jobs need equipment or parts we don't carry on the truck. If that's the case, we'll tell you directly and help you understand next steps.",
  },
  {
    q: "Do you serve areas outside Mobile?",
    a: "We're based in Mobile, Alabama and serve surrounding areas depending on the job and location. Call us to confirm availability for your address.",
  },
];

export interface ServiceArea {
  name: string;
  note: string;
}

// Confirmed home base plus commonly nearby Mobile-area communities.
// These are listed as areas we may be able to reach, not a guaranteed
// service commitment — always confirm availability by phone.
export const SERVICE_AREAS: ServiceArea[] = [
  { name: "Mobile", note: "Our home base." },
  { name: "Prichard", note: "Nearby — call to confirm availability." },
  { name: "Chickasaw", note: "Nearby — call to confirm availability." },
  { name: "Saraland", note: "Nearby — call to confirm availability." },
  { name: "Tillmans Corner", note: "Nearby — call to confirm availability." },
  { name: "Theodore", note: "Nearby — call to confirm availability." },
  { name: "Daphne", note: "Across the bay — call to confirm availability." },
  { name: "Spanish Fort", note: "Across the bay — call to confirm availability." },
];

export const SITE_URL = "https://www.dtmobilemechanic.com";
