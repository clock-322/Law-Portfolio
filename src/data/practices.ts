export interface PracticeSubArea {
  title: string;
  description: string;
}

export interface PracticeCategory {
  id: string;
  title: string;
  icon: string; // lucide icon name
  subAreas: PracticeSubArea[];
}

const PLACEHOLDER = "[Description pending — content to be supplied by firm]";

export const practiceCategories: PracticeCategory[] = [
  {
    id: "corporate-commercial",
    title: "Corporate & Commercial Law",
    icon: "Building2",
    subAreas: [
      { title: "Corporate Law", description: PLACEHOLDER },
      { title: "Corporate Governance", description: PLACEHOLDER },
      { title: "Competition & Antitrust Law", description: PLACEHOLDER },
      { title: "Mergers & Acquisitions (M&A)", description: PLACEHOLDER },
      { title: "Joint Ventures", description: PLACEHOLDER },
      { title: "Private Equity", description: PLACEHOLDER },
      { title: "Asset Management & Investment Funds", description: PLACEHOLDER },
      { title: "Investment Funds", description: PLACEHOLDER },
      { title: "Private Client Advisory", description: PLACEHOLDER },
      { title: "Commercial Contracts", description: PLACEHOLDER },
      { title: "Public Policy", description: PLACEHOLDER },
      { title: "Government & Public Sector Advisory", description: PLACEHOLDER },
      { title: "International Trade", description: PLACEHOLDER },
    ],
  },
  {
    id: "banking-finance",
    title: "Banking, Finance & Markets",
    icon: "Landmark",
    subAreas: [
      { title: "Banking & Finance", description: PLACEHOLDER },
      { title: "Financial Regulatory", description: PLACEHOLDER },
      { title: "Capital Markets", description: PLACEHOLDER },
      { title: "Debt Markets", description: PLACEHOLDER },
      { title: "Securities Markets", description: PLACEHOLDER },
      { title: "Infrastructure & Project Finance", description: PLACEHOLDER },
    ],
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution & Special Situations",
    icon: "Scale",
    subAreas: [
      { title: "Dispute Resolution", description: PLACEHOLDER },
      { title: "Arbitration", description: PLACEHOLDER },
      { title: "Online Dispute Resolution (ODR)", description: PLACEHOLDER },
      { title: "Litigation", description: PLACEHOLDER },
      { title: "Insolvency & Bankruptcy", description: PLACEHOLDER },
      { title: "Restructuring & Special Situations", description: PLACEHOLDER },
      { title: "White Collar Crime", description: PLACEHOLDER },
    ],
  },
  {
    id: "regulatory-governance",
    title: "Regulatory, Governance & Compliance",
    icon: "Shield",
    subAreas: [
      { title: "Regulatory Advisory", description: PLACEHOLDER },
      { title: "Risk Management & Compliance", description: PLACEHOLDER },
      { title: "ESG (Environmental, Social & Governance)", description: PLACEHOLDER },
      { title: "Environment & Climate Change", description: PLACEHOLDER },
      { title: "Government & Public Sector Advisory", description: PLACEHOLDER },
      { title: "Policy Advisory", description: PLACEHOLDER },
    ],
  },
  {
    id: "technology-ip",
    title: "Technology, Intellectual Property & Data Protection",
    icon: "Cpu",
    subAreas: [
      { title: "Intellectual Property Rights (IPR)", description: PLACEHOLDER },
      { title: "Artificial Intelligence (AI)", description: PLACEHOLDER },
      { title: "Technology Law", description: PLACEHOLDER },
      { title: "Media & Telecommunications", description: PLACEHOLDER },
      { title: "Technology, Media & Telecommunications (TMT)", description: PLACEHOLDER },
      { title: "Data Protection & Privacy", description: PLACEHOLDER },
      { title: "Digital Personal Data Protection (DPDP) Advisory", description: PLACEHOLDER },
    ],
  },
  {
    id: "infrastructure-energy",
    title: "Infrastructure, Energy & Real Estate",
    icon: "Home",
    subAreas: [
      { title: "Energy & Infrastructure Projects", description: PLACEHOLDER },
      { title: "Power & Infrastructure Advisory", description: PLACEHOLDER },
      { title: "Real Estate", description: PLACEHOLDER },
      { title: "Infrastructure & Project Finance", description: PLACEHOLDER },
    ],
  },
  {
    id: "employment-taxation",
    title: "Employment, Taxation & Specialised Advisory",
    icon: "Briefcase",
    subAreas: [
      { title: "Labour & Employment Law", description: PLACEHOLDER },
      { title: "Employment Advisory", description: PLACEHOLDER },
      { title: "Taxation", description: PLACEHOLDER },
      { title: "Medical Legal Advisory", description: PLACEHOLDER },
      { title: "Art Advisory", description: PLACEHOLDER },
      { title: "Fire Services-related Legal Advisory", description: PLACEHOLDER },
    ],
  },
];
