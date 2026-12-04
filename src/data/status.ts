// Everything on /status/ is a joke. Uptime bars are generated at build time
// from these rates, seeded by the component name, so every build matches.
export type Health = "operational" | "degraded" | "outage" | "elsewhere" | "promised";

export type Component = {
  name: string;
  quip: string;
  status: Health;
  degraded?: number; // share of days shown as degraded
  outage?: number; // share of days shown as an outage
};

export const components: Component[] = [
  {
    name: "Caltrain Red (#E31837)",
    quip: "Holding at full saturation. Engineers advise against looking directly at it.",
    status: "operational",
  },
  {
    name: "Gradient Text",
    quip: "Applied to every heading, as required by brand guidelines we wrote this morning.",
    status: "operational",
    degraded: 0.02,
  },
  {
    name: "Glow Orbs",
    quip: "Floating aimlessly, exactly as designed.",
    status: "operational",
    degraded: 0.01,
  },
  {
    name: "Pill Badges",
    quip: "Pill-shaped. Contain no medicine.",
    status: "operational",
  },
  {
    name: "App Count",
    quip: "Includes Caltrain Companion twice. Auditors are holding on the platform.",
    status: "degraded",
    degraded: 0.35,
  },
  {
    name: "The Dot in caltrain.live",
    quip: "Present. Causing confusion at the intended rate.",
    status: "operational",
  },
  {
    name: "RailGPT",
    quip: "Confidently wrong in under 100 milliseconds.",
    status: "degraded",
    degraded: 0.3,
    outage: 0.08,
  },
  {
    name: "Testimonial Templates",
    quip: "{{first_name}} has still not been filled in. Escalated to {{manager}}.",
    status: "degraded",
    degraded: 0.2,
  },
  {
    name: "Northbound Vibes",
    quip: "Immaculate. Arriving in San Francisco ahead of schedule.",
    status: "operational",
  },
  {
    name: "Southbound Vibes",
    quip: "Single-tracking through a pivot. Expect minor existential delays.",
    status: "degraded",
    degraded: 0.25,
    outage: 0.03,
  },
  {
    name: "Bike Car Capacity",
    quip: "Full. It has always been full. It will be full when you get there.",
    status: "outage",
    degraded: 0.25,
    outage: 0.7,
  },
  {
    name: "Quiet Car",
    quip: "All quiet on the quiet car front, because there is no quiet car. Promised for years, it has achieved perfect silence by never shipping.",
    status: "promised",
  },
  {
    name: "Clipper Tap",
    quip: "First beep confirmed. Second beep under investigation.",
    status: "operational",
    degraded: 0.04,
  },
  {
    name: "Actual Trains",
    quip: "Run by Caltrain. We have never been in charge of a train and we are not starting now.",
    status: "elsewhere",
  },
];

export const maintenance = {
  title: "Weekend track work on the gradients",
  body: "Saturday 10 pm to Monday 5 am, some gradients will be replaced by flat colors. Bustitution is in effect: affected headings will be served by a shuttle font.",
};

export const incidents = [
  {
    date: "Dec 4, 2026",
    title: "Quiet car still coming soon",
    body: "A rider asked when the quiet car would arrive. The answer was “soon,” as it has been for years. The request has been moved to the backlog, the quietest car we have. Please keep your voice down; the project is sleeping.",
    resolution: "Still promised",
  },
  {
    date: "Dec 3, 2026",
    title: "Caltrain Companion detected twice",
    body: "Monitoring noticed that caltrain.live and Caltrain Companion are the same app. Root cause: caltrain.live. The duplicate has been reclassified as growth.",
    resolution: "Won’t fix",
  },
  {
    date: "Dec 3, 2026",
    title: "Three apps missing",
    body: "A search party was sent to the App Store and came back with a 404. A memorial has been put up near the bottom of the homepage.",
    resolution: "Memorialized",
  },
  {
    date: "Dec 3, 2026",
    title: "App descriptions stopped being accurate",
    body: "Following a product decision, descriptions now put comedy first. Facts have been moved to a less prominent location.",
    resolution: "By design",
  },
  {
    date: "Dec 3, 2026",
    title: "Status page launched",
    body: "Monitoring began. The status page immediately became its own most-viewed incident.",
    resolution: "Ongoing",
  },
  {
    date: "Dec 2, 2026",
    title: "Zero incidents",
    body: "The site had zero apps, zero jokes and 100% uptime. Leadership still talks about it.",
    resolution: "Golden age",
  },
];
