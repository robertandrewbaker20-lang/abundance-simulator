export type TrailId = "hard" | "kids" | "mind" | "home";

export type MaturityId = "scaling" | "early" | "pilot" | "lab";

export type ExploreLink = { label: string; href: string };

export const TRAILS: { id: TrailId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "hard", label: "Hard Data" },
  { id: "kids", label: "Kids & Future" },
  { id: "mind", label: "Blow My Mind" },
  { id: "home", label: "Practical Homeowner" },
];

export const MATURITY: Record<MaturityId, string> = {
  scaling: "Scaling",
  early: "Early Commercial",
  pilot: "Pilot",
  lab: "Lab Demo → Pilot",
};

export type BuilderCard = {
  id: string;
  title: string;
  maturity?: MaturityId;
  what?: string;
  stands: string;
  caveat: string;
  why?: string;
  links: ExploreLink[];
  trails: TrailId[];
};

export type BuilderGroup = {
  title: string;
  intro?: string;
  cards: BuilderCard[];
};

export const BUILDER_INTRO =
  "Three things feed into the price of much of what a family buys: how we move, how we make and store electricity, and how we do physical work. Housing is the big exception, and it is the largest item in the household basket used here. Here is where each of those stands in 2026, and what still has to improve.";

export const BUILDER_GROUPS: BuilderGroup[] = [
  {
    title: "Self-driving cars",
    cards: [
      {
        id: "cybercab",
        title: "Tesla FSD and Cybercab",
        maturity: "pilot",
        what: "Tesla teaches its cars to drive using cameras and software trained on billions of miles of customer driving. Full Self-Driving (Supervised) still needs an alert human behind the wheel. The Cybercab is a two-seat robotaxi with no steering wheel or pedals.",
        stands:
          "Reuters reported on Sept 3, 2026, that Tesla said it was offering Cybercab rides in limited areas of Austin. The cars have no steering wheel or pedals. Tesla's own pages describe Robotaxi and Full Self-Driving (Supervised).",
        caveat:
          "Tesla's safety numbers are self-published and not independently audited. NHTSA opened Audit Query AQ26002 on Sept 3, 2026, to examine how Tesla certified the Cybercab.",
        why: "Transportation is the second-biggest household expense. AAA puts the cost of owning a new car at $12,863 a year in 2026. Cheap driverless rides could someday let a family drop a second car.",
        links: [
          { label: "Tesla Robotaxi", href: "https://www.tesla.com/robotaxi" },
          { label: "Tesla FSD", href: "https://www.tesla.com/fsd" },
          {
            label: "Reuters, Sept 3, 2026",
            href: "https://www.reuters.com/business/autos-transportation/teslas-cybercab-event-set-thursday-with-few-details-2026-09-03/",
          },
          {
            label: "NHTSA Audit Query AQ26002",
            href: "https://www.nhtsa.gov/press-releases/investigation-tesla-cybercab-self-certification",
          },
        ],
        trails: ["mind"],
      },
      {
        id: "waymo",
        title: "Waymo",
        maturity: "early",
        what: "Waymo runs fully driverless ride-hailing with cameras, radar, lidar, and detailed maps. There is no human driver inside.",
        stands:
          "Waymo runs paid driverless rides in 15 U.S. metros and passed 500,000 paid rides a week in spring 2026. On Dec 16, 2026, Waymo reported 339 million fully autonomous miles through September 2026, with 95% fewer serious-injury-or-worse crashes and 84% fewer injury crashes than human drivers on the same roads.",
        caveat: "Waymo still has to bring vehicle costs down and prove it can make money.",
        why: "A paid driverless service that already runs in many cities is the grounded comparison for a family that is tired of owning a second car.",
        links: [
          { label: "Waymo", href: "https://waymo.com/" },
          { label: "Waymo safety update, Dec 2026", href: "https://waymo.com/blog/shorts/dec2026safetyhub/" },
        ],
        trails: ["hard"],
      },
    ],
  },
  {
    title: "Solar and grid batteries",
    cards: [
      {
        id: "utility-solar",
        title: "Utility-scale solar",
        maturity: "scaling",
        what: "Big solar farms that feed power straight into the grid, much more cheaply than rooftop panels.",
        stands:
          "The U.S. passed 300 GW of solar in Q3 2026 (310.3 GW). In the first nine months of 2026, solar (46%) and batteries (31%) made up about 76% of new U.S. power capacity. Lazard's July 2026 report finds utility solar is still among the cheapest ways to build new power.",
        caveat:
          "The biggest bottleneck is grid hookups, not panels. About 2,061 GW of proposed power and storage was waiting in line to connect at the end of 2025, and the median project built in 2025 waited 61 months.",
        why: "Cheaper wholesale power is what would make heating, cooling, and charging feel ordinary instead of a bill to watch.",
        links: [
          { label: "SEIA, U.S. Solar Market Insight", href: "https://seia.org/research-resources/us-solar-market-insight/" },
          {
            label: "Lazard, LCOE+",
            href: "https://www.lazard.com/research-insights/financial-advisory/levelized-cost-of-energyplus-lcoeplus",
          },
        ],
        trails: ["hard", "home"],
      },
      {
        id: "megapack",
        title: "Tesla Megapack",
        maturity: "scaling",
        what: "Shipping-container-sized lithium batteries that store cheap midday solar power and release it in the evening peak.",
        stands:
          "Tesla reports 46.7 GWh of storage deployed in 2025 and 36.0 GWh in the first three quarters of 2026. A new Megapack factory near Houston is reported to have started production in Q3 2026.",
        caveat: "Storage prices are falling fast. Tesla's energy revenue is reported to have fallen 16% year over year in Q3 2026.",
        why: "Evening power from midday sun is what lets a high-solar grid still run the house after dinner.",
        links: [
          { label: "Tesla Megapack", href: "https://www.tesla.com/megapack" },
          { label: "Tesla Q3 2026 Update", href: "https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf" },
        ],
        trails: ["home"],
      },
      {
        id: "eose",
        title: "Eos Energy (EOSE)",
        maturity: "early",
        what: "A U.S. maker of water-based zinc batteries that don't catch fire. They are built for longer 4-to-16-hour storage and a 25-year life.",
        stands:
          "Eos reported $82.7 million in Q3 2026 revenue (up 171% year over year) and a $765 million backlog. It has a 10 MW / 100 MWh deal with MN8 Energy and Google for Google data centers in West Virginia.",
        caveat:
          "Eos is still reported to be losing money on each battery it sells (about -53% gross margin in Q3 2026), though the company says margins keep improving.",
        why: "A battery that can cover a long evening, and does not burn, is one path to keeping the lights on without a gas plant.",
        links: [
          { label: "Eos technology", href: "https://www.eose.com/technology/" },
          {
            label: "Eos Q3 2026 release",
            href: "https://investors.eose.com/news-releases/news-release-details/eos-energy-enterprises-reports-third-quarter-2026-revenue-827",
          },
        ],
        trails: ["hard", "home"],
      },
      {
        id: "form",
        title: "Form Energy",
        maturity: "pilot",
        what: "Batteries that store power by rusting iron and release it by reversing that reaction. They can run for up to 100 hours, about four days, which covers a multi-day cloudy stretch.",
        stands:
          "Form raised $750 million in August 2026 to scale its factory in Weirton, West Virginia. In February 2026, Xcel Energy announced a 300 MW / 30 GWh iron-air system for a new Google data center in Minnesota, with deliveries targeted for 2028 and subject to state approval.",
        caveat:
          "Iron-air batteries lose more energy in each cycle than lithium, so they work alongside short-duration batteries rather than replacing them. Big deliveries ramp in 2027–2028.",
        why: "Four days of stored power is the piece that would make a cloudy week feel like any other week.",
        links: [
          {
            label: "Form Energy Series G",
            href: "https://formenergy.com/form-energy-secures-750m-in-series-g-financing/",
          },
          {
            label: "Xcel Energy and Google",
            href: "https://investors.xcelenergy.com/news-events/news-releases/news-details/2026/Xcel-Energy-to-Power-New-Google-Data-Center-in-Minnesota/default.aspx",
          },
        ],
        trails: ["home"],
      },
    ],
  },
  {
    title: "U.S. humanoid robots",
    intro: "Humanoid robots are moving out of labs and onto factory floors. None are ready to run a household yet.",
    cards: [
      {
        id: "optimus",
        title: "Tesla Optimus",
        maturity: "lab",
        stands:
          "Tesla is reported to have ended Model S/X production in Fremont and turned that space into its first Optimus line. The Q3 2026 update is reported to call Optimus production an early ramp, with the first production-quality robots built, while the Texas Optimus factory is still under construction. Outside sales are targeted for around the end of 2027.",
        caveat: "Tesla hasn't published unit counts, specs, or prices.",
        why: "A home robot is the family hope. This card is the factory version, not something you can buy.",
        links: [
          { label: "Tesla Q3 2026 Update", href: "https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf" },
          { label: "Tesla AI", href: "https://www.tesla.com/AI" },
        ],
        trails: ["mind"],
      },
      {
        id: "figure",
        title: "Figure AI",
        maturity: "pilot",
        what: "Figure builds humanoid robots and the Helix model that tells them what to do.",
        stands:
          "Figure 02 helped build 30,000 cars at BMW Spartanburg in 2025. Figure 03 started work in BMW's Hall 52 on June 30, 2026. In 30 homes it had never seen, the robot finished 56% of chore attempts. The same model without Figure's pretraining finished 9%.",
        caveat: "Figure itself says general home robots are not solved yet. 56% is a real jump, and it is far from safe and reliable.",
        why: "Household chores are the use a family would notice, and the home tests show how far that still is.",
        links: [
          { label: "Figure 03 at BMW", href: "https://www.figure.ai/news/f-03-at-bmw" },
          {
            label: "Helix 2.5 in 30 homes",
            href: "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization",
          },
        ],
        trails: ["mind"],
      },
      {
        id: "agility",
        title: "Agility Robotics (Digit)",
        maturity: "early",
        what: "Digit is a two-legged robot built to move totes in warehouses.",
        stands:
          "Agility became a public company (Nasdaq: AGLT) in November 2026. Its Digit robots have moved more than 100,000 totes for GXO in Georgia, and it signed eight new facility deployments in 2026.",
        caveat: "The next model, Digit 5, is aimed at late 2027.",
        why: "CareScout's 2025 survey puts full-time in-home caregiving at a median of about $80,080 a year. Safe, affordable robot helpers could someday help older parents stay home. Digit is a warehouse robot, not that helper yet.",
        links: [
          {
            label: "Agility commercial update, Dec 16, 2026",
            href: "https://www.agilityrobotics.com/content/agility-robotics-highlights-growing-commercial-momentum-and-advances-in-physical-ai",
          },
        ],
        trails: [],
      },
      {
        id: "atlas",
        title: "Boston Dynamics Atlas",
        maturity: "pilot",
        what: "Atlas is Boston Dynamics' electric humanoid robot, aimed at industrial work rather than the home.",
        stands:
          "Boston Dynamics unveiled the new Atlas at CES on January 5, 2026, and said 2026 deployments were committed with Hyundai and Google DeepMind. On September 21, 2026, it opened a Robotics Metaplant Application Center where Atlas is trained for manufacturing tasks such as parts sequencing.",
        caveat: "Boston Dynamics describes Atlas as an industrial humanoid in training. This is not a household robot, and the pages do not show commercial scale yet.",
        why: "A factory humanoid is one path for physical work. It is a different product from a robot that could help at home.",
        links: [
          {
            label: "Boston Dynamics, new Atlas",
            href: "https://bostondynamics.com/blog/boston-dynamics-unveils-new-atlas-robot-to-revolutionize-industry/",
          },
          {
            label: "Boston Dynamics application center",
            href: "https://bostondynamics.com/news/boston-dynamics-opens-robotics-metaplant-application-center-to-train-humanoid-robots-for-manufacturing-tasks/",
          },
        ],
        trails: ["mind"],
      },
    ],
  },
  {
    title: "Health and medical AI",
    intro: "These links are the checked public sources for spending, cleared devices, and rural care. They are not a promise that bills fall on their own.",
    cards: [
      {
        id: "fda-devices",
        title: "FDA list of Super Intelligence-enabled medical devices",
        maturity: "early",
        stands:
          "The FDA lists 1,614 Super Intelligence/AI-enabled medical devices through June 2026. 76.2% are radiology devices, and 96.2% were cleared via 510(k).",
        caveat: "Clinical validation, regulatory review, and scarce reimbursement codes still slow rural clinic adoption.",
        links: [
          {
            label: "FDA device list",
            href: "https://www.fda.gov/medical-devices/super-intelligence-enabled-medical-devices/list-super-intelligence-enabled-medical-devices",
          },
        ],
        trails: ["hard"],
      },
      {
        id: "kff-spending",
        title: "Peterson-KFF Health System Tracker",
        stands: "A public tracker of U.S. health spending compared with other countries.",
        caveat: "National spending totals do not say what one household pays.",
        links: [
          {
            label: "Health spending comparison",
            href: "https://www.healthsystemtracker.org/spending/health-spending-u-s-compare-countries/",
          },
        ],
        trails: ["hard"],
      },
      {
        id: "chartis-rural",
        title: "Chartis 2026 Rural Health State of the State",
        stands: "Chartis's 2026 state-by-state look at rural health.",
        caveat: "Rural access still depends on local hospitals, clinics, and staffing, not only on software.",
        links: [
          {
            label: "Chartis 2026 rural health",
            href: "https://www.chartis.com/insights/2026-rural-health-state-state",
          },
        ],
        trails: ["hard"],
      },
    ],
  },
];

