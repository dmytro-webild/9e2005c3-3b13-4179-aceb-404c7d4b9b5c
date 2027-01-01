export type PillarId = "growth" | "marketing" | "people" | "digital";

export type ToolkitItem = {
  id: PillarId;
  category: string;
  tagline: string;
  title: string;
  description: string;
  price: number;
  priceLabel: string;
  badge: string;
  idealFor: string;
  outcome: string;
  deliverables: string[];
  previewTabs: {
    id: string;
    label: string;
    heading: string;
    summary: string;
    items: { label: string; detail: string; status?: string }[];
  }[];
  metrics: { label: string; value: number }[];
};

export const ZEN_LOGO_URL =
  "https://storage.googleapis.com/webild/users/user_3NEgz99GA9vqh0jkIb92JqCWpHl/uploaded-1796820450960-1lh38x99.png";

export const TOOLKITS: ToolkitItem[] = [
  {
    id: "growth",
    category: "Growth & Strategy",
    tagline: "Plan. Act. Grow.",
    title: "90-Day Business Growth Planner",
    description:
      "Turn a business goal into a focused 90-day plan with practical targets and weekly reviews.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "First Release",
    idealFor:
      "Founders, SME directors and commercial leads who want weekly clarity instead of vague annual goals.",
    outcome:
      "Leave with one sharp 90-day priority, reverse-engineered sales math and a weekly review cadence.",
    deliverables: [
      "90-Day Strategic Focus Workbook (editable PDF & doc)",
      "Monthly Revenue & Lead Target Calculator (Excel / Sheets)",
      "Weekly Execution & Accountability Scorecard",
      "Worked East African SME growth example",
      "End-of-quarter review & next-cycle template",
    ],
    previewTabs: [
      {
        id: "focus",
        label: "Direction Sheet",
        heading: "One priority. Measurable outcome.",
        summary: "Strip away distractions and lock in the single move that changes revenue or margin over 90 days.",
        items: [
          { label: "North-star objective", detail: "Grow monthly recurring revenue by 38.9%", status: "Active" },
          { label: "Core customer segment", detail: "Repeat B2B accounts in Nairobi metro", status: "Defined" },
          { label: "Review rhythm", detail: "Every Monday, 30-minute leadership check-in", status: "Scheduled" },
        ],
      },
      {
        id: "numbers",
        label: "Target Math",
        heading: "Reverse-engineer the sales goal",
        summary: "Connect your revenue target directly to deal size, conversion rate and weekly pipeline activity.",
        items: [
          { label: "Monthly revenue gap", detail: "KSh 70,000 incremental revenue", status: "+38.9%" },
          { label: "Additional sales needed", detail: "7 deals at KSh 10,000 average value", status: "Tracked" },
          { label: "Weekly lead cadence", detail: "29 qualified conversations per week", status: "Goal" },
        ],
      },
      {
        id: "review",
        label: "Weekly Review",
        heading: "Keep momentum every Friday",
        summary: "Simple RAG status tracker to spot bottlenecks early and reassign owners before weeks slip.",
        items: [
          { label: "Pipeline check", detail: "Compare actual qualified leads vs target", status: "On track" },
          { label: "Bottleneck log", detail: "Flag stalled proposals over 14 days old", status: "Watch" },
          { label: "Next week top 3", detail: "Assign owner, action and exact Friday deadline", status: "Ready" },
        ],
      },
    ],
    metrics: [
      { label: "Clarity", value: 92 },
      { label: "Execution", value: 84 },
      { label: "Review", value: 78 },
    ],
  },
  {
    id: "marketing",
    category: "Marketing & Communication",
    tagline: "Reach the right people.",
    title: "Marketing & Communication Kit",
    description:
      "Identify your ideal customer, sharpen your message and plan channels that earn their keep.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Growing businesses relying heavily on word-of-mouth or running inconsistent promotions with unclear returns.",
    outcome:
      "Build a clear customer profile, persuasive value proposition and a practical 30-day channel plan.",
    deliverables: [
      "Ideal Customer & Buyer Insight Canvas",
      "Core Messaging & Positioning One-Pager",
      "30-Day Channel & Content Calendar Template",
      "Simple Campaign Budget & ROI Tracker",
      "Client Pitch & WhatsApp Follow-Up Scripts",
    ],
    previewTabs: [
      {
        id: "audience",
        label: "Customer Canvas",
        heading: "Know who buys and why they choose you",
        summary: "Replace broad guesswork with crisp buyer triggers, objections and decision criteria.",
        items: [
          { label: "Primary buyer", detail: "Operations manager or founder (10–60 staff)", status: "Core" },
          { label: "Urgent pain point", detail: "Unpredictable leads and missed sales targets", status: "High" },
          { label: "Proof that converts", detail: "Local case outcomes and transparent pricing", status: "Ready" },
        ],
      },
      {
        id: "message",
        label: "Messaging Guide",
        heading: "Say what matters in ten seconds",
        summary: "Consistent headlines, elevator pitches and offer framing across web, deck and social channels.",
        items: [
          { label: "Value statement", detail: "Outcome-first promise without jargon", status: "Drafted" },
          { label: "Objection handling", detail: "Three calm answers to price & timing pushback", status: "Tested" },
          { label: "Call to action", detail: "One low-friction next step per campaign", status: "Live" },
        ],
      },
      {
        id: "channels",
        label: "Channel Mix",
        heading: "Back channels that earn their keep",
        summary: "Focus limited time and budget on the two or three channels actually producing qualified enquiries.",
        items: [
          { label: "Direct referrals", detail: "Structured monthly partner check-in sequence", status: "60% share" },
          { label: "LinkedIn & search", detail: "Twice-weekly proof posts + clear service page", status: "25% share" },
          { label: "Email / WhatsApp", detail: "Warm reactivation campaign for past buyers", status: "15% share" },
        ],
      },
    ],
    metrics: [
      { label: "Reach", value: 86 },
      { label: "Clarity", value: 90 },
      { label: "ROI", value: 74 },
    ],
  },
  {
    id: "people",
    category: "People & Operations",
    tagline: "Build a team that works.",
    title: "People & Operations Kit",
    description:
      "Bring structure to hiring, onboarding, roles and operational routines as your business grows.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Founders stepping out of daily firefighting who need dependable roles, onboarding and standard routines.",
    outcome:
      "Establish clear ownership, repeatable SOPs and a structured 30-60-90 day onboarding experience.",
    deliverables: [
      "Role Scorecard & Accountability Matrix Template",
      "Structured Hiring & Interview Guide",
      "30-60-90 Day New Hire Onboarding Checklist",
      "Core Operations SOP Starter Library",
      "Weekly Team Meeting & KPI Pulse Agenda",
    ],
    previewTabs: [
      {
        id: "roles",
        label: "Role Scorecards",
        heading: "Every seat has clear ownership",
        summary: "Eliminate blurred responsibilities with outcome-driven role cards and decision boundaries.",
        items: [
          { label: "Accountabilities", detail: "Top 3 recurring results owned by the role", status: "Clear" },
          { label: "Success metrics", detail: "Two weekly numbers reviewed in team pulse", status: "Measured" },
          { label: "Escalation rule", detail: "What can be decided independently vs escalated", status: "Mapped" },
        ],
      },
      {
        id: "onboarding",
        label: "Onboarding",
        heading: "Ramp new hires in weeks, not months",
        summary: "Day-one essentials, systems access, shadowing plan and 30/60/90-day check-in prompts.",
        items: [
          { label: "Week 1 essentials", detail: "Tools, policies, culture brief & buddy pairing", status: "Checklist" },
          { label: "Day 30 milestone", detail: "First independent deliverable reviewed", status: "Milestone" },
          { label: "Day 90 review", detail: "Confirm fit, growth goals and KPI ownership", status: "Review" },
        ],
      },
      {
        id: "routines",
        label: "SOP Routines",
        heading: "Document once, deliver consistently",
        summary: "Turn repeatable delivery and customer service steps into simple checklists the team follows.",
        items: [
          { label: "Client handover SOP", detail: "Sales-to-delivery brief in under 15 minutes", status: "Standard" },
          { label: "Quality checklist", detail: "Pre-delivery sign-off before client handoff", status: "Active" },
          { label: "Weekly ops pulse", detail: "Blockers, capacity check and priority lock", status: "45 min" },
        ],
      },
    ],
    metrics: [
      { label: "Structure", value: 94 },
      { label: "Speed", value: 80 },
      { label: "Retention", value: 88 },
    ],
  },
  {
    id: "digital",
    category: "Digital Transformation",
    tagline: "Make technology work.",
    title: "Digital Readiness Kit",
    description:
      "Evaluate your current systems and choose tools that fit your business, budget and people.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Teams juggling disconnected spreadsheets, manual approvals or software purchases that never get adopted.",
    outcome:
      "Score your current tech stack, prioritize high-impact upgrades and choose fit-for-purpose software calmly.",
    deliverables: [
      "Business Systems & Digital Maturity Audit Scorecard",
      "Tool Selection & Vendor Comparison Matrix",
      "Data Security & Access Hygiene Checklist",
      "Budget-Tiered Tech Stack Roadmap (Starter to Scale)",
      "Team Software Adoption & Rollout Plan",
    ],
    previewTabs: [
      {
        id: "audit",
        label: "Systems Audit",
        heading: "Spot friction before buying software",
        summary: "Rate finance, sales, operations and reporting tools across reliability, integration and cost.",
        items: [
          { label: "Finance & invoicing", detail: "Move from manual sheets to cloud reconciliation", status: "Priority" },
          { label: "CRM & pipeline", detail: "Centralize leads outside personal chat threads", status: "High ROI" },
          { label: "File governance", detail: "Role-based folders and regular cloud backups", status: "Quick win" },
        ],
      },
      {
        id: "vendor",
        label: "Vendor Matrix",
        heading: "Compare tools on fit, not hype",
        summary: "Weighted criteria covering local payment support, ease of onboarding, reporting and total annual cost.",
        items: [
          { label: "Total cost of ownership", detail: "Licenses, setup, training & renewal terms", status: "Weighted" },
          { label: "Team adoption score", detail: "Can non-technical staff use it in week one?", status: "Critical" },
          { label: "Integration fit", detail: "Connects cleanly to accounting & email", status: "Checked" },
        ],
      },
      {
        id: "rollout",
        label: "Rollout Plan",
        heading: "Launch tools your team actually uses",
        summary: "Phased migration plan with internal champions, training bites and a 30-day adoption check.",
        items: [
          { label: "Data clean-up", detail: "Archive duplicates before importing live records", status: "Step 1" },
          { label: "Pilot cohort", detail: "Test workflow with 3 users for two weeks", status: "Step 2" },
          { label: "Full cut-over", detail: "Short guide video, Q&A and sunset old sheet", status: "Step 3" },
        ],
      },
    ],
    metrics: [
      { label: "Fit", value: 89 },
      { label: "Security", value: 82 },
      { label: "Adoption", value: 85 },
    ],
  },
];

