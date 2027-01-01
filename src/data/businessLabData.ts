export type PillarId = "growth" | "marketing" | "people" | "digital";

export type AssessmentAreaId =
  | "growth"
  | "marketing"
  | "people"
  | "finance"
  | "digital";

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
      "Turn one clear business priority into a structured 90-day execution plan with monthly financial targets, sales math and weekly review checkpoints.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "First Release",
    idealFor:
      "Founders, SME directors and commercial leads ready to replace vague annual goals with disciplined 90-day execution and measurable revenue targets.",
    outcome:
      "Walk away with one focused quarterly priority, reverse-engineered sales and margin targets, assigned owners and a weekly accountability rhythm.",
    deliverables: [
      "Editable 90-Day Strategic Focus & Priority Workbook (PDF & doc)",
      "Monthly Revenue, Lead & Margin Target Calculator (Excel / Sheets)",
      "Weekly Execution & Accountability Scorecard with RAG status",
      "Worked East African SME growth & cash-target example",
      "End-of-quarter review and next-cycle reset template",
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
      "Define your highest-value customer, sharpen your core message and build a focused channel plan that turns attention into qualified enquiries.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Growing businesses relying heavily on ad-hoc referrals or running inconsistent campaigns without clear messaging or conversion tracking.",
    outcome:
      "Leave with a sharp customer profile, consistent value proposition, repeatable 30-day outreach schedule and simple ROI tracker.",
    deliverables: [
      "Ideal Customer & Buyer Decision Canvas (editable worksheet)",
      "Core Messaging, Positioning & Offer One-Pager",
      "30-Day Channel & Content Calendar Template",
      "Campaign Budget, Lead Source & Conversion Tracker (Excel / Sheets)",
      "Sales Pitch, Referral & WhatsApp Follow-Up Script Pack",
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
      "Bring clarity to hiring, onboarding, role ownership and repeatable delivery routines so daily operations scale smoothly beyond the founder.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Founders and managers stepping back from daily firefighting who need dependable team ownership, faster onboarding and consistent delivery.",
    outcome:
      "Establish outcome-driven role scorecards, a structured 30-60-90 day onboarding plan and documented SOPs for core workflows.",
    deliverables: [
      "Role Scorecard & Decision-Rights Matrix Template",
      "Structured Hiring & Candidate Interview Guide",
      "30-60-90 Day New Hire Onboarding Checklist",
      "Core Operations & Client Handover SOP Starter Library",
      "Weekly Team Operations Pulse & KPI Review Agenda",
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
    category: "Technology",
    tagline: "Make technology work.",
    title: "Digital Readiness Kit",
    description:
      "Audit your current workflows, spot manual bottlenecks and select reliable, right-sized technology that fits your team, budget and security needs.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "Core Kit",
    idealFor:
      "Teams juggling disconnected spreadsheets, chat-based approvals or software tools that create duplication instead of saving time.",
    outcome:
      "Score your current systems honestly, compare vendors with weighted criteria and roll out new tools with strong team adoption.",
    deliverables: [
      "Business Systems & Technology Maturity Audit Scorecard",
      "Weighted Tool Selection & Vendor Comparison Matrix",
      "Data Security, Backup & Access Hygiene Checklist",
      "Budget-Tiered Tech Stack Roadmap (Starter to Scale)",
      "Phased Team Adoption, Pilot & Rollout Plan",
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
    "All four complementary kits in one cohesive system to structure growth, marketing, team operations and technology.",
  price: 4500,
  originalPrice: 6000,
  savings: 1500,
  priceLabel: "KSh 4,500 once",
  deliverables: [
    "All 4 complete digital toolkits (Growth & Strategy, Marketing & Communication, People & Operations, and Technology)",
    "20+ editable templates, scorecards, calculators, checklists & script packs",
    "Unified 90-day rollout sequence showing which kit to implement first",
    "One-time purchase with instant digital delivery in the proposed live shop",
    "Practical self-paced guidance — no subscription or retainer required",
  ],
};

export type AssessmentOption = {
  id: string;
  label: string;
  score: 1 | 2 | 3;
};

export type AssessmentAreaMeta = {
  id: AssessmentAreaId;
  label: string;
  recommendedKitId: PillarId;
  recommendationNote: string;
};

export const ASSESSMENT_AREAS: AssessmentAreaMeta[] = [
  {
    id: "growth",
    label: "Growth & Strategy",
    recommendedKitId: "growth",
    recommendationNote:
      "Lock in one focused 90-day priority, translate it into monthly milestones and keep a weekly leadership review rhythm.",
  },
  {
    id: "marketing",
    label: "Marketing & Communication",
    recommendedKitId: "marketing",
    recommendationNote:
      "Define your ideal buyer, sharpen your offer messaging and concentrate effort on channels that generate consistent enquiries.",
  },
  {
    id: "people",
    label: "People & Operations",
    recommendedKitId: "people",
    recommendationNote:
      "Clarify role scorecards, onboarding steps and repeatable operating routines so delivery runs smoothly beyond the founder.",
  },
  {
    id: "finance",
    label: "Financial Planning",
    recommendedKitId: "growth",
    recommendationNote:
      "Start with the 90-Day Business Growth Planner to build realistic revenue targets, deal-value math and margin checks. For deeper cash-flow or accounting work, ask about tailored Zen Advisory support.",
  },
  {
    id: "digital",
    label: "Technology",
    recommendedKitId: "digital",
    recommendationNote:
      "Audit your current workflows and select practical, secure tools your team will actually adopt without adding manual friction.",
  },
];

export type AssessmentQuestion = {
  id: string;
  pillarLabel: string;
  dimension: AssessmentAreaId;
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
    pillarLabel: "PEOPLE & OPERATIONS",
    dimension: "people",
    question: "How clearly are team roles, onboarding and core operating routines defined?",
    options: [
      { id: "q3-a", label: "Key decisions and delivery mostly depend on me", score: 1 },
      { id: "q3-b", label: "Roles exist informally, with uneven routines and handovers", score: 2 },
      { id: "q3-c", label: "Written role scorecards, onboarding and documented SOPs", score: 3 },
    ],
  },
  {
    id: "q4",
    pillarLabel: "FINANCIAL PLANNING",
    dimension: "finance",
    question: "How clearly do you track monthly revenue targets, margins and cash visibility?",
    options: [
      { id: "q4-a", label: "We mainly check bank balance without monthly forecasts", score: 1 },
      { id: "q4-b", label: "We track income and costs, but rarely review targets or margins", score: 2 },
      { id: "q4-c", label: "Clear monthly revenue goals, margin tracking and regular reviews", score: 3 },
    ],
  },
  {
    id: "q5",
    pillarLabel: "TECHNOLOGY",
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