export type ReadCard = {
  id: string;
  title: string;
  meta: string;
  why: string;
  links: ExploreLink[];
  trails: TrailId[];
};

export const BOOKS: ReadCard[] = [
  {
    id: "diamandis",
    title: "Abundance: The Future Is Better Than You Think",
    meta: "Peter H. Diamandis & Steven Kotler · 2012",
    why: "The best first Diamandis book: how falling technology costs can meet basic needs.",
    links: [{ label: "Peter Diamandis", href: "https://www.diamandis.com/abundance" }],
    trails: ["mind"],
  },
  {
    id: "mostaque",
    title: "The Last Economy",
    meta: "Emad Mostaque · 2025",
    why: "Free to read online. Why economies built on scarcity struggle when intelligence becomes abundant.",
    links: [{ label: "Read it free", href: "https://ii.inc/the-last-economy" }],
    trails: ["mind"],
  },
  {
    id: "klein",
    title: "Abundance",
    meta: "Ezra Klein & Derek Thompson · 2025",
    why: "Why America struggles to build housing, clean energy, and transit, and how rules get in the way.",
    links: [
      {
        label: "Simon & Schuster",
        href: "https://www.simonandschuster.com/books/Abundance/Ezra-Klein/9781668023488",
      },
    ],
    trails: [],
  },
  {
    id: "ritchie-book",
    title: "Not the End of the World",
    meta: "Hannah Ritchie · 2024",
    why: "Clear charts showing practical progress on clean energy and the environment.",
    links: [
      {
        label: "Hachette",
        href: "https://www.hachettebookgroup.com/titles/hannah-ritchie/not-the-end-of-the-world/9780316536752/",
      },
    ],
    trails: ["hard"],
  },
  {
    id: "mollick-book",
    title: "Co-Intelligence",
    meta: "Ethan Mollick · 2024",
    why: "A plain guide to using AI as a coworker, tutor, and coach.",
    links: [
      {
        label: "Penguin Random House",
        href: "https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/",
      },
    ],
    trails: ["kids"],
  },
  {
    id: "smil",
    title: "How the World Really Works",
    meta: "Vaclav Smil · 2022",
    why: "The skeptic's anchor: the real energy and materials behind steel, fertilizer, and food.",
    links: [
      {
        label: "Penguin Random House",
        href: "https://www.penguinrandomhouse.com/books/666342/how-the-world-really-works-by-vaclav-smil/",
      },
    ],
    trails: ["hard"],
  },
];