export const BUNDLE_INFO = {
  id: "bundle" as const,
  category: "Complete Collection",
  title: "The Business Toolkit Bundle",
  description:
    "Four complementary kits for business owners ready to organize and grow.",
  price: 4500,
  originalPrice: 6000,
  savings: 1500,
  priceLabel: "KSh 4,500 once",
  deliverables: [
    "All 4 complete digital toolkits (Growth, Marketing, People & Digital)",
    "20+ editable templates, scorecards, calculators & scripts",
    "Unified 90-day implementation sequence showing which kit to run first",
    "Instant digital access in the proposed live shop (one-time fee)",
    "No recurring subscription or consultancy retainer required",
  ],
};

export type AssessmentOption = {
  id: string;
  label: string;
  score: 1 | 2 | 3;
};

export type AssessmentQuestion = {
  id: string;
  pillarLabel: string;
  dimension: PillarId;
  question: string;
  options: AssessmentOption[];
};

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "q1",
    pillarLabel: "GROWTH & STRATEGY",
    dimension: "growth",
    question: "How clear is your business growth plan for the next 90 days?",
    options: [
      { id: "q1-a", label: "I am not sure what to focus on", score: 1 },
      { id: "q1-b", label: "I have goals, but no weekly plan", score: 2 },
      { id: "q1-c", label: "I have clear targets and a review rhythm", score: 3 },
    ],
  },
  {
    id: "q2",
    pillarLabel: "MARKETING & COMMUNICATION",
    dimension: "marketing",
    question: "How consistently do you attract and convert your ideal customers?",
    options: [
      { id: "q2-a", label: "Mostly word-of-mouth with no clear message", score: 1 },
      { id: "q2-b", label: "We promote occasionally, but results are unpredictable", score: 2 },
      { id: "q2-c", label: "Clear audience, message and repeatable channel plan", score: 3 },
    ],
  },
  {
    id: "q3",
    pillarLabel: "PEOPLE & ROLES",
    dimension: "people",
    question: "How clearly are roles, onboarding and accountability defined?",
    options: [
      { id: "q3-a", label: "Key decisions and tasks mostly depend on me", score: 1 },
      { id: "q3-b", label: "Roles exist informally, with uneven onboarding", score: 2 },
      { id: "q3-c", label: "Written role scorecards and structured onboarding", score: 3 },
    ],
  },
  {
    id: "q4",
    pillarLabel: "OPERATIONS & ROUTINES",
    dimension: "people",
    question: "How smoothly do your core delivery and weekly routines run?",
    options: [
      { id: "q4-a", label: "We spend too much time firefighting urgent issues", score: 1 },
      { id: "q4-b", label: "Work gets done, but quality depends on who handles it", score: 2 },
      { id: "q4-c", label: "Documented routines, clear owners and steady tracking", score: 3 },
    ],
  },
  {
    id: "q5",
    pillarLabel: "DIGITAL TRANSFORMATION",
    dimension: "digital",
    question: "How well do your current systems and software support growth?",
    options: [
      { id: "q5-a", label: "Mostly spreadsheets, chats and manual tracking", score: 1 },
      { id: "q5-b", label: "Disconnected tools that duplicate manual effort", score: 2 },
      { id: "q5-c", label: "Right-sized systems adopted well by the team", score: 3 },
    ],
  },
];

