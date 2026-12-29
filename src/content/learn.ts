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
      "A cash floor can push rents up when housing is scarce. The rent effect grows with the cash part of the floor and fades as housing buildout rises. A floor paid as services and tools does not push rents.",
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
    title: "Cash vs. services: UBI, UBC, UBS",
    paragraphs: [
      "Cash (UBI) is a monthly amount every adult can spend. It is flexible, and it bids for whatever is scarce.",
      "UBC is the same size of floor delivered as tools, skills, compute, and access rather than only cash. In this model it does not push rents up.",
      "Mix, the default in guided mode and free play, splits the floor halfway between cash and services and tools.",
      "Universal basic services (UBS) means providing essentials directly. This version has no separate services slider. Choosing services and tools is the closest thing: it helps people without adding to the bidding for scarce homes.",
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
      "Finland's basic-income experiment randomly selected 2,000 people who were receiving unemployment benefits. During the one-year assessment, employment in that group rose by 6 days more than in the control group. Stockton's SEED demonstration paid 125 recipients $500 a month; in the first year, recipients obtained full-time employment at more than twice the rate of non-recipients. GiveDirectly's Kenya study found no net effect on total household labor supply, with a shift from wage work toward self-employment. These trials are not the same as a national floor. This model does not copy any one of them.",
      "The model is deliberately cautious. It does not assume a shorter week is free.",
    ],
  },
  {
    title: "How do we pay for it?",
    paragraphs: [
      "In year 10, in constant 2026 dollars, the floor cost is the monthly floor times 12 times 271.08 million adults.",
      "Public investment is the investment slider times year-10 GDP. The range is 1% to 8% of GDP.",
      "The growth dividend is 17.5% of however much year-10 GDP sits above the baseline path. The remaining gap is the floor cost plus public investment, minus that dividend.",
      "The funding warning lights up when the floor is above $1,500 a month and the gap is above 5% of year-10 GDP. A gap is not a verdict. It is the part that still has to be paid for. The gap does not lower the Abundance Score.",
    ],
  },
];

export const LEARN_MODULES_ADDED: LearnModule[] = [
  {
    title: "How the score works",
    paragraphs: [
      "The Abundance Score starts from robots, wind and solar, housing and grid buildout, public investment, the workweek, and health access. A floor adds a sharing bonus. Automation without a floor, and technology without a buildout, subtract penalties.",
      "Free Play has a Why this score list. Each line is that lever's points or penalty before the total is rounded and held between -100 and +100.",
      "The funding gap is shown beside the score. It does not lower the score. Floor type changes rents and the cost of basics. It does not change the score.",
    ],
  },
  {
    title: "What the model leaves out",
    paragraphs: [
      "The model does not estimate wages, jobs, taxes, or existing benefits such as Social Security or Medicaid.",
      "It does not say who pays the remaining funding gap. It only shows the size of that gap in year 10.",
      "Starting shares for robots, investment, buildout, and health are model choices. The References page lists those choices separately from sourced figures.",
    ],
  },
];

export const TRIAL_LINKS = [
  {
    label: "Finland basic-income experiment",
    href: "https://tietotarjotin.fi/en/publication/116455/evaluation-of-the-finnish-basic-income-experiment",
  },
  {
    label: "Stockton SEED",
    href: "https://www.stocktondemonstration.org/press-landing/guaranteed-income-increases-employment-improves-financial-and-physical-health",
  },
  {
    label: "GiveDirectly Kenya results",
    href: "https://www.givedirectly.org/2023-ubi-results",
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
    meaning: "A floor delivered as tools, skills, and access. In this model it does not push rents.",
  },
  {
    term: "UBS",
    meaning: "Universal basic services: essentials provided directly. This version folds that idea into the services-and-tools floor.",
  },
  {
    term: "Buildout",
    meaning: "How hard we build housing and grid capacity. The slider shows a named range and the model index. Today is Slow building (30).",
  },
  {
    term: "Growth dividend",
    meaning: "17.5% of year-10 GDP above the 1.8% baseline path. It is the slice of extra output treated as paying for the plan.",
  },
];

export type MythVerdict = "Holds up" | "Partly" | "Not yet" | "Unproven";

export type MythCard = {
  id: string;
  myth: string;
  verdict: MythVerdict;
  lead: string;
  truth: string;
  concern: string;
  hopeful?: string;
  sources: { label: string; href: string }[];
};