export const HEALTH_READS: ReadCard[] = [
  {
    id: "mit-sloan-health",
    title: "Why American Healthcare Is Built to Be Expensive",
    meta: "MIT Sloan Health Systems Initiative",
    why: "A plain explanation of why U.S. care costs stay high even when a tool gets cheaper.",
    links: [
      {
        label: "MIT Sloan",
        href: "https://mitsloan.mit.edu/centers-initiatives/hsi/why-american-healthcare-built-to-be-expensive",
      },
    ],
    trails: ["hard"],
  },
  {
    id: "topol",
    title: "Ground Truths",
    meta: "Eric Topol",
    why: "A physician's running notes on medical AI, evidence, and what is still unproven.",
    links: [{ label: "Eric Topol", href: "https://erictopol.substack.com/" }],
    trails: ["mind"],
  },
  {
    id: "nejm-ai",
    title: "NEJM AI Grand Rounds",
    meta: "Podcast",
    why: "Clinicians and researchers talking through medical AI in practice.",
    links: [
      {
        label: "Apple Podcasts",
        href: "https://podcasts.apple.com/us/podcast/nejm-ai-grand-rounds/id1657518313",
      },
    ],
    trails: ["hard"],
  },
  {
    id: "mukherjee",
    title: "How AI Will Revolutionize Medicine",
    meta: "GZERO World · Siddhartha Mukherjee",
    why: "A conversation on where AI could change diagnosis and care, and where medicine stays human.",
    links: [
      {
        label: "GZERO World",
        href: "https://www.gzeromedia.com/podcast/gzero-world-podcast/how-ai-will-revolutionize-medicine-with-siddhartha-mukherjee",
      },
    ],
    trails: ["mind"],
  },
  {
    id: "amodei",
    title: "Machines of Loving Grace",
    meta: "Dario Amodei",
    why: "An essay on what powerful AI might do for biology and medicine if the hard problems give way.",
    links: [{ label: "Read the essay", href: "https://darioamodei.com/essay/machines-of-loving-grace" }],
    trails: ["mind"],
  },
];

