/**
 * Launch setting for /business-lab.
 * Set to `false` for public assessment-only launch mode.
 * Flip to `true` later to re-activate the full toolkit catalogue, planner, bundle and checkout experience.
 */
export const BUSINESS_LAB_FULL_SHOP_ENABLED = false;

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
  formatSpec: string;
  pdfSpec: string;
  excelSpec: string;
  idealFor: string;
  outcome: string;
  deliverables: string[];
  /** Optional external Payhip checkout link. Leave unset while in demo mode. */
  payhipUrl?: string;
  previewTabs: {
    id: string;
    label: string;
    heading: string;
    summary: string;
    items: { label: string; detail: string; status?: string }[];
  }[];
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
      "Turn one clear business priority into a structured 90-day execution plan with monthly targets, sales calculations and weekly review checkpoints.",
    price: 1500,
    priceLabel: "KSh 1,500",
    badge: "25-page PDF + 7-sheet Excel",
    formatSpec: "25-page PDF + 7-sheet Excel",
    pdfSpec: "25-page PDF",
    excelSpec: "7-sheet Excel",
    idealFor:
      "Founders, SME directors and commercial leads ready to replace vague annual goals with disciplined 90-day execution and measurable revenue targets.",
    outcome:
      "Walk away with one focused quarterly priority, reverse-engineered sales targets, assigned owners and a weekly accountability rhythm.",
    deliverables: [
      "25-page PDF guide covering direction, 90-day focus and weekly review rhythm",
      "7-sheet Excel workbook with revenue, sales and action-tracking templates",
      "Worked illustrative small-business planning example",
      "One-time purchase · instant digital download once live",
    ],
    previewTabs: [
      {
        id: "focus",
        label: "Direction Sheet",
        heading: "One priority. Measurable outcome.",
        summary: "Illustrative view: strip away distractions and lock in the single move that matters over 90 days.",
        items: [
          { label: "North-star objective", detail: "Increase repeat orders from existing accounts", status: "Active" },
          { label: "Core customer segment", detail: "Repeat B2B accounts in Nairobi metro", status: "Defined" },
          { label: "Review rhythm", detail: "Every Monday, 30-minute leadership check-in", status: "Scheduled" },
        ],
      },
      {
        id: "numbers",
        label: "Target Math",
        heading: "Reverse-engineer the sales goal",
        summary: "Illustrative view: connect your revenue target directly to average sale value, conversion and weekly activity.",
        items: [
          { label: "Monthly revenue gap", detail: "Example gap entered in the Excel calculator", status: "Formula" },
          { label: "Additional sales needed", detail: "Gap divided by average sale value", status: "Auto" },
          { label: "Weekly lead cadence", detail: "Derived from target sales and conversion input", status: "Goal" },
        ],
      },
      {
        id: "review",
        label: "Weekly Review",
        heading: "Keep momentum every Friday",
        summary: "Illustrative view: simple status tracker to spot bottlenecks early and reassign owners before weeks slip.",
        items: [
          { label: "Pipeline check", detail: "Compare actual qualified leads against target", status: "On track" },
          { label: "Bottleneck log", detail: "Flag stalled proposals over 14 days old", status: "Watch" },
          { label: "Next week top 3", detail: "Assign owner, action and exact Friday deadline", status: "Ready" },
        ],
      },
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
    badge: "13-page PDF + 6-sheet Excel",
    formatSpec: "13-page PDF + 6-sheet Excel",
    pdfSpec: "13-page PDF",
    excelSpec: "6-sheet Excel",
    idealFor:
      "Growing businesses relying heavily on ad-hoc referrals or running inconsistent campaigns without clear messaging or tracking.",
    outcome:
      "Leave with a sharp customer profile, consistent value proposition, repeatable channel schedule and campaign tracking workbook.",
    deliverables: [
      "13-page PDF guide covering buyer focus, messaging and channel planning",
      "6-sheet Excel workbook for content scheduling and lead-source tracking",
      "Illustrative positioning and campaign planning examples",
      "One-time purchase · instant digital download once live",
    ],
    previewTabs: [
      {
        id: "audience",
        label: "Customer Canvas",
        heading: "Know who buys and why they choose you",
        summary: "Illustrative view: replace broad guesswork with clear buyer triggers, objections and decision criteria.",
        items: [
          { label: "Primary buyer", detail: "Operations manager or founder", status: "Core" },
          { label: "Urgent pain point", detail: "Unpredictable leads and uneven sales pipeline", status: "High" },
          { label: "Proof that converts", detail: "Relevant client outcomes and clear scope", status: "Ready" },
        ],
      },
      {
        id: "message",
        label: "Messaging Guide",
        heading: "Say what matters clearly",
        summary: "Illustrative view: consistent headlines, offer framing and calls to action across channels.",
        items: [
          { label: "Value statement", detail: "Outcome-first promise without jargon", status: "Drafted" },
          { label: "Objection prompts", detail: "Clear responses to price and timing questions", status: "Mapped" },
          { label: "Call to action", detail: "One low-friction next step per campaign", status: "Live" },
        ],
      },
      {
        id: "channels",
        label: "Channel Mix",
        heading: "Back channels that earn their keep",
        summary: "Illustrative view: focus limited time and budget on the channels bringing qualified enquiries.",
        items: [
          { label: "Direct referrals", detail: "Structured monthly partner check-in sequence", status: "Primary" },
          { label: "LinkedIn & search", detail: "Regular updates paired with a clear service page", status: "Active" },
          { label: "Email / direct outreach", detail: "Warm reactivation sequence for past buyers", status: "Planned" },
        ],
      },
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
    badge: "12-page PDF + 10-sheet Excel",
    formatSpec: "12-page PDF + 10-sheet Excel",
    pdfSpec: "12-page PDF",
    excelSpec: "10-sheet Excel",
    idealFor:
      "Founders and managers stepping back from daily firefighting who need dependable team ownership, faster onboarding and consistent delivery.",
    outcome:
      "Establish outcome-driven role scorecards, a structured onboarding plan and repeatable routines for core workflows.",
    deliverables: [
      "12-page PDF guide covering hiring, role clarity and onboarding",
      "10-sheet Excel workbook for role tracking, onboarding checklists and team routines",
      "Illustrative operations handover and review structures",
      "One-time purchase · instant digital download once live",
    ],
    previewTabs: [
      {
        id: "roles",
        label: "Role Scorecards",
        heading: "Every seat has clear ownership",
        summary: "Illustrative view: reduce blurred responsibilities with outcome-driven role cards and decision boundaries.",
        items: [
          { label: "Accountabilities", detail: "Key recurring results owned by the role", status: "Clear" },
          { label: "Success measures", detail: "Core numbers reviewed in the team pulse", status: "Tracked" },
          { label: "Escalation rule", detail: "What can be decided independently vs escalated", status: "Mapped" },
        ],
      },
      {
        id: "onboarding",
        label: "Onboarding",
        heading: "Ramp new hires cleanly",
        summary: "Illustrative view: day-one essentials, systems access, shadowing plan and check-in milestones.",
        items: [
          { label: "Week 1 essentials", detail: "Tools, policies, culture brief and buddy pairing", status: "Checklist" },
          { label: "Day 30 milestone", detail: "First independent deliverable reviewed", status: "Milestone" },
          { label: "Day 90 review", detail: "Confirm fit, growth goals and KPI ownership", status: "Review" },
        ],
      },
      {
        id: "routines",
        label: "SOP Routines",
        heading: "Document once, deliver consistently",
        summary: "Illustrative view: turn repeatable delivery and customer service steps into simple checklists.",
        items: [
          { label: "Client handover", detail: "Sales-to-delivery brief checklist", status: "Standard" },
          { label: "Quality checklist", detail: "Pre-delivery sign-off before client handoff", status: "Active" },
          { label: "Weekly ops pulse", detail: "Blockers, capacity check and priority lock", status: "45 min" },
        ],
      },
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
    badge: "11-page PDF + 8-sheet Excel",
    formatSpec: "11-page PDF + 8-sheet Excel",
    pdfSpec: "11-page PDF",
    excelSpec: "8-sheet Excel",
    idealFor:
      "Teams juggling disconnected spreadsheets, chat-based approvals or software tools that create duplication instead of saving time.",
    outcome:
      "Assess your current systems honestly, compare vendors with structured criteria and roll out new tools with strong team adoption.",
    deliverables: [
      "11-page PDF guide covering systems audit, selection and rollout",
      "8-sheet Excel workbook for audit scoring, vendor comparison and adoption tracking",
      "Illustrative technology hygiene and phased rollout checklists",
      "One-time purchase · instant digital download once live",
    ],
    previewTabs: [
      {
        id: "audit",
        label: "Systems Audit",
        heading: "Spot friction before buying software",
        summary: "Illustrative view: review finance, sales, operations and reporting tools across reliability and fit.",
        items: [
          { label: "Finance & invoicing", detail: "Review manual sheets vs cloud workflows", status: "Priority" },
          { label: "CRM & pipeline", detail: "Centralize leads outside personal chat threads", status: "Focus" },
          { label: "File governance", detail: "Role-based folders and regular cloud backups", status: "Quick win" },
        ],
      },
      {
        id: "vendor",
        label: "Vendor Matrix",
        heading: "Compare tools on fit, not hype",
        summary: "Illustrative view: structured criteria covering onboarding, reporting, security and total cost.",
        items: [
          { label: "Total cost of ownership", detail: "Licenses, setup, training and renewal terms", status: "Weighted" },
          { label: "Team adoption fit", detail: "Usability for non-technical team members", status: "Critical" },
          { label: "Integration fit", detail: "Compatibility with accounting and email tools", status: "Checked" },
        ],
      },
      {
        id: "rollout",
        label: "Rollout Plan",
        heading: "Launch tools your team actually uses",
        summary: "Illustrative view: phased migration plan with internal champions, training and adoption reviews.",
        items: [
          { label: "Data clean-up", detail: "Archive duplicates before importing live records", status: "Step 1" },
          { label: "Pilot cohort", detail: "Test workflow with a small user group first", status: "Step 2" },
          { label: "Full cut-over", detail: "Short guide, Q&A and retire legacy sheet", status: "Step 3" },
        ],
      },
    ],
  },
];

export type BundleInfo = {
  id: "bundle";
  category: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  savings: number;
  priceLabel: string;
  /** Optional external Payhip checkout link. Leave unset while in demo mode. */
  payhipUrl?: string;
  deliverables: string[];
};

export const BUNDLE_INFO: BundleInfo = {
  id: "bundle",
  category: "Complete Collection",
  title: "The Business Toolkit Bundle",
  description:
    "Four PDF/Excel toolkit pairs bundled in one ZIP archive, including the free 2-page check and a Start Here guide.",
  price: 4500,
  originalPrice: 6000,
  savings: 1500,
  priceLabel: "KSh 4,500 once",
  payhipUrl: undefined,
  deliverables: [
    "All four PDF/Excel pairs (Growth Planner, Marketing & Communication, People & Operations, Digital Readiness)",
    "Free 2-page business readiness check",
    "Start Here guide explaining where to begin and how the four kits fit together",
    "Packaged as a single convenient ZIP download",
    "One-time purchase · Payhip checkout link ready to connect when live",
  ],
};

export type AssessmentOption = {
  id: string;
  label: string;
  score: 0 | 1 | 2;
};

export type AssessmentAreaMeta = {
  id: AssessmentAreaId;
  label: string;
  recommendedKitId: PillarId;
  recommendationNote: string;
  startingAction: string;
};

export const ASSESSMENT_AREAS: AssessmentAreaMeta[] = [
  {
    id: "growth",
    label: "Growth & Strategy",
    recommendedKitId: "growth",
    recommendationNote:
      "Start with the 90-Day Business Growth Planner to lock in one focused priority, translate it into monthly milestones and keep a weekly review rhythm.",
    startingAction:
      "Write down one measurable 90-day growth priority, define the customer segment it serves, and set a weekly 30-minute check-in to review progress against it.",
  },
  {
    id: "marketing",
    label: "Marketing & Communication",
    recommendedKitId: "marketing",
    recommendationNote:
      "Start with the Marketing & Communication Kit to define your ideal buyer, sharpen your offer messaging and focus on channels that bring consistent enquiries.",
    startingAction:
      "List your top three customer questions, rewrite your core offer in plain outcome-focused language, and commit to one repeatable weekly outreach or content channel.",
  },
  {
    id: "people",
    label: "People & Operations",
    recommendedKitId: "people",
    recommendationNote:
      "Start with the People & Operations Kit to clarify role scorecards, onboarding steps and repeatable operating routines beyond the founder.",
    startingAction:
      "Pick the one recurring workflow that still depends most on you, draft a simple step-by-step handover checklist for it, and assign one clear owner.",
  },
  {
    id: "finance",
    label: "Financial Planning",
    recommendedKitId: "growth",
    recommendationNote:
      "Start with the 90-Day Business Growth Planner to build realistic revenue targets, deal-value math and monthly planning habits. For deeper financial work, reach out for tailored Zen Advisory support.",
    startingAction:
      "Set a clear monthly revenue target alongside your top five recurring costs, and book a 30-minute end-of-month review to compare actual figures against plan.",
  },
  {
    id: "digital",
    label: "Technology",
    recommendedKitId: "digital",
    recommendationNote:
      "Start with the Digital Readiness Kit to audit current workflows and select practical, secure tools your team will actually adopt.",
    startingAction:
      "List every spreadsheet, chat thread, and software tool your team uses this week, flag the single biggest manual bottleneck, and standardize how that record is kept.",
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
      { id: "q1-a", label: "I am not sure what to focus on", score: 0 },
      { id: "q1-b", label: "I have goals, but no weekly plan", score: 1 },
      { id: "q1-c", label: "I have clear targets and a review rhythm", score: 2 },
    ],
  },
  {
    id: "q2",
    pillarLabel: "MARKETING & COMMUNICATION",
    dimension: "marketing",
    question: "How consistently do you attract and convert your ideal customers?",
    options: [
      { id: "q2-a", label: "Mostly word-of-mouth with no clear message", score: 0 },
      { id: "q2-b", label: "We promote occasionally, but results are unpredictable", score: 1 },
      { id: "q2-c", label: "Clear audience, message and repeatable channel plan", score: 2 },
    ],
  },
  {
    id: "q3",
    pillarLabel: "PEOPLE & OPERATIONS",
    dimension: "people",
    question: "How clearly are team roles, onboarding and core operating routines defined?",
    options: [
      { id: "q3-a", label: "Key decisions and delivery mostly depend on me", score: 0 },
      { id: "q3-b", label: "Roles exist informally, with uneven routines and handovers", score: 1 },
      { id: "q3-c", label: "Written role scorecards, onboarding and documented SOPs", score: 2 },
    ],
  },
  {
    id: "q4",
    pillarLabel: "FINANCIAL PLANNING",
    dimension: "finance",
    question: "How clearly do you track monthly revenue targets, margins and cash visibility?",
    options: [
      { id: "q4-a", label: "We mainly check bank balance without monthly forecasts", score: 0 },
      { id: "q4-b", label: "We track income and costs, but rarely review targets or margins", score: 1 },
      { id: "q4-c", label: "Clear monthly revenue goals, margin tracking and regular reviews", score: 2 },
    ],
  },
  {
    id: "q5",
    pillarLabel: "TECHNOLOGY",
    dimension: "digital",
    question: "How well do your current systems and software support growth?",
    options: [
      { id: "q5-a", label: "Mostly spreadsheets, chats and manual tracking", score: 0 },
      { id: "q5-b", label: "Disconnected tools that duplicate manual effort", score: 1 },
      { id: "q5-c", label: "Right-sized systems adopted well by the team", score: 2 },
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