export type ActionStatus = "Planned" | "In progress" | "Done";

export type PlannerAction = {
  id: string;
  week: string;
  action: string;
  owner: string;
  deadline: string;
  status: ActionStatus;
};

export type PlannerState = {
  businessName: string;
  priority: string;
  currentRevenue: number;
  targetRevenue: number;
  avgDealValue: number;
  conversionRate: number;
  profitMargin: number;
  actions: PlannerAction[];
};

export const DEFAULT_PLANNER_STATE: PlannerState = {
  businessName: "Sample small business",
  priority: "Increase repeat sales and build a predictable customer pipeline.",
  currentRevenue: 180000,
  targetRevenue: 250000,
  avgDealValue: 10000,
  conversionRate: 20,
  profitMargin: 25,
  actions: [
    {
      id: "act-1",
      week: "Week 1",
      action: "Segment top 25 past clients and draft a repeat-order check-in offer",
      owner: "Founder",
      deadline: "Day 7",
      status: "Done",
    },
    {
      id: "act-2",
      week: "Week 2",
      action: "Launch weekly pipeline review and contact 15 qualified warm leads",
      owner: "Sales Lead",
      deadline: "Day 14",
      status: "In progress",
    },
    {
      id: "act-3",
      week: "Week 3",
      action: "Standardize proposal follow-up sequence and review early conversion rate",
      owner: "Operations",
      deadline: "Day 21",
      status: "Planned",
    },
  ],
};

export function formatKsh(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return `KSh ${safe.toLocaleString("en-KE")}`;
}