export const CREATORS: ReadCard[] = [
  {
    id: "farzad",
    title: "Farzad Mesbahi",
    meta: "Tesla, AI, robots, and abundance, explained simply",
    why: "A plain-language tour of the companies and machines in the rest of this shelf.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@FARZAD-FM" },
      { label: "X", href: "https://x.com/farzyness" },
    ],
    trails: ["home"],
  },
  {
    id: "cleo",
    title: "Cleo Abram",
    meta: "Huge If True: optimistic visits to labs and factories",
    why: "Science and technology, shown in the places where the work actually happens.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/cleoabram" },
      { label: "X", href: "https://x.com/cleoabram" },
    ],
    trails: ["kids"],
  },
  {
    id: "ferrell",
    title: "Matt Ferrell",
    meta: "Undecided: solar, home and grid batteries, heat pumps",
    why: "The practical hardware a house can use, explained without the sales pitch.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@UndecidedTechnology" },
      { label: "X", href: "https://x.com/mattferrell" },
    ],
    trails: ["home"],
  },
  {
    id: "giesige",
    title: "Jordan Giesige",
    meta: "The Limiting Factor: batteries, storage, and hardware bottlenecks",
    why: "Where the materials and factories, not the slogans, set the pace.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@thelimitingfactor" },
      { label: "X", href: "https://x.com/LimitingThe" },
    ],
    trails: ["hard"],
  },
  {
    id: "chuck",
    title: "Chuck Cook",
    meta: "Hands-on self-driving testing",
    why: "A driver who films the software on real roads instead of reading the press release.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/c/chuckcook/about" },
      { label: "X", href: "https://x.com/ChuckCook" },
    ],
    trails: [],
  },
  {
    id: "ritchie",
    title: "Hannah Ritchie",
    meta: "Energy, climate, and progress data",
    why: "Charts first. The environmental story, with the numbers attached.",
    links: [
      { label: "Website", href: "https://hannahritchie.com/" },
      { label: "X", href: "https://x.com/_HannahRitchie" },
    ],
    trails: ["hard"],
  },
  {
    id: "mollick",
    title: "Ethan Mollick",
    meta: "Practical AI at work, school, and home",
    why: "How to use the tools already on the desk, including as a tutor.",
    links: [
      { label: "One Useful Thing", href: "https://www.oneusefulthing.org/" },
      { label: "X", href: "https://x.com/emollick" },
    ],
    trails: ["kids"],
  },
];

