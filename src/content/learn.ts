export type LearnModule = {
  title: string;
  paragraphs: string[];
};

export const LEARN_MODULES: LearnModule[] = [
  {
    title: "Real stuff vs. paper dollars",
    paragraphs: [
      "A bigger number on a check is not the same thing as a better life. What matters is what the dollars buy: shelter, transportation, healthcare, groceries, and home energy.",
      "Cost of Basics starts from the BLS 2025 middle-income essentials basket: $42,321 a year. Shelter is $15,619, transportation $12,265, direct household healthcare $6,099, groceries $6,002, and home energy $2,336. Lower is better.",
      "The real floor scales with that basket. If basics get cheaper, the same floor buys more. If they get more expensive, it buys less.",
      "A cash floor can push rents up when housing is scarce. The rent effect grows with the cash part of the floor and fades as housing buildout rises. A capability floor does not push rents.",
      "Home energy can fall with solar and storage, but a grid-connected bill still carries delivery charges. This model keeps that slice at about $1,050 a year even at the top of the solar slider.",
    ],
  },
  {
    title: "What Universal High Income means",
    paragraphs: [
      "Universal high income is the idea that abundance could lift everyone's real living standard, not just offer a survival check. This simulator does not assume that happens on its own.",
      "The floor slider runs from $0 to $2,500 per adult per month. The funding math uses 271.08 million adults.",
      "The picture starts from a $33.06 trillion economy, the FRED reading for Q3 2026. Median household income in 2025 was $87,460. A 1.8% baseline growth path reaches about $39.5 trillion in year 10, in constant 2026 dollars.",
      "Health is its own lever. Faster diagnosis and wider care access can lower the healthcare slice, but the model caps that drop because billing, rules, and hands-on care do not disappear.",
      "The Abundance Score runs from -100 to +100. Present Day 2026 is 0. The score drives the city. It is an illustration, not a forecast.",
    ],
  },
  {
    title: "Cash vs. capability: UBI, UBC, UBS",
    paragraphs: [
      "Cash (UBI) is a monthly amount every adult can spend. It is flexible, and it bids for whatever is scarce.",
      "Capability (UBC) is the same size of floor delivered as tools, skills, compute, and access rather than only cash. In this model it does not push rents up.",
      "Mix, the default in guided mode and free play, splits the floor halfway between cash and capability.",
      "Universal basic services (UBS) means providing essentials directly. This version has no separate services slider. The capability choice is the path that avoids bidding up locked housing.",
    ],
  },
  {
    title: "Bottlenecks: housing, grid, care work, materials",
    paragraphs: [
      "Technology does not automatically fix the pipes it has to flow through. A weak housing and grid buildout cuts the growth gains from robots and solar by up to 60%.",
      "The grid warning lights up when solar is above 75% and buildout is below 50. Above a high share of variable clean power, wires, transformers, and backup start to matter as much as the panels.",
      "The housing warning lights up when buildout is at or below 30 and the cash part of the floor is above $500 a month.",
      "Two different paths can look dark. One is stagnation: blocking energy, robots, or housing. The other is high-tech inequality: robots race ahead, and the gains are not shared or the grid and housing are not fixed.",
    ],
  },
  {
    title: "Shorter workweeks and cash trials",
    paragraphs: [
      "Weekly free time here is waking hours not spent at paid work: 112 minus the workweek. The slider runs from 24 to 40 hours. The starting point is labeled 40 hr/wk (full-time norm). BLS put average weekly hours for all private employees at 34.4 in November 2026.",
      "Each hour cut from 40 costs 2.5% of output before any help from machines. Robots offset 50% to 95% of that loss, depending on how widely they are adopted.",
      "A 24-hour week with no extra automation cuts year-10 GDP to about $31.6 trillion. Shorter hours need the robots if the economy is going to pay for them.",
      "Real-world cash and basic-income trials, including pilots in Finland, Stockton, and Kenya, have paid people a regular amount with no work test. People in those trials generally kept working and used the money on food, bills, and stability. This model does not copy any one trial. It only asks what a floor does when housing is scarce, and when it is not.",
      "The model is deliberately cautious. It does not assume a shorter week is free.",
    ],
  },
  {
    title: "How do we pay for it?",
    paragraphs: [
      "In year 10, in constant 2026 dollars, the floor cost is the monthly floor times 12 times 271.08 million adults.",
      "Public investment is the investment slider times year-10 GDP. The range is 1% to 8% of GDP.",
      "The growth dividend is 17.5% of however much year-10 GDP sits above the baseline path. The remaining gap is the floor cost plus public investment, minus that dividend.",
      "The funding warning lights up when the floor is above $1,500 a month and the gap is above 5% of year-10 GDP. A gap is not a verdict. It is the part that still has to be paid for.",
    ],
  },
];

