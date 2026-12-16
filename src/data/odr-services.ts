export interface ODRService {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

const PLACEHOLDER = "[Description pending — content to be supplied by firm]";

export const odrServices: ODRService[] = [
  {
    id: "online-mediation",
    title: "Online Mediation",
    icon: "Users",
    description: PLACEHOLDER,
    features: [
      "Neutral third-party mediation",
      "Secure virtual meeting rooms",
      "Confidential proceedings",
      "Flexible scheduling",
    ],
  },
  {
    id: "online-arbitration",
    title: "Online Arbitration",
    icon: "Scale",
    description: PLACEHOLDER,
    features: [
      "Binding arbitral awards",
      "Qualified arbitrators",
      "Streamlined digital process",
      "Enforceable outcomes",
    ],
  },
  {
    id: "negotiation-settlement",
    title: "Negotiation & Amicable Settlement",
    icon: "Handshake",
    description: PLACEHOLDER,
    features: [
      "Facilitated negotiations",
      "Settlement drafting",
      "Interest-based resolution",
      "Cost-effective outcomes",
    ],
  },
  {
    id: "commercial-dispute",
    title: "Commercial Dispute Resolution",
    icon: "Briefcase",
    description: PLACEHOLDER,
    features: [
      "Business-to-business disputes",
      "Contract interpretation",
      "Commercial arbitration",
      "Trade dispute resolution",
    ],
  },
  {
    id: "b2b-dispute",
    title: "B2B Dispute Resolution",
    icon: "Building2",
    description: PLACEHOLDER,
    features: [
      "Vendor-supplier disputes",
      "Partnership disagreements",
      "Service level disputes",
      "Inter-corporate conflicts",
    ],
  },
  {
    id: "digital-dispute",
    title: "Digital Dispute Resolution Assistance",
    icon: "Monitor",
    description: PLACEHOLDER,
    features: [
      "Digital platform disputes",
      "E-commerce conflict resolution",
      "Online transaction disputes",
      "Digital evidence handling",
    ],
  },
  {
    id: "tech-enabled-dispute",
    title: "Technology-enabled Dispute Resolution Support",
    icon: "Cpu",
    description: PLACEHOLDER,
    features: [
      "AI-assisted case analysis",
      "Digital documentation management",
      "Secure communication channels",
      "Technology-driven efficiency",
    ],
  },
];

export const odrProcess = [
  {
    step: 1,
    title: "Submit Your Case",
    description: "Fill out our online enquiry form with details of your dispute.",
  },
  {
    step: 2,
    title: "Case Assessment",
    description: "Our team reviews your case and recommends the appropriate ODR method.",
  },
  {
    step: 3,
    title: "Resolution Process",
    description: "Engage in the selected dispute resolution process through our secure platform.",
  },
  {
    step: 4,
    title: "Resolution & Outcome",
    description: "Receive a resolution, settlement agreement, or enforceable award.",
  },
];
