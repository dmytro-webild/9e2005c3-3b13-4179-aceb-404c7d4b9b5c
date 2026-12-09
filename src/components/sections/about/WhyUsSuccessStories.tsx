import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Building2, Stethoscope, Cpu, Globe, CheckCircle2, ChevronRight, MapPin } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SuccessStory = {
  id: string;
  region: string;
  sector: string;
  badge: string;
  title: string;
  subtitle: string;
  challenge: string;
  solution: string;
  outcome: string;
  icon: typeof Building2;
  metrics: { label: string; value: string }[];
};

const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "kenya-hospitality",
    region: "Kenya",
    sector: "Hospitality & HR",
    badge: "KENYA · HOSPITALITY · HR & OPENING READINESS",
    title: "Getting a restaurant and lounge ready for opening",
    subtitle: "150-capacity venue · 45-person team onboarded · 10-week pre-opening programme",
    challenge:
      "A 150-capacity venue in Kenya needed to recruit, onboard and train a 45-person team while putting its operating systems in place.",
    solution:
      "Zen designed a 10-week pre-opening programme. Hiring started with leadership and progressed to support roles. The programme covered pre-start administration, orientation and training by department, followed by two weeks of company standards training and mock service. Zen oversaw the installation of ERP, CRM and HR systems, onboarded marketing, bar and kitchen consultants, and clarified contractual obligations. The plan also set out salary bands, core HR policies and licensing requirements.",
    outcome:
      "The venue opened with a trained team and key systems in place. Zen supported the team before and after opening, with a roadmap for scaling operations.",
    icon: Building2,
    metrics: [
      { label: "Programme Duration", value: "10 Weeks" },
      { label: "Team Onboarded", value: "45 Staff" },
      { label: "Opening Readiness", value: "100%" }
    ]
  },
  {
    id: "nigeria-erp",
    region: "Nigeria to Kenya",
    sector: "ERP Software",
    badge: "NIGERIA TO KENYA · ERP SOFTWARE",
    title: "Launching a Nigerian ERP business in Kenya",
    subtitle: "Cross-border expansion · Local marketing management · Go-to-market execution",
    challenge:
      "A Nigerian enterprise software provider needed local marketing support and market alignment to launch in Kenya.",
    solution:
      "Zen managed the launch marketing strategy and its execution in Kenya. Our team localized the market position, coordinated stakeholder outreach, and managed end-to-end launch operations.",
    outcome:
      "The launch was successful, establishing immediate brand presence in Kenya, and the client was pleased with how it was delivered.",
    icon: Cpu,
    metrics: [
      { label: "Expansion Route", value: "Nigeria → Kenya" },
      { label: "Strategy & GTM", value: "End-to-End" },
      { label: "Market Launch", value: "Successful" }
    ]
  },
  {
    id: "kenya-healthcare",
    region: "Kenya",
    sector: "Healthcare",
    badge: "KENYA · HEALTHCARE · SYSTEMS AUDIT",
    title: "Preparing a hospital group for a systems upgrade",
    subtitle: "Multi-branch hospital group · IT infrastructure audit · Capital readiness",
    challenge:
      "With funding expected, a multi-branch Kenyan hospital group needed to know which legacy systems to upgrade to ensure operational efficiency.",
    solution:
      "Zen audited the legacy systems across all hospital branches, identifying operational bottlenecks, tech integration gaps, and priority upgrade pathways.",
    outcome:
      "Delivered a comprehensive technical roadmap and systems optimization plan, enabling seamless funding allocation and upgrade rollout.",
    icon: Stethoscope,
    metrics: [
      { label: "Audit Scope", value: "Multi-Branch" },
      { label: "Infrastructure", value: "Legacy IT & ERP" },
      { label: "Investment Status", value: "Funding Ready" }
    ]
  },
  {
    id: "somalia-advisory",
    region: "Somalia",
    sector: "Financial & Operational Advisory",
    badge: "SOMALIA · STRATEGIC & FINANCIAL ADVISORY",
    title: "Strategic expansion & institutional advisory in Somalia",
    subtitle: "Horn of Africa market entry · Financial governance · Compliance framework",
    challenge:
      "A regional enterprise required institutional financial controls, compliance alignment, and operational structures to navigate expansion in Somalia.",
    solution:
      "Zen structured financial management controls, regulatory risk frameworks, and operational readiness protocols tailored for the Somali market context.",
    outcome:
      "Secured institutional stability, strengthened financial integrity, and established a scalable operational presence in Somalia.",
    icon: Globe,
    metrics: [
      { label: "Regional Coverage", value: "Somalia" },
      { label: "Governance Model", value: "Financial Controls" },
      { label: "Operational Setup", value: "Turnkey" }
    ]
  }
];

const CLIENT_LOGOS = [
  { name: "KCB Group", tag: "Financial Services" },
  { name: "Equity Group", tag: "Banking & Capital" },
  { name: "Apex Capital", tag: "Private Equity" },
  { name: "Safari Growth", tag: "Ventures" },
  { name: "East Africa Healthcare", tag: "Hospitality & Care" }
];

type WhyUsSuccessStoriesProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function WhyUsSuccessStories({
  label = "WHY US · CLIENT SUCCESS STORIES",
  title = "How We've Helped Clients Across East Africa",
  description = "Proven strategic, financial, and operational advisory for enterprises navigating Kenya, Nigeria, Somalia, and key sectors like healthcare and hospitality.",
  className
}: WhyUsSuccessStoriesProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>("kenya-hospitality");
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "0px 0px -15% 0px" });

  const filteredStories =
    activeFilter === "all"
      ? SUCCESS_STORIES
      : SUCCESS_STORIES.filter(
          (s) =>
            s.region.toLowerCase().includes(activeFilter.toLowerCase()) ||
            s.sector.toLowerCase().includes(activeFilter.toLowerCase())
        );

  return (
    <section
      ref={sectionRef}
      aria-label="Why Us - Client Success Stories"
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && (
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent mb-3">
              {label}
            </p>
          )}

          <TerminalTitleSweep
            text={title}
            className="max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />

          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">
              {description}
            </p>
          )}

          {/* Region & Sector Filter Tabs */}
          <div className="mt-[clamp(1.75rem,3vw,2.5rem)] flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Stories" },
              { id: "kenya", label: "Kenya" },
              { id: "nigeria", label: "Nigeria" },
              { id: "somalia", label: "Somalia" },
              { id: "healthcare", label: "Healthcare" },
              { id: "hospitality", label: "Hospitality" }
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-4 py-2.5 rounded-[var(--radius-button)] transition-all duration-300 cursor-pointer border",
                    isActive
                      ? "bg-accent text-accent-foreground border-accent font-semibold shadow-[0_0_20px_color-mix(in_srgb,var(--accent)_30%,transparent)]"
                      : "bg-card/80 text-muted-foreground border-border hover:text-foreground hover:border-accent/40"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stories Grid / Cards */}
        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-2 lg:gap-8">
          {filteredStories.map((story, i) => {
            const Icon = story.icon;
            const isExpanded = expandedId === story.id;

            return (
              <motion.div
                key={story.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={reduce || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                className={cn(
                  "group relative flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,3vw,2.5rem)] transition-all duration-500 hover:border-accent/50 hover:shadow-[0_8px_30px_color-mix(in_srgb,var(--accent)_12%,transparent)]",
                  isExpanded ? "border-accent/50 bg-[color-mix(in_srgb,var(--card)_95%,var(--accent))]" : ""
                )}
              >
                <div>
                  {/* Top Header Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.725rem] font-semibold tracking-wider text-accent uppercase">
                      <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                      {story.badge}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Story Title & Subtitle */}
                  <h3 className="mt-4 text-[length:var(--text-h3)] leading-[1.15] text-foreground font-heading tracking-[-0.01em] group-hover:text-accent transition-colors duration-300">
                    {story.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-muted-foreground/90 tracking-wide">{story.subtitle}</p>

                  {/* Challenge & Solution Details */}
                  <div className="mt-4 space-y-3 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    <div>
                      <strong className="font-semibold text-foreground">Challenge: </strong>
                      {story.challenge}
                    </div>

                    <div className={cn("transition-all duration-300", !isExpanded && "line-clamp-3 lg:line-clamp-none")}>
                      <strong className="font-semibold text-foreground">Zen Approach: </strong>
                      {story.solution}
                    </div>
                  </div>
                </div>

                {/* Outcome & Key Metrics */}
                <div className="mt-6 border-t border-border/70 pt-4">
                  <div className="rounded-[calc(var(--radius-card)*0.5)] bg-deep/90 p-4 border border-border/60">
                    <div className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-semibold text-accent">Outcome: </strong>
                        {story.outcome}
                      </div>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                    {story.metrics.map((metric, idx) => (
                      <div key={idx} className="rounded-[var(--radius)] bg-background/50 p-2.5 border border-border/40">
                        <div className="font-mono text-xs font-bold text-accent">{metric.value}</div>
                        <div className="font-mono text-[0.625rem] text-muted-foreground uppercase tracking-wider mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Toggle Detailed View for Mobile */}
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : story.id)}
                    className="mt-4 flex w-full items-center justify-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-accent hover:underline lg:hidden cursor-pointer"
                  >
                    {isExpanded ? "Collapse Case Details" : "Read Full Case Detail"}
                    <ChevronRight className={cn("h-3.5 w-3.5 transition-transform duration-300", isExpanded && "rotate-90")} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Institutional Trust Footer / Logos */}
        <div className="mt-[clamp(3rem,6vw,5rem)] border-t border-border/70 pt-8 sm:pt-10">
          <p className="text-center font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Trusted by leading financial, corporate & healthcare institutions across East Africa
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {CLIENT_LOGOS.map((item, idx) => (
              <div
                key={idx}
                className="group flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 transition-all duration-300 hover:border-accent/50 hover:bg-card"
              >
                <span className="font-mono text-xs font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                  {item.name}
                </span>
                <span className="text-[0.65rem] text-muted-foreground font-mono">({item.tag})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
