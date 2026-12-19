export type ReferenceItem = {
  label: string;
  href: string;
  note: string;
};

export type ReferenceGroup = {
  title: string;
  items: ReferenceItem[];
};

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  {
    title: "Household Budget & Macro",
    items: [
      {
        label: "BLS 2025 Consumer Expenditure Survey",
        href: "https://www.bls.gov/news.release/pdf/cesan.pdf",
        note: "Middle-income quintile essentials basket used for Cost of Basics: $42,321 a year.",
      },
      {
        label: "US Census, Income in the United States: 2025",
        href: "https://www.census.gov/library/publications/2026/demo/p60-289.html",
        note: "Median household income in 2025: $87,460.",
      },
      {
        label: "FRED, Gross Domestic Product",
        href: "https://fred.stlouisfed.org/series/GDP",
        note: "Q3 2026 GDP: $33,056 billion, shown as $33.06 trillion.",
      },
      {
        label: "BLS Employment Situation, November 2026",
        href: "https://www.bls.gov/news.release/empsit.htm",
        note: "Average weekly hours for all private employees: 34.4. The simulator starts from a 40-hour full-time norm.",
      },
    ],
  },
  {
    title: "Energy & Data Centers",
    items: [
      {
        label: "IEA, data centre electricity use, April 2026",
        href: "https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions",
        note: "Data center electricity use grew 17% in 2025 and is set to double by 2030.",
      },
      {
        label: "Lawrence Berkeley National Laboratory, December 2024",
        href: "https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf",
        note: "U.S. data center water use, including an average of about 0.36 L/kWh through 2023.",
      },
      {
        label: "IRENA, Renewable Power Generation Costs in 2024",
        href: "https://www.irena.org/Publications/2025/Jun/Renewable-Power-Generation-Costs-in-2024",
        note: "Utility-scale solar fell from $0.417/kWh in 2010 to $0.043/kWh in 2024.",
      },
    ],
  },
  {
    title: "Health & Medical AI",
    items: [
      {
        label: "CMS National Health Expenditure Fact Sheet",
        href: "https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet",
        note: "U.S. health spending in 2025: $5.7 trillion, $16,667 per person, 18.5% of GDP.",
      },
      {
        label: "KFF 2026 Employer Health Benefits Survey",
        href: "https://www.kff.org/health-costs/2026-employer-health-benefits-survey/",
        note: "Average employer family premium in 2026: $28,303.",
      },
      {
        label: "FDA list of Super Intelligence-enabled medical devices",
        href: "https://www.fda.gov/medical-devices/super-intelligence-enabled-medical-devices/list-super-intelligence-enabled-medical-devices",
        note: "1,614 devices through June 2026; 76.2% radiology and 96.2% cleared via 510(k).",
      },
      {
        label: "Peterson-KFF Health System Tracker",
        href: "https://www.healthsystemtracker.org/spending/health-spending-u-s-compare-countries/",
        note: "How U.S. health spending compares with other countries.",
      },
      {
        label: "Chartis, 2026 Rural Health State of the State",
        href: "https://www.chartis.com/insights/2026-rural-health-state-state",
        note: "Rural hospital and care-access conditions.",
      },
    ],
  },
  {
    title: "Housing & Cash Floor",
    items: [
      {
        label: "Pew, Austin housing and rents, March 2026",
        href: "https://www.pew.org/en/research-and-analysis/articles/2026/03/18/austins-surge-of-new-housing-construction-drove-down-rents",
        note: "Austin grew its housing stock and saw real rents fall about 19% from 2021 to 2025.",
      },
    ],
  },
  {
    title: "Space & Robotics",
    items: [
      {
        label: "Acemoglu and Restrepo, Robots and Jobs",
        href: "https://www.nber.org/papers/w23285",
        note: "Adding robots lowered local employment and wages in the studied period.",
      },
      {
        label: "Acemoglu and Restrepo, Automation and New Tasks",
        href: "https://www.nber.org/papers/w25684",
        note: "New tasks can put people back to work after automation.",
      },
      {
        label: "Waymo and Swiss Re, December 2026",
        href: "https://waymo.com/blog/2026/12/swissre220milestudy/",
        note: "220.7 million fully autonomous miles and 95.2% fewer bodily injury liability claims.",
      },
      {
        label: "Waymo safety update, December 2026",
        href: "https://waymo.com/blog/shorts/dec2026safetyhub/",
        note: "339 million fully autonomous miles through September 2026.",
      },
      {
        label: "Starcloud-1",
        href: "https://www.starcloud.com/starcloud-1",
        note: "A computing satellite launched in November 2025.",
      },
      {
        label: "Google Project Suncatcher prototype",
        href: "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/",
        note: "First prototype launched October 1, 2026.",
      },
      {
        label: "Kepler Communications, January 11, 2026",
        href: "https://kepler.space/kepler-successfully-launches-first-tranche-of-optical-relay-satellites/",
        note: "Ten optical-relay satellites with on-orbit compute.",
      },
    ],
  },
];
