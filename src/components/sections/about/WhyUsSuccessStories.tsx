import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Building2, Stethoscope, Cpu, Radio, CheckCircle2, MapPin } from "lucide-react";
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
    sector: "Hospitality",
    badge: "KENYA · HOSPITALITY",
    title: "Getting a restaurant and lounge ready for opening",
    subtitle: "150-capacity venue · 45-person team · 10-week programme",
    challenge:
      "A 150-capacity restaurant and lounge needed to hire, onboard, and train a 45-person team while setting up core operating systems before opening.",
    solution:
      "Zen delivered a 10-week hiring, onboarding, and training programme alongside ERP, CRM, and HRM setup to prepare both team and systems for day one.",
    outcome:
      "The venue opened with its team trained and core operating systems ready.",
    icon: Building2,
    metrics: [
      { label: "Venue Capacity", value: "150" },
      { label: "Team Hired", value: "45 Staff" },
      { label: "Programme", value: "10 Weeks" }
    ]
  },
  {
    id: "nigeria-erp",
    region: "Nigeria to Kenya",
    sector: "ERP Software",
    badge: "NIGERIA TO KENYA · ERP",
    title: "Launching a Nigerian ERP business in Kenya",
    subtitle: "Market entry · Local marketing · Market launch",
    challenge:
      "A Nigerian ERP software business expanding into Kenya needed local marketing support and structured coordination to introduce its offering to the market.",
    solution:
      "Zen led local marketing planning and execution in Kenya to support awareness, positioning, and launch activities.",
    outcome:
      "Delivered a successful market launch for the ERP business in Kenya.",
    icon: Cpu,
    metrics: [
      { label: "Market Route", value: "NG → KE" },
      { label: "Focus Area", value: "Local Marketing" },
      { label: "Milestone", value: "Market Launch" }
    ]
  },
  {
    id: "kenya-healthcare",
    region: "Kenya",
    sector: "Healthcare",
    badge: "KENYA · HEALTHCARE",
    title: "Preparing a hospital group for a systems upgrade",
    subtitle: "Systems audit · Upgrade priorities · Partner tendering",
    challenge:
      "Ahead of anticipated funding, a hospital group needed clarity on which legacy systems to prioritise for upgrade and how to select the right technology partners.",
    solution:
      "Zen carried out a hospital group systems audit, defined upgrade priorities, documented partner requirements, and structured the tendering process.",
    outcome:
      "Equipped leadership with clear upgrade priorities, partner requirements, and a structured tendering process.",
    icon: Stethoscope,
    metrics: [
      { label: "Scope", value: "Systems Audit" },
      { label: "Roadmap", value: "Upgrade Priorities" },
      { label: "Procurement", value: "Tendering" }
    ]
  },
  {
    id: "somalia-ict",
    region: "Somalia",
    sector: "ICT",
    badge: "SOMALIA · ICT",
    title: "Supporting a consumer-to-B2B ICT transition",
    subtitle: "Consumer-to-B2B · Marketing upskilling · Launch execution",
    challenge:
      "An ICT provider moving from a consumer focus into B2B needed to build its marketing team's capability and prepare for its B2B launch.",
    solution:
      "Zen supported the consumer-to-B2B transition through marketing team upskilling and hands-on launch execution.",
    outcome:
      "Strengthened the marketing team's B2B readiness and executed the transition launch.",
    icon: Radio,
    metrics: [
      { label: "Transition", value: "B2C → B2B" },
      { label: "Capability", value: "Team Upskilling" },
      { label: "Delivery", value: "Launch Execution" }
    ]
  }
];

const SECTOR_TAGS = [
  "Hospitality",
  "Enterprise Software",
  "Healthcare",
  "ICT & Telecoms",
  "Growth-Stage Teams"
];

type WhyUsSuccessStoriesProps = {
  label?: string;
  title?: string;
  description?: string;
  className?: string;
};

export default function WhyUsSuccessStories({
  label = "CASE STUDIES · CLIENT WORK",
  title = "How We've Helped Clients Across East Africa",
  description = "Practical growth, marketing, people operations, and digital transformation advisory across Kenya, Nigeria, and Somalia.",
  className
}: WhyUsSuccessStoriesProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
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
      aria-label="Case Studies - Client Work"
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
              { id: "hospitality", label: "Hospitality" },
              { id: "healthcare", label: "Healthcare" },
              { id: "ict", label: "ICT" }
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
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

            return (
              <motion.div
                key={story.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={reduce || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                className="group relative flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,3vw,2.5rem)] transition-all duration-500 hover:border-accent/50 hover:shadow-[0_8px_30px_color-mix(in_srgb,var(--accent)_12%,transparent)]"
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

                    <div>
                      <strong className="font-semibold text-foreground">Zen Approach: </strong>
                      {story.solution}
                    </div>
                  </div>
                </div>

                {/* Outcome & Key Summary */}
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

                  {/* Scope Row */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                    {story.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-[var(--radius)] bg-background/50 p-2.5 border border-border/40">
                        <div className="font-mono text-xs font-bold text-accent">{metric.value}</div>
                        <div className="font-mono text-[0.625rem] text-muted-foreground uppercase tracking-wider mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sectors Strip */}
        <div className="mt-[clamp(3rem,6vw,5rem)] border-t border-border/70 pt-8 sm:pt-10">
          <p className="text-center font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Supporting growing businesses and enterprise teams across key sectors
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            {SECTOR_TAGS.map((sector) => (
              <div
                key={sector}
                className="group flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 transition-all duration-300 hover:border-accent/50 hover:bg-card"
              >
                <span className="font-mono text-xs font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                  {sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