export type FictionCard = {
  id: string;
  title: string;
  meta: string;
  world: string;
  question: string;
  links: ExploreLink[];
  trails: TrailId[];
};

export const FICTION: FictionCard[] = [
  {
    id: "player",
    title: "The Player of Games",
    meta: "Iain M. Banks · 1988 · Culture series, best starting point",
    world: "Superintelligent AIs run a civilization where money, poverty, and forced work are gone.",
    question: "When nobody has to struggle to survive, where do ambition and purpose go?",
    links: [
      {
        label: "Hachette",
        href: "https://www.hachettebookgroup.com/titles/iain-m-banks/the-player-of-games/9780316005401/",
      },
    ],
    trails: ["mind"],
  },
  {
    id: "accelerando",
    title: "Accelerando",
    meta: "Charles Stross · 2005",
    world: "Three generations of one family live through a runaway technological singularity.",
    question: "If machines invent and trade faster than people can follow, how do ordinary people stay relevant?",
    links: [
      {
        label: "Penguin Random House",
        href: "https://www.penguinrandomhouse.com/books/294259/accelerando-by-charles-stross/",
      },
    ],
    trails: ["mind"],
  },
  {
    id: "diamond",
    title: "The Diamond Age",
    meta: "Neal Stephenson · 1995",
    world: "Nanotech makes basic goods cheap public utilities, and an AI book raises a neglected girl.",
    question: "When goods and AI tutoring are nearly free, why do care and culture still decide who thrives?",
    links: [
      {
        label: "Penguin Random House",
        href: "https://www.penguinrandomhouse.com/books/172835/the-diamond-age-by-neal-stephenson/",
      },
    ],
    trails: ["kids"],
  },
  {
    id: "psalm",
    title: "A Psalm for the Wild-Built",
    meta: "Becky Chambers · 2021",
    world: "A gentle, solar-powered world where robots left for the wilderness and one comes back to check on people.",
    question: "Once comfort is achieved, what do people still need?",
    links: [
      {
        label: "Apple Books",
        href: "https://books.apple.com/us/book/a-psalm-for-the-wild-built/id1529890691",
      },
    ],
    trails: ["kids"],
  },
  {
    id: "walkaway",
    title: "Walkaway",
    meta: "Cory Doctorow · 2017",
    world: "Ordinary makers use open tools and clean power to build cooperative communities outside the old economy.",
    question: "Is scarcity still a technical problem, or a political choice?",
    links: [{ label: "Cory Doctorow", href: "https://craphound.com/walkaway/" }],
    trails: [],
  },
];