export const MYTHS: MythCard[] = [
  {
    id: "data-centers",
    myth: "Data centers ruin the grid and drain water.",
    verdict: "Partly",
    lead: "Data centers do use a lot of power and water. The size of that use, and whether they help the grid, depends on where they connect and how they cool.",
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
    verdict: "Not yet",
    lead: "Solar and storage are most of what is being built, and the cost of solar power fell sharply. Whether they can carry a whole grid is still being tested.",
    truth:
      "Solar and energy storage accounted for 76% of new U.S. electricity generating capacity in the first three quarters of 2026, according to SEIA and Wood Mackenzie. IRENA reports the global average cost of utility-scale solar fell 90% from 2010 to 2024, from $0.417/kWh to $0.043/kWh.",
    concern:
      "A high share of solar still needs storage and a grid that can balance variable power. Panels alone do not finish the job.",
    sources: [
      {
        label: "SEIA, December 8, 2026",
        href: "https://seia.org/news/us-solar-capacity-surpasses-300-gw/",
      },
      {
        label: "IRENA, Renewable Power Generation Costs in 2024",
        href: "https://www.irena.org/-/media/files/irena/agency/publication/2025/jul/irena_tec_rpgc_in_2024_2025.pdf",
      },
    ],
  },
  {
    id: "robots",
    myth: "Robots and AI only destroy jobs.",
    verdict: "Partly",
    lead: "Robots have lowered jobs and wages in the places studied. The same research finds new tasks can put people back to work, so the result is not only loss.",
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
    verdict: "Partly",
    lead: "Swiss Re's study of Waymo's fully autonomous miles found far fewer bodily-injury claims than the overall driving population. That is one operator, in a few cities.",
    truth:
      "Swiss Re studied 220.7 million fully autonomous Waymo miles in five metros. Compared with the overall human driving population in the same zip codes, bodily-injury claims were 95.2% lower.",
    concern: "This is one company's data in a few cities, and edge cases remain.",
    sources: [
      {
        label: "Swiss Re, Waymo safety study",
        href: "https://www.swissre.com/reinsurance/insights/waymo-safety.html",
      },
      {
        label: "Swiss Re study PDF",
        href: "https://www.swissre.com/dam/jcr:4383f392-74c4-4aea-930e-2b452fb5ccfd/Waymo%20Driver_Brochure.pdf",
      },
    ],
  },
  {
    id: "orbital",
    myth: "Space and orbital data centers are pure sci-fi.",
    verdict: "Partly",
    lead: "Small computing satellites are already flying. Large orbital data centers are still plans.",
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
    verdict: "Partly",
    lead: "Housing and healthcare are real bottlenecks. Extra money and extra machines do not fix them unless homes and care capacity get built. That makes abundance harder. It does not, by itself, make abundance impossible.",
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
    verdict: "Holds up",
    lead: "A cheaper hospital process does not automatically become a cheaper patient bill. U.S. health spending and family premiums are still very high.",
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
    verdict: "Holds up",
    lead: "Cleared medical AI is real, and most of it is radiology. A clearance is not the same as a clinic that can buy the tool, staff it, and get paid.",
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
    verdict: "Partly",
    lead: "A video visit can cross a long distance. In the United States, the license to practice still depends on where the patient is.",
    truth:
      "The Interstate Medical Licensure Compact offers a faster path to licenses in participating states. Licenses are still issued by the individual states. The Compact does not issue a national medical license.",
    concern: "A remote visit still depends on a license in the state where the physician is allowed to practice.",
    sources: [
      {
        label: "Interstate Medical Licensure Compact",
        href: "https://imlcc.com/a-faster-pathway-to-physician-licensure/",
      },
    ],
  },
  {
    id: "health-robots",
    myth: "Humanoid robot doctors and nurses are right around the corner.",
    verdict: "Not yet",
    lead: "Surgical robots in use today are built around a surgeon at a console. They are tools for a clinician, not a replacement clinician.",
    truth:
      "FDA records list da Vinci 5, the Hugo RAS System, and the Versius Surgical System as surgical systems. Intuitive describes da Vinci 5 as a system the surgeon controls from a console.",
    concern: "Factory humanoids and surgeon-guided robots are different products. A console robot is not a robot doctor.",
    sources: [
      { label: "Intuitive, da Vinci 5", href: "https://www.intuitive.com/en-us/products-and-services/da-vinci/5" },
      { label: "FDA 510(k) K251739, da Vinci 5", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K251739" },
      { label: "FDA 510(k) K250725, Hugo", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K250725" },
      { label: "FDA De Novo DEN230078, Versius", href: "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN230078" },
    ],
  },
];