export const GLOSSARY: { term: string; meaning: string }[] = [
  {
    term: "Abundance Score",
    meaning: "A number from -100 to +100 that moves the city. Present Day is 0. It is an illustration, not a prediction.",
  },
  {
    term: "Cost of basics",
    meaning: "The yearly cost of shelter, transportation, healthcare, groceries, and home energy. Today it is $42,321. Lower means daily life costs less.",
  },
  {
    term: "UBI",
    meaning: "Universal basic income: a cash floor per adult per month.",
  },
  {
    term: "UBC",
    meaning: "Universal basic capability: a floor delivered as tools, skills, and access. In this model it does not push rents.",
  },
  {
    term: "UBS",
    meaning: "Universal basic services: essentials provided directly. This version folds that idea into the capability floor.",
  },
  {
    term: "Buildout",
    meaning: "How hard we build housing and grid capacity, from 0 to 100. Today is 30.",
  },
  {
    term: "Growth dividend",
    meaning: "17.5% of year-10 GDP above the 1.8% baseline path. It is the slice of extra output treated as paying for the plan.",
  },
];

export type MythCard = {
  id: string;
  myth: string;
  truth: string;
  concern: string;
  hopeful?: string;
  sources: { label: string; href: string }[];
};

export const MYTHS: MythCard[] = [
  {
    id: "data-centers",
    myth: "Data centers ruin the grid and drain water.",
    truth:
      "Demand is rising fast. The IEA says data center electricity use grew 17% in 2025 and is set to double by 2030. Tech companies signed about 40% of corporate renewable power deals in 2025, and onsite batteries could make data centers useful to the grid with the right incentives. On water, Lawrence Berkeley National Laboratory found that U.S. data centers used roughly 17.5 billion gallons (about 66 billion liters) of direct water in 2023 and roughly 211 billion gallons (about 800 billion liters) of indirect water embedded in the electricity they used. Efficiency varies sharply: LBNL puts the U.S. data center average at just over 0.36 L/kWh through 2023, while newer cloud sites report lower figures (0.27 L/kWh at Microsoft in FY2025 and 0.12 L/kWh at AWS in 2025) and closed-loop cooling approaches near-zero direct cooling water.",
    concern: "Grid connections, transformers, and local water and noise complaints.",
    sources: [
      {
        label: "IEA, April 2026",
        href: "https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions",
      },
      {
        label: "Lawrence Berkeley National Laboratory, Dec 2024",
        href: "https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf",
      },
    ],
  },
  {
    id: "solar",
    myth: "Solar and batteries can't power a modern economy.",
    truth:
      "Costs collapsed. IRENA reports utility-scale solar fell 90% from 2010 to 2024, from $0.417/kWh to $0.043/kWh.",
    concern:
      "A high share of solar still needs storage and a grid that can balance variable power. Panels alone do not finish the job.",
    sources: [
      {
        label: "IRENA, Renewable Power Generation Costs in 2024",
        href: "https://www.irena.org/Publications/2025/Jun/Renewable-Power-Generation-Costs-in-2024",
      },
    ],
  },
  {
    id: "robots",
    myth: "Robots and AI only destroy jobs.",
    truth:
      "Robots have hurt some workers. Acemoglu and Restrepo found that adding one robot per 1,000 workers lowered local jobs and wages. The same line of research also shows the other half: when technology creates new tasks, it puts people back to work, so the outcome is not only loss.",
    concern:
      "The outcome depends on new tasks, training, and whether gains are shared. That is why the simulator has a floor slider.",
    sources: [
      {
        label: "Acemoglu and Restrepo, Robots and Jobs (NBER)",
        href: "https://www.nber.org/papers/w23285",
      },
      {
        label: "Acemoglu and Restrepo, Automation and New Tasks (NBER)",
        href: "https://www.nber.org/papers/w25684",
      },
    ],
  },
  {
    id: "av",
    myth: "Autonomous vehicles aren't safe.",
    truth:
      "An independent Swiss Re study of 220.7 million fully autonomous Waymo miles found 95.2% fewer bodily injury liability claims than human drivers in the same zip codes.",
    concern: "This is one company's data in a few cities, and edge cases remain.",
    sources: [
      {
        label: "Waymo summary, Dec 10, 2026",
        href: "https://waymo.com/blog/2026/12/swissre220milestudy/",
      },
    ],
  },
  {
    id: "orbital",
    myth: "Space and orbital data centers are pure sci-fi.",
    truth:
      "Small computing satellites are already flying, including Starcloud-1 (Nov 2025) and Google's first Suncatcher prototype (Oct 1, 2026). Kepler Communications launched 10 optical-relay satellites with on-orbit compute on Jan 11, 2026.",
    concern:
      "Large orbital data centers are still plans. They need much cheaper launch and new ways to shed heat.",
    sources: [
      { label: "Starcloud-1", href: "https://www.starcloud.com/starcloud-1" },
      {
        label: "Google Project Suncatcher prototype",
        href: "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/",
      },
      {
        label: "Kepler Communications, Jan 11, 2026",
        href: "https://kepler.space/kepler-successfully-launches-first-tranche-of-optical-relay-satellites/",
      },
    ],
  },
  {
    id: "housing",
    myth: "Abundance is impossible because of housing and healthcare.",
    truth: "These are real bottlenecks. Abundance needs building, not just technology.",
    concern: "Without new homes and care capacity, extra money and extra machines bid up what is still scarce.",
    hopeful:
      "Austin grew its housing stock and saw real rents fall about 19% from 2021 to 2025.",
    sources: [
      {
        label: "Pew, March 2026",
        href: "https://www.pew.org/en/research-and-analysis/articles/2026/03/18/austins-surge-of-new-housing-construction-drove-down-rents",
      },
    ],
  },
  {
    id: "health-bills",
    myth: "AI cuts hospital costs, so patient bills automatically drop.",
    truth:
      "U.S. healthcare spending was $5.7 trillion in 2025, $16,667 per person, and 18.5% of GDP, according to CMS. The average employer family premium was $28,303 in 2026, according to KFF. Administrative and billing AI can raise coding intensity and payer denials unless pricing and incentives change.",
    concern: "A cheaper hospital process does not automatically become a cheaper patient bill.",
    sources: [
      {
        label: "CMS National Health Expenditure Fact Sheet",
        href: "https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet",
      },
      {
        label: "KFF 2026 Employer Health Benefits Survey",
        href: "https://www.kff.org/health-costs/2026-employer-health-benefits-survey/",
      },
    ],
  },
  {
    id: "health-scale",
    myth: "Medical AI scales as fast as consumer software.",
    truth:
      "The FDA lists 1,614 Super Intelligence/AI-enabled medical devices through June 2026. 76.2% are radiology devices, and 96.2% were cleared via 510(k). Clinical validation, regulatory review, and scarce reimbursement codes still slow rural clinic adoption.",
    concern: "A cleared device is not the same thing as a clinic that can buy it, staff it, and get paid for it.",
    sources: [
      {
        label: "FDA list of Super Intelligence-enabled medical devices",
        href: "https://www.fda.gov/medical-devices/super-intelligence-enabled-medical-devices/list-super-intelligence-enabled-medical-devices",
      },
    ],
  },
  {
    id: "health-geo",
    myth: "Telehealth and telesurgery erase geography.",
    truth:
      "Medical licensing remains state-by-state, and remote surgery still requires a local operating room, surgical robot, and backup surgical team on site.",
    concern: "A video link does not replace the room, the machine, or the people who have to be there if something goes wrong.",
    sources: [],
  },
  {
    id: "health-robots",
    myth: "Humanoid robot doctors and nurses are right around the corner.",
    truth:
      "Every FDA-cleared surgical robot today, including da Vinci 5, Hugo, and Versius, is surgeon-controlled. Autonomous surgical demos are still lab-stage on tissue, and zero general-purpose humanoid robots are cleared for patient care.",
    concern: "Factory humanoids and surgeon-guided robots are real. Independent robot clinicians are not cleared for patient care.",
    sources: [],
  },
];
