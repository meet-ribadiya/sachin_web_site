export const PHONE_DISPLAY = "+91 70435 69905";
export const PHONE_HREF = "tel:+917043569905";
export const EMAIL_ADDRESS = "sachinbarvaliya@gmail.com";
export const EMAIL_HREF = "mailto:sachinbarvaliya@gmail.com";
export const OFFICE_LOCATION = "Ahmedabad, Gujarat, India";

export interface AboutValue {
  id: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  icon: string;
}

export interface ReviewItem {
  id: number;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
}

export interface TrustStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const aboutHighlights = [
  "Chartered Accountant with practical corporate experience",
  "Strategic support for audit, taxation, ROC, and compliance",
  "Built for founders, operators, and growing businesses",
];

export const aboutMetrics = [
  { label: "Corporate experience", value: "3+ years" },
  { label: "MNC exposure", value: "2+ years" },
  { label: "Core focus", value: "Audit, tax, advisory" },
];

export const aboutValues: AboutValue[] = [
  {
    id: "integrity",
    title: "Integrity at every decision",
    description:
      "Clear reporting, practical guidance, and ethical financial discipline shape every engagement.",
  },
  {
    id: "precision",
    title: "Detail-first execution",
    description:
      "From statutory filings to audit preparation, the work is structured to reduce surprises and prevent compliance gaps.",
  },
  {
    id: "growth",
    title: "Advisory with business context",
    description:
      "The goal is not only clean books, but stronger decision-making for the next phase of growth.",
  },
];

export const trustStats: TrustStat[] = [
  {
    id: "clients",
    label: "Happy clients",
    value: 150,
    suffix: "+",
    detail:
      "Long-term relationships built on calm execution and dependable follow-through.",
  },
  {
    id: "returns",
    label: "Returns filed",
    value: 500,
    suffix: "+",
    detail:
      "Consistent filing discipline across direct tax, GST, and recurring compliance work.",
  },
  {
    id: "timeline",
    label: "Typical response style",
    value: 24,
    suffix: "h",
    detail:
      "Fast, practical communication that helps clients keep momentum during active work.",
  },
  {
    id: "compliance",
    label: "Compliance confidence",
    value: 99,
    suffix: "%",
    detail:
      "Documentation-led processes that reduce missed steps and last-minute filing stress.",
  },
];

export const trustBadges = [
  "ICAI-aligned practice",
  "ROC and MCA support",
  "GST and direct tax coverage",
  "Audit-ready documentation",
  "Founder-friendly advisory",
  "Process-led compliance",
];