export type DreamCard = {
  id: string;
  title: string;
  dream: string;
  breaks: string;
  trails: TrailId[];
  links?: ExploreLink[];
};

export const DREAM_BANNER =
  "Speculation, labeled as speculation. These cards picture one family's day, 10 to 20 years from now, if energy, intelligence, and physical work became far cheaper. None of it happens automatically. Each card names what has to break first.";

export const DREAMS: DreamCard[] = [
  {
    id: "second-car",
    title: "What if your family didn't need a second car?",
    dream: "A quiet electric pod arrives in two minutes, your teen gets to practice safely, and your aging parent visits friends without driving at night.",
    breaks:
      "Safety rules written for steering wheels and pedals need updating, and driverless fleets must prove they work reliably in snow and rural areas.",
    trails: ["hard"],
  },
  {
    id: "cheap-power",
    title: "What if electricity got so cheap you stopped thinking about the thermostat?",
    dream: "Solar plus layers of batteries make heating, cooling, and EV charging a flat, affordable monthly cost.",
    breaks:
      "The grid hookup line. Lawrence Berkeley National Laboratory’s Queued Up report says that at the end of 2025, over 2,060 GW of generation and storage was still seeking a grid connection, and that the median project built in 2025 had spent more than five years getting there.",
    trails: ["home"],
    links: [{ label: "LBNL Queued Up", href: "https://emp.lbl.gov/queues" }],
  },
  {
    id: "aging",
    title: "What if your parents could age safely at home?",
    dream: "A gentle home robot handles lifting, laundry, meals, and fall checks, while people give the warmth and judgment.",
    breaks:
      "Robots must go from 56% chore success in unfamiliar homes to near-perfect safety around frail people, and there is no finished home-robot safety standard yet.",
    trails: ["home"],
    links: [{ label: "Figure, Helix 2.5 in 30 homes", href: "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization" }],
  },
  {
    id: "tutor",
    title: "What if every child had a patient, world-class tutor?",
    dream: "An AI tutor adapts to how each child learns, and teachers get time back to mentor.",
    breaks: "Turning chatbots that hand out answers into learning coaches, guided by teachers and parents.",
    trails: ["kids"],
  },
  {
    id: "starter-home",
    title: "What if a sturdy starter home cost half as much and went up in weeks?",
    dream: "Factory-built homes bring ownership back within reach for young families.",
    breaks: "Local zoning, fees, and slow permits.",
    trails: ["hard"],
  },
  {
    id: "weekends",
    title: "What if weekends belonged to your family instead of chores?",
    dream: "Dishes, laundry, floors, and yard work happen quietly in the background, so the weekend is less of a second shift.",
    breaks:
      "Robots must become affordable, have dexterous hands, and prove reliable in factories before they become home appliances.",
    trails: ["kids"],
  },
  {
    id: "amodei-dream",
    title: "What if AI compressed a century of medical progress?",
    dream: "Machines of Loving Grace imagines powerful AI speeding up biology and medicine.",
    breaks:
      "The essay is a hope, not a result. Billing, trials, licensing, and hands-on care still decide whether a patient sees the gain.",
    trails: ["mind"],
    links: [{ label: "Machines of Loving Grace", href: "https://darioamodei.com/essay/machines-of-loving-grace" }],
  },
  {
    id: "space-trip",
    title: "What if your eighth grader took a class trip to space?",
    dream: "The permission slip is real. Your kid packs a bag, waves from the window, and comes home talking about the curve of the Earth the way other kids talk about a museum.",
    breaks:
      "NASA’s Artemis flights are test missions and planned landings for trained crews, not a school bus. A class trip still needs a ride that is safe, affordable, and ordinary enough for children.",
    trails: ["kids"],
    links: [{ label: "NASA Artemis", href: "https://www.nasa.gov/humans-in-space/artemis/" }],
  },
  {
    id: "sketch-gift",
    title: "What if a birthday gift could be whatever your kid sketched that morning, made at home?",
    dream: "At breakfast your child draws a crooked little boat. By dinner it sits on the table, solid enough to hold, painted the exact blue they chose.",
    breaks:
      "NIST describes additive manufacturing, or 3D printing, as building a part layer by layer from a digital design. A home machine that turns a child’s sketch into a safe, sturdy gift still has to get cheaper, simpler, and reliable with everyday materials.",
    trails: ["kids"],
    links: [{ label: "NIST on additive manufacturing", href: "https://www.nist.gov/additive-manufacturing/what-additive-manufacturing" }],
  },
  {
    id: "nineties-trail",
    title: "What if your parents were hiking hard trails in their 90s?",
    dream: "Your mother leads the steep part. Your father stops at the overlook, not because his knees gave out, but because the valley is worth the pause. You are the one breathing hard.",
    breaks:
      "The CDC says adults 65 and older still need aerobic, strength, and balance activity, and that some activity is better than none. Hiking hard trails in your 90s is a hope. It still depends on health, balance, and care that today’s routines do not guarantee.",
    trails: ["home"],
    links: [{ label: "CDC older adult activity", href: "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html" }],
  },
  {
    id: "weather-model",
    title: "What if your child's hardest question came with a model they could turn in their hands?",
    dream: "The storm in the science book is suddenly a small turning cloud above the kitchen table. Your child walks around it, asks a better question, and grins when the rain finally falls.",
    breaks:
      "The Department of Energy says its Frontier computer is a national science machine for hard models, not a household toy. A model a child can turn in their hands still has to become cheap, clear, and honest about what it does not know.",
    trails: ["mind"],
    links: [
      {
        label: "DOE on Frontier",
        href: "https://www.energy.gov/science/articles/frontier-doe-supercomputing-launches-exascale-era",
      },
    ],
  },
  {
    id: "kitchen-checkup",
    title: "What if a check-up at the kitchen table caught trouble months early?",
    dream: "Sunday coffee, a quiet test beside the sugar bowl, and a note that says call the doctor this week. No waiting room. No surprise in the spring.",
    breaks:
      "The FDA says home-use tests can detect some conditions when a person has no symptoms, so treatment can start earlier. A kitchen-table check that catches trouble months early still has to be accurate, private, and tied to a clinician who can act on it.",
    trails: ["home"],
    links: [{ label: "FDA home-use tests", href: "https://www.fda.gov/medical-devices/home-use-devices/specific-devices-home-use" }],
  },
  {
    id: "tending-garden",
    title: "What if dinner came from a garden that tended itself?",
    dream: "You come home tired. The tomatoes are already picked, the basil is rinsed, and the garden has watered itself. Dinner starts with what grew ten steps from the door.",
    breaks:
      "USDA researchers are building prototype greenhouse robots that can spot plant trouble and help with harvest. A garden that tends itself for a family dinner still has to work in real weather, real soil, and a real backyard.",
    trails: ["home"],
    links: [
      {
        label: "USDA ARS greenhouse robotics",
        href: "https://www.ars.usda.gov/research/project?accnNo=448737",
      },
    ],
  },
  {
    id: "self-repair",
    title: "What if the house repaired itself before anything leaked?",
    dream: "A hairline crack opens above the window in the night. By morning it has closed. You never hear the drip, and the ceiling stays dry.",
    breaks:
      "Pacific Northwest National Laboratory has shown a self-healing cement that sealed small cracks in the lab. A house that repairs itself before a leak still needs materials that work in walls, roofs, and weather, and a way to notice trouble the material cannot fix.",
    trails: ["home"],
    links: [
      {
        label: "PNNL self-healing cement",
        href: "https://www.pnnl.gov/publications/new-molecular-velcro-cement-heals-cracks-within-hours-and-could-help-concrete-last-far",
      },
    ],
  },
  {
    id: "under-sea",
    title: "What if a family vacation could start with a weekend under the sea?",
    dream: "Saturday morning you wake in a quiet room with the ocean moving past the glass. Your kid presses both hands to the window. A fish looks back. Nobody checks the time.",
    breaks:
      "NOAA Ocean Exploration explores the unknown ocean with ships and fieldwork, not guest rooms. A family weekend under the sea still needs safe habitats, air, pressure protection, and a cost a household could actually pay.",
    trails: ["mind"],
    links: [{ label: "NOAA Ocean Exploration", href: "https://oceanexplorer.noaa.gov/" }],
  },
  {
    id: "dinner-presence",
    title: "What if your grandparents across the country could join dinner as if they were in the room?",
    dream: "Grandma laughs at the same joke from the empty chair that is not empty. Grandpa reaches for the bread, and for a moment the miles between you do not count.",
    breaks:
      "NASA has shown holoportation, a live 3D image of a person placed in another room, including a conversation with the space station. Dinner with grandparents still needs that presence to work without a headset, a lab, or a delay that breaks the meal.",
    trails: ["home"],
    links: [
      {
        label: "NASA holoportation",
        href: "https://www.nasa.gov/humans-in-space/innovative-3d-telemedicine-to-help-keep-astronauts-healthy/",
      },
    ],
  },
  {
    id: "glass-roof",
    title: "What if grandma's glass-clear roof powered the whole street?",
    dream: "The roof looks like sky. Grandma still sees the clouds from her kitchen. Down the block, the porch lights come on from the sun that fell on her house that afternoon.",
    breaks:
      "The National Laboratory of the Rockies says building-integrated solar can replace a roof, window, or other surface and still collect energy. A clear roof that powers a whole street still has to prove it lasts, costs less, and can share power safely with the neighbors.",
    trails: ["hard"],
    links: [
      {
        label: "NLR building-integrated solar",
        href: "https://www.nlr.gov/solar/market-research-analysis/emerging-solar-pv-market-analysis",
      },
    ],
  },
];

export const DREAM_FILTERS: { id: TrailId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "home", label: "At home" },
  { id: "kids", label: "With the kids" },
  { id: "mind", label: "Farther out" },
  { id: "hard", label: "Around town" },
];

export type ExploreTabId = "real" | "read" | "fiction";

export function matchesTrail(trails: TrailId[], trail: TrailId | "all"): boolean {
  return trail === "all" || trails.includes(trail);
}

export function tabCount(tab: ExploreTabId, trail: TrailId | "all"): number {
  if (tab === "real") {
    return BUILDER_GROUPS.reduce(
      (sum, group) => sum + group.cards.filter((card) => matchesTrail(card.trails, trail)).length,
      0,
    );
  }
  if (tab === "read") {
    return [...BOOKS, ...HEALTH_READS, ...CREATORS].filter((card) => matchesTrail(card.trails, trail)).length;
  }
  return FICTION.filter((card) => matchesTrail(card.trails, trail)).length;
}
