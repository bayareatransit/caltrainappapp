// `description`, `note` and `tag` are jokes, loosely based on what the app does.
// Names, URLs, platforms, `launched` and `quote` are real and checked.
// launched: original US App Store release month (itunes.apple.com/lookup releaseDate).
// quote: the app's own words, verbatim, from its App Store listing or website.
// vibeCoded: only when the developer says so (the submission form asks).
// sameAs: id of another listing that is the same product; we list it twice anyway.
export type App = {
  id: string;
  name: string;
  platform: ("iOS" | "Android" | "Web")[];
  icon: string;
  color: string;
  url: string;
  description: string;
  note: string;
  tag: string;
  launched?: string;
  quote?: string;
  vibeCoded?: boolean;
  sameAs?: string;
};

export const apps: App[] = [
  {
    id: "caltrain-live",
    name: "Caltrain Live",
    platform: ["iOS", "Android"],
    icon: "🚆",
    color: "red",
    url: "https://www.caltrainlive.com/",
    description:
      "Every train on the Peninsula, live. Like a nature documentary where the animals are running late.",
    note: "The Caltrain Live with no dot. The one with the dot is Caltrain Companion. Obviously.",
    tag: "DOT NOT INCLUDED",
    launched: "Jan 2024",
  },
  {
    id: "caltrain-dot-live",
    name: "caltrain.live",
    platform: ["Web"],
    icon: "📍",
    color: "pink",
    url: "https://caltrain.live/",
    description:
      "The website for people who refuse to download an app, run by an app that has taken it personally.",
    note: "Caltrain Live’s name. Caltrain Companion’s app. Identity is a spectrum.",
    tag: "DOT COMPLICATED",
    // Its site describes itself as Caltrain Companion and links to Companion's App Store listing.
    sameAs: "companion",
    quote: "A clearer commute with Caltrain Companion.",
  },
  {
    id: "companion",
    name: "Caltrain Companion",
    platform: ["iOS"],
    icon: "🫂",
    color: "purple",
    url: "https://www.caltraincompanion.com/",
    description:
      "Now tracks whether you tagged your Clipper card, so the anxiety can follow you onto the train.",
    note: "Your closest relationship on the 7:42. Also your closest relationship at caltrain.live.",
    tag: "SO NICE WE LISTED IT TWICE",
    launched: "Nov 2024",
  },
  {
    id: "commuter",
    name: "Caltrain Commuter",
    platform: ["iOS"],
    icon: "💼",
    color: "orange",
    url: "https://apps.apple.com/us/app/caltrain-commuter/id6451088085",
    description:
      "Shows whether your delay is getting worse, so you can be disappointed with real-time precision.",
    note: "Has a job. Has a schedule. Has concerns.",
    tag: "SYNERGY READY",
    launched: "May 2024",
    quote: "The essential app for Caltrain",
  },
  {
    id: "plus",
    name: "Caltrain+",
    platform: ["iOS"],
    icon: "➕",
    color: "blue",
    url: "https://apps.apple.com/us/app/caltrain/id1570049004",
    description:
      "Gets you from Station A to Station B. Station C is on the roadmap, pending a Series A.",
    note: "Caltrain, but with a little more Caltrain.",
    tag: "PLUS WHAT?",
    launched: "Jun 2021",
  },
  {
    id: "dude",
    name: "DudeWhereIsMyCaltrain",
    platform: ["iOS"],
    icon: "🤷",
    color: "green",
    url: "https://apps.apple.com/us/app/dudewhereismycaltrain/id6754823604",
    description:
      "Live countdowns and on-time stats, so you know exactly how betrayed to feel.",
    note: "Finally, a product name that is also the user research.",
    tag: "ASKING THE BIG QUESTIONS",
    launched: "Nov 2025",
    quote: "Know exactly when to leave.",
  },
  {
    id: "my-caltrain",
    name: "My Caltrain: Live Times",
    platform: ["iOS"],
    icon: "❤️",
    color: "pink",
    url: "https://apps.apple.com/us/app/my-caltrain-live-times/id6824313951",
    description:
      "Lock Screen countdowns, so you can start panicking before you even unlock your phone.",
    note: "Not your Caltrain. My Caltrain. Please respect that.",
    tag: "MAIN CHARACTER",
    launched: "Nov 2026",
  },
  {
    id: "delayta",
    name: "Delayta",
    platform: ["iOS"],
    icon: "⏳",
    color: "purple",
    url: "https://apps.apple.com/us/app/delayta-caltrain-tracker/id6759898309",
    description:
      "Warns you when a Giants game is about to fill your train with foam fingers. Also does ferries, somehow.",
    note: "Turning delays into a personal brand.",
    tag: "TIME IS A CONSTRUCT",
    launched: "Mar 2026",
    quote: "Green means go. Yellow means hustle. Red means run.",
  },
  {
    id: "live-map",
    name: "Live Caltrain Map: GPS Tracker",
    platform: ["iOS"],
    icon: "🗺️",
    color: "green",
    url: "https://apps.apple.com/us/app/live-caltrain-map-gps-tracker/id6471891121",
    description:
      "Watch a tiny train icon crawl toward Gilroy. For people who find aquariums too fast-paced.",
    note: "Yet another Caltrain app with ‘Live’ in the name. Each one is a different amount of live.",
    tag: "LIVE, AGAIN",
    launched: "Nov 2023",
    // App Store description
    quote: "Schedules are just estimates. A live map is the truth.",
  },
  {
    id: "calrun",
    name: "CalRun",
    platform: ["iOS"],
    icon: "🏃",
    color: "orange",
    url: "https://apps.apple.com/us/app/calrun/id6759998408",
    description:
      "Color-codes Local, Limited and Express, because your commute deserved a highlighter.",
    // Its App Store description calls it a "commute companion".
    note: "Calls itself a ‘commute companion.’ We already have one of those. Twice.",
    tag: "CARDIO INCLUDED",
    launched: "May 2026",
  },
];

// Apps that used to serve Caltrain riders and are gone. Each was checked as
// absent from the US App Store via itunes.apple.com/lookup on December 3, 2026.
export const retiredApps = [
  {
    name: "Caltrain Mobile",
    status: "Out of service since Oct 31, 2025",
    // Caltrain retired its own app ahead of Next Generation Clipper
    // (caltrain.com/caltrain-mobile-app-retirement-faq).
    quip: "The official one. Retired while the unofficial ones kept running. The trains outlived it.",
  },
  {
    name: "CaltrainMe",
    status: "Missing from the App Store as of Dec 3, 2026",
    quip: "Left the App Store and took the ‘Me’ with it.",
  },
  {
    name: "Caltrain Timetable",
    status: "Missing from the App Store as of Dec 3, 2026",
    quip: "A timetable that eventually ran out of time.",
  },
];