export const services: ServiceItem[] = [
  {
    id: "statutory-audit",
    title: "Statutory Audit",
    summary:
      "Structured audits designed for compliance confidence and stakeholder trust.",
    details:
      "Audit engagements are planned around documentation quality, reporting clarity, and regulator-ready execution.",
    highlights: ["Compliance review", "Risk-based testing", "Final reporting"],
    icon: "file-search",
  },
  {
    id: "tax-audit",
    title: "Tax Audit",
    summary:
      "Accurate tax audit support with practical documentation and timely filing.",
    details:
      "Suitable for businesses that need dependable working papers, reconciliations, and smooth year-end coordination.",
    highlights: [
      "Section 44AB support",
      "Working papers",
      "Deadline discipline",
    ],
    icon: "calculator",
  },
  {
    id: "bookkeeping",
    title: "Accounting and Bookkeeping",
    summary:
      "Clean books that create visibility for daily operations and long-term planning.",
    details:
      "Records, reconciliations, and reporting workflows are kept disciplined so financial decisions are based on reliable data.",
    highlights: [
      "Daily bookkeeping",
      "Bank reconciliation",
      "Monthly reporting",
    ],
    icon: "book-open-text",
  },
  {
    id: "litigation",
    title: "Litigation and Notices",
    summary:
      "Measured support for notices, replies, and departmental follow-through.",
    details:
      "The focus is on reducing stress for the client through clear document preparation and response coordination.",
    highlights: ["Notice handling", "Reply drafting", "Follow-up support"],
    icon: "scale",
  },
  {
    id: "itr",
    title: "ITR Filing",
    summary:
      "Dependable filing support for individuals, professionals, and businesses.",
    details:
      "Returns are prepared with attention to completeness, supporting records, and filing accuracy.",
    highlights: ["Individual returns", "Business returns", "Timely submission"],
    icon: "file-text",
  },
  {
    id: "tax-planning",
    title: "Taxation and Filing",
    summary:
      "Direct and indirect tax support aligned with operational realities.",
    details:
      "Useful for businesses that need recurring compliance support plus practical tax planning input.",
    highlights: ["Tax planning", "Compliance calendar", "Ongoing support"],
    icon: "landmark",
  },
  {
    id: "gst",
    title: "GST Return Filing",
    summary:
      "End-to-end GST workflows handled with a strong documentation backbone.",
    details:
      "Ideal for businesses that need regular return filing, reconciliation, and issue tracking without friction.",
    highlights: ["GSTR filing", "Reconciliation", "Annual return support"],
    icon: "receipt",
  },
  {
    id: "tds",
    title: "TDS Compliance",
    summary:
      "Quarterly and recurring TDS responsibilities managed with consistency.",
    details:
      "From deduction tracking to return filing, the process is kept efficient and deadline aware.",
    highlights: ["Deduction review", "Challan support", "Quarterly filing"],
    icon: "clipboard-check",
  },
  {
    id: "roc",
    title: "ROC Compliance",
    summary:
      "Company compliance support that keeps filings organized and on schedule.",
    details:
      "A good fit for private limited companies that want fewer last-minute filing pressures.",
    highlights: ["Annual filing", "MCA forms", "Secretarial coordination"],
    icon: "building-2",
  },
  {
    id: "trademark",
    title: "Trademark Registration",
    summary:
      "Brand protection support from filing through procedural follow-up.",
    details:
      "Useful for businesses formalizing their identity and reducing long-term brand risk.",
    highlights: [
      "Trademark filing",
      "Application tracking",
      "Documentation help",
    ],
    icon: "stamp",
  },
  {
    id: "advisory",
    title: "Advisory Services",
    summary:
      "Financial guidance shaped around business realities, not generic templates.",
    details:
      "Covers cash flow discipline, compliance prioritization, and decision support for growing teams.",
    highlights: [
      "Business guidance",
      "Finance strategy",
      "Process improvement",
    ],
    icon: "lightbulb",
  },
  {
    id: "international-tax",
    title: "International Taxation",
    summary:
      "Cross-border tax support for businesses with global exposure or complexity.",
    details:
      "Designed for cases where treaty provisions, foreign transactions, or reporting nuance matters.",
    highlights: ["DTAA support", "Cross-border review", "Structured guidance"],
    icon: "globe",
  },
  {
    id: "project-reports",
    title: "Project Reports",
    summary:
      "Structured reports for funding discussions, loan preparation, and business planning.",
    details:
      "Reports are framed to be clear for lenders and practical for business owners.",
    highlights: ["CMA data", "Loan support", "Financial projections"],
    icon: "line-chart",
  },
  {
    id: "due-diligence",
    title: "Due Diligence",
    summary:
      "Focused review support for transactions, investment decisions, and risk discovery.",
    details:
      "Built for clients who need clarity before they commit time, money, or strategic direction.",
    highlights: ["Financial review", "Risk flagging", "Decision support"],
    icon: "search-check",
  },
];

export const reviews: ReviewItem[] = [
  {
    id: 1,
    name: "Rajesh Sharma",
    company: "Sharma Enterprises",
    role: "Director",
    content:
      "Sachin and his team transformed our accounting process. Their audit preparation and follow-through gave us confidence at every stage.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Patel",
    company: "TechNova Solutions",
    role: "Founder and CEO",
    content:
      "We needed practical financial guidance as we scaled. The advice was sharp, realistic, and easy for our team to act on.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Desai",
    company: "Desai and Sons Manufacturing",
    role: "Managing Partner",
    content:
      "Their response quality during compliance deadlines has been consistently strong. The work is timely, organized, and detail-driven.",
    rating: 5,
  },
  {
    id: 4,
    name: "Neha Trivedi",
    company: "Trivedi and Associates",
    role: "CFO",
    content:
      "What stood out most was the clarity. Complex tax questions were broken down into decisions we could move on quickly.",
    rating: 5,
  },
  {
    id: 5,
    name: "Kiran Mehta",
    company: "Mehta Retail Group",
    role: "Owner",
    content:
      "From bookkeeping to annual filings, everything feels more stable now. We spend less time reacting and more time running the business.",
    rating: 5,
  },
  {
    id: 6,
    name: "Suresh Joshi",
    company: "Joshi Infrastructure Ltd.",
    role: "Managing Director",
    content:
      "The advisory work is thoughtful and commercially grounded. It has been valuable beyond compliance alone.",
    rating: 5,
  },
];

export const footerSectionLinks = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export const footerServiceLinks = [
  { label: "Audit and assurance", href: "/#services" },
  { label: "Tax and GST compliance", href: "/#services" },
  { label: "ROC and filings", href: "/#services" },
  { label: "Strategic advisory", href: "/#services" },
];
