import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  CreditCard,
  Download,
  FileEdit,
  FileSpreadsheet,
  FileText,
  Layers,
  Megaphone,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import ReadinessAssessment from "@/components/business-lab/ReadinessAssessment";
import GrowthPlanner from "@/components/business-lab/GrowthPlanner";
import ToolkitPreviewModal from "@/components/business-lab/ToolkitPreviewModal";
import {
  BUSINESS_LAB_FULL_SHOP_ENABLED,
  BUNDLE_INFO,
  TOOLKITS,
  ZEN_LOGO_URL,
  formatKsh,
  type PillarId,
  type ToolkitItem,
} from "@/data/businessLabData";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const PILLAR_ICONS: Record<PillarId, typeof TrendingUp> = {
  growth: TrendingUp,
  marketing: Megaphone,
  people: Users,
  digital: Cpu,
};

type DashboardWeek = "w1" | "w6" | "w12";

const HERO_DASHBOARD_STATES: Record<
  DashboardWeek,
  { label: string; revenueBar: number; revenueState: string; pipelineBar: number; pipelineState: string; actions: string; bars: number[] }
> = {
  w1: { label: "Week 1", revenueBar: 28, revenueState: "Baseline set", pipelineBar: 35, pipelineState: "Mapped", actions: "2 / 5", bars: [34, 46, 38, 55, 62] },
  w6: { label: "Week 6", revenueBar: 68, revenueState: "In progress", pipelineBar: 58, pipelineState: "Active", actions: "4 / 5", bars: [45, 58, 72, 66, 84] },
  w12: { label: "Week 12", revenueBar: 92, revenueState: "Review ready", pipelineBar: 86, pipelineState: "Steady", actions: "5 / 5", bars: [62, 74, 81, 90, 98] },
};

function ToolkitMiniMockup({ kit }: { kit: ToolkitItem }) {
  const Icon = PILLAR_ICONS[kit.id];
  const isDarkVariant = kit.id === "growth" || kit.id === "people";

  return (
    <div
      className={`relative overflow-hidden border-b border-border/70 p-5 ${
        isDarkVariant
          ? "bg-[linear-gradient(145deg,var(--deep)_0%,var(--secondary)_100%)]"
          : "bg-[linear-gradient(145deg,var(--muted)_0%,color-mix(in_srgb,var(--secondary)_85%,var(--accent)_15%)_100%)]"
      }`}
    >
      {/* Subtle architectural grid & diagonal sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--accent)_28%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--accent)_28%,transparent)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/15 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
      />

      <div className="relative flex items-center justify-between gap-2">
        <div className="flex size-9 items-center justify-center rounded-[var(--radius)] border border-accent/35 bg-accent/12 text-accent transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-4 w-4" />
        </div>
        <span className="rounded-full border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-muted-foreground">
          Illustrative mock-up
        </span>
      </div>

      <p className="relative mt-5 text-[1.45rem] leading-[1.08] tracking-[-0.02em] text-deep-foreground [font-family:var(--font-heading)]">
        {kit.tagline}
      </p>

      {/* Exact PDF + Excel format specs per toolkit */}
      <div className="relative mt-4 space-y-2">
        <div className="flex items-center gap-2.5 rounded-[calc(var(--radius)*0.75)] border border-border/70 bg-background/55 px-3 py-2">
          <FileText className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-foreground/90">
            {kit.pdfSpec}
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-[calc(var(--radius)*0.75)] border border-border/70 bg-background/55 px-3 py-2">
          <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-foreground/90">
            {kit.excelSpec}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BusinessLabPage() {
  const reduce = useReducedMotion();
  const [heroWeek, setHeroWeek] = useState<DashboardWeek>("w6");
  const [modalSelection, setModalSelection] = useState<ToolkitItem | "bundle" | null>(null);

  const dash = HERO_DASHBOARD_STATES[heroWeek];

  const openModal = (selection: ToolkitItem | "bundle") => {
    if (!BUSINESS_LAB_FULL_SHOP_ENABLED) return;
    setModalSelection(selection);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  if (!BUSINESS_LAB_FULL_SHOP_ENABLED) {
    return (
      <div className="relative bg-background text-foreground">
        {/* Subtle ambient top radial glow matching Zen's gold palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] [background:radial-gradient(ellipse_60%_45%_at_50%_15%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_72%)] print:hidden"
        />

        {/* Compact Launch Hero */}
        <div id="lab-hero" data-section="lab-hero" className="print:hidden">
          <section
            aria-label="Zen Business Lab Readiness Assessment"
            className="relative z-[1] pt-[6.75rem] pb-[clamp(1.5rem,2.5vw,2rem)] lg:pt-[9.5rem]"
          >
            <div className="mx-auto w-[var(--container)]">
              <div className="max-w-[56rem]">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EXPO_OUT }}
                  className="mb-3 flex items-center gap-2.5"
                >
                  <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
                  <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    Zen Business Lab
                  </span>
                </motion.div>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EXPO_OUT, delay: 0.06 }}
                  className="text-balance text-[length:var(--text-h1)] leading-[1.02] tracking-[-0.03em] text-deep-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                >
                  Where should your business focus in 2027?
                </motion.h1>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EXPO_OUT, delay: 0.14 }}
                  className="mt-3 max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
                >
                  Take our free five-question readiness assessment to uncover your score, priority focus area, and one practical starting action. Relevant toolkits are coming soon.
                </motion.p>
              </div>
            </div>
          </section>
        </div>

        {/* Immediate Free Five-Question Readiness Assessment */}
        <div
          id="lab-assessment"
          data-section="lab-assessment"
          className="scroll-mt-[6.5rem] border-t border-border/60 bg-card/20 lg:scroll-mt-[9rem]"
        >
          <ReadinessAssessment assessmentOnly />
        </div>

        {/* Compact Advisory Bridge CTA */}
        <div
          id="lab-cta"
          data-section="lab-cta"
          className="scroll-mt-[6.5rem] border-t border-border/60 lg:scroll-mt-[9rem] print:hidden"
        >
          <section
            aria-label="Zen Advisory Services"
            className="relative py-[clamp(3rem,5vw,4.5rem)] text-foreground"
          >
            <div className="mx-auto w-[var(--container)]">
              <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-accent/35 bg-[linear-gradient(135deg,var(--deep)_0%,var(--secondary)_100%)] p-[clamp(1.75rem,3.5vw,3rem)] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 bottom-0 h-56 w-56 rounded-full bg-accent/12 blur-3xl"
                />
                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-[36rem]">
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      Advisory Support
                    </p>
                    <h2 className="mt-2.5 text-balance text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.03em] text-deep-foreground [font-family:var(--font-heading)]">
                      Let’s discuss your next business move.
                    </h2>
                    <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                      For tailored strategy, implementation and ongoing advisory, our team supports growing businesses and enterprise teams across East Africa.
                    </p>
                  </div>

                  <Link
                    to="/#contact"
                    className="btn-primary min-h-[3.25rem] w-full shrink-0 px-8 lg:w-auto"
                  >
                    <p className="btn-label inline-flex items-center gap-2">
                      Contact Zen Advisory
                      <ArrowRight className="h-4 w-4" />
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-background text-foreground">
      {/* Subtle ambient top radial glow matching Zen's gold palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[46rem] [background:radial-gradient(ellipse_60%_50%_at_72%_18%,color-mix(in_srgb,var(--accent)_13%,transparent),transparent_70%)] print:hidden"
      />

      {/* 1. HERO SECTION */}
      <div id="lab-hero" data-section="lab-hero" className="print:hidden">
        <section
          aria-label="Zen Business Lab Hero"
          className="relative z-[1] pt-[clamp(7.75rem,14svh,10rem)] lg:pt-[clamp(9.75rem,16svh,11.5rem)] pb-[clamp(2.5rem,5vw,4rem)]"
        >
          <div className="mx-auto w-[var(--container)]">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Hero Left Copy */}
              <div className="flex flex-col items-start lg:col-span-6">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EXPO_OUT }}
                  className="mb-5 flex flex-wrap items-center gap-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-2 shrink-0 bg-accent" />
                    <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      Zen Business Lab
                    </span>
                  </div>
                  <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-foreground/90">
                    Private Concept
                  </span>
                </motion.div>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease: EXPO_OUT, delay: 0.08 }}
                  className="max-w-[12em] text-balance text-[length:min(var(--text-display),12.5vw)] leading-[0.98] tracking-[-0.035em] text-deep-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                >
                  Build a better business, one move at a time.
                </motion.h1>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.16 }}
                  className="mt-6 max-w-[33rem] text-pretty text-[length:var(--text-body)] leading-[1.55] text-muted-foreground"
                >
                  Expert-built digital tools for entrepreneurs who want clarity, structure and confidence to grow. Start where you are. Move forward at your own pace.
                </motion.p>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.24 }}
                  className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection("lab-assessment")}
                    className="btn-primary min-h-[3.25rem] px-7 tracking-[0.12375rem]"
                  >
                    <p className="btn-label">Find your starting point</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("lab-toolkits")}
                    className="btn-secondary min-h-[3.25rem] border border-border bg-card/70 px-7 tracking-[0.12375rem]"
                  >
                    <p className="btn-label">Explore the toolkits</p>
                  </button>
                </motion.div>

                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.34 }}
                  className="mt-5 flex items-center gap-2.5 text-xs text-muted-foreground"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  Practical guidance. No consultancy retainer required.
                </motion.p>

                {/* In-page quick jump links */}
                <nav
                  aria-label="Business Lab sections"
                  className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/70 pt-5"
                >
                  {[
                    { label: "Toolkits", target: "lab-toolkits" },
                    { label: "Free assessment", target: "lab-assessment" },
                    { label: "Planner preview", target: "lab-planner" },
                    { label: "How it works", target: "lab-how" },
                  ].map((item) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => scrollToSection(item.target)}
                      className="cursor-pointer font-mono text-[0.7rem] uppercase tracking-[var(--label-tracking)] text-muted-foreground transition-colors hover:text-accent"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Hero Right Interactive Product Mock-up & Animated Weekly Dashboard */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.18 }}
                className="relative mx-auto w-full max-w-[33rem] pb-0 sm:pb-16 lg:col-span-6 lg:max-w-none"
              >
                {/* Decorative faint orbital ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 top-6 h-[22rem] w-[22rem] rounded-full border border-accent/15 sm:h-[26rem] sm:w-[26rem]"
                />

                {/* Back Workbook Mock-up */}
                <motion.div
                  animate={reduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full rounded-[var(--radius-card)] border border-accent/30 bg-[linear-gradient(155deg,var(--secondary)_0%,var(--deep)_65%,var(--card)_100%)] p-6 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.8)] sm:w-[68%] sm:p-8 sm:-rotate-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[var(--label-tracking)] text-accent">
                      Zen Business Lab
                    </span>
                    <img
                      src={ZEN_LOGO_URL}
                      alt="Zen Advisory"
                      className="h-5 w-auto object-contain opacity-90"
                    />
                  </div>
                  <p className="mt-7 text-[clamp(2rem,3.4vw,2.85rem)] leading-[0.98] tracking-[-0.03em] text-deep-foreground [font-family:var(--font-heading)]">
                    Your next
                    <br />
                    <span className="text-accent">90 days.</span>
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Business growth planner
                  </p>

                  {/* Decorative workbook mini bar chart */}
                  <div className="mt-6 flex h-12 items-end gap-1.5 border-t border-border/60 pt-4">
                    {dash.bars.map((h, i) => (
                      <motion.div
                        key={`wkbar-${i}`}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.55, ease: EXPO_OUT }}
                        className="flex-1 rounded-t-[2px] bg-gradient-to-t from-accent/25 to-accent/75"
                      />
                    ))}
                  </div>
                  <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                    Plan · Act · Review
                  </p>
                </motion.div>

                {/* Front Overlapping Interactive Weekly Dashboard Card */}
                <div className="relative mt-5 w-full rounded-[var(--radius-card)] border border-accent/40 bg-deep/95 p-5 shadow-[0_24px_65px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[60%] sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      Your Weekly Dashboard
                    </span>
                    <div className="flex gap-1">
                      {(["w1", "w6", "w12"] as DashboardWeek[]).map((wk) => (
                        <button
                          key={wk}
                          type="button"
                          onClick={() => setHeroWeek(wk)}
                          className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase transition-colors ${
                            heroWeek === wk
                              ? "bg-accent text-accent-foreground"
                              : "bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {wk.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-2 text-[1.45rem] leading-tight text-deep-foreground [font-family:var(--font-heading)]">
                    From ambition to action
                  </h2>

                  <div className="mt-4 space-y-3.5">
                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-muted-foreground">Revenue goal</span>
                        <span className="font-mono text-[0.7rem] font-semibold text-foreground">{dash.revenueState}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-border/80">
                        <motion.div
                          className="h-full rounded-full bg-accent"
                          animate={{ width: `${dash.revenueBar}%` }}
                          transition={{ duration: reduce ? 0 : 0.55, ease: EXPO_OUT }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-muted-foreground">Sales pipeline</span>
                        <span className="font-mono text-[0.7rem] font-semibold text-foreground">{dash.pipelineState}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-border/80">
                        <motion.div
                          className="h-full rounded-full bg-accent/70"
                          animate={{ width: `${dash.pipelineBar}%` }}
                          transition={{ duration: reduce ? 0 : 0.55, delay: 0.06, ease: EXPO_OUT }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/70 pt-3">
                      <span className="text-xs text-muted-foreground">Priority actions</span>
                      <span className="font-mono text-sm font-semibold text-accent">
                        {dash.actions}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[0.65rem] text-muted-foreground">
                    Illustrative mock-up · editable preview ({dash.label})
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Prototype notice bar + 4 value pillars */}
        <div className="border-y border-border/80 bg-accent/10">
          <div className="mx-auto w-[var(--container)] py-2.5 text-center font-mono text-[0.6875rem] uppercase tracking-wider text-accent">
            Review prototype · Proposed prices · Demo checkout only (Payhip links ready when live)
          </div>
        </div>
        <div className="border-b border-border/70 bg-card/45">
          <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-4 py-5 lg:grid-cols-4">
            {[
              { icon: Award, label: "Expert-built PDF & Excel pairs" },
              { icon: FileEdit, label: "Editable Excel workbooks" },
              { icon: Download, label: "ZIP bundle with Start Here guide" },
              { icon: CreditCard, label: "One-time purchase · KSh 1,500 each" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 text-xs sm:text-sm">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-foreground/90">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. THE DIGITAL TOOLKIT COLLECTION */}
      <div id="lab-toolkits" data-section="lab-toolkits" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem] print:hidden">
        <section
          aria-label="The Digital Toolkit Collection"
          className="relative py-[var(--section-space)] text-foreground"
        >
          <div className="mx-auto w-[var(--container)]">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                  The Digital Toolkit Collection
                </p>
                <TerminalTitleSweep
                  text="Real tools for real business challenges."
                  className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                />
              </div>
              <p className="max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-5 lg:justify-self-end">
                Start with the area that needs attention most. Each kit takes you from a business question to a practical decision, with examples, templates and step-by-step guidance.
              </p>
            </div>

            {/* 4 Toolkit Product Cards */}
            <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 xl:grid-cols-4">
              {TOOLKITS.map((kit, index) => (
                <motion.article
                  key={kit.id}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.65, delay: index * 0.08, ease: EXPO_OUT }}
                  className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card transition-all duration-400 hover:border-accent/55 hover:shadow-[0_12px_40px_color-mix(in_srgb,var(--accent)_14%,transparent)]"
                >
                  <ToolkitMiniMockup kit={kit} />

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      {kit.category}
                    </p>
                    <h3 className="mt-2 text-[1.55rem] leading-[1.15] tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                      {kit.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[0.6875rem] text-foreground/80">
                      {kit.formatSpec}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {kit.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="mb-4 flex items-baseline justify-between border-t border-border/70 pt-4">
                        <span className="font-mono text-lg font-semibold text-foreground">
                          {kit.priceLabel}
                        </span>
                        <span className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                          One-time
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openModal(kit)}
                        className="btn-secondary min-h-[2.875rem] w-full border border-border bg-deep transition-colors hover:border-accent/60"
                      >
                        <p className="btn-label">Preview toolkit</p>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Bundle Card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, ease: EXPO_OUT }}
              className="relative mt-[var(--gap)] overflow-hidden rounded-[var(--radius-card)] border border-accent/40 bg-[linear-gradient(125deg,var(--card)_0%,var(--secondary)_60%,color-mix(in_srgb,var(--secondary)_88%,var(--accent)_12%)_100%)] p-[clamp(1.5rem,3.5vw,2.75rem)] shadow-[0_18px_50px_-20px_color-mix(in_srgb,var(--accent)_22%,transparent)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-accent/12 blur-3xl"
              />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-[calc(var(--radius-card)*0.55)] border border-accent/40 bg-accent/15 text-accent">
                    <Layers className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                        {BUNDLE_INFO.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-accent">
                        <Sparkles className="h-3 w-3" />
                        Save {formatKsh(BUNDLE_INFO.savings)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[length:var(--text-h3)] leading-tight text-deep-foreground [font-family:var(--font-heading)]">
                      {BUNDLE_INFO.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {BUNDLE_INFO.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:shrink-0">
                  <div className="sm:text-right">
                    <p className="font-mono text-xs text-muted-foreground line-through">
                      {formatKsh(BUNDLE_INFO.originalPrice)} separately
                    </p>
                    <p className="font-mono text-2xl font-semibold text-accent">
                      {BUNDLE_INFO.priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("bundle")}
                    className="btn-primary min-h-[3.25rem] px-7"
                  >
                    <p className="btn-label">Preview bundle</p>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* 3. FREE READINESS ASSESSMENT */}
      <div id="lab-assessment" data-section="lab-assessment" className="scroll-mt-[6.5rem] border-t border-border/60 bg-card/25 lg:scroll-mt-[9rem] print:hidden">
        <ReadinessAssessment
          assessmentOnly={false}
          onPreviewToolkit={(selection) => openModal(selection)}
          onJumpToPlanner={() => scrollToSection("lab-planner")}
        />
      </div>

      {/* 4. INTERACTIVE 90-DAY BUSINESS GROWTH PLANNER */}
      <div id="lab-planner" data-section="lab-planner" className="scroll-mt-[6.5rem] border-t border-border/60 lg:scroll-mt-[9rem] print:border-t-0">
        <GrowthPlanner />
      </div>

      {/* 5. HOW IT WORKS */}
      <div id="lab-how" data-section="lab-how" className="scroll-mt-[6.5rem] border-t border-border/60 bg-card/25 lg:scroll-mt-[9rem] print:hidden">
        <section
          aria-label="How It Works"
          className="relative py-[var(--section-space)] text-foreground"
        >
          <div className="mx-auto w-[var(--container)]">
            <div className="max-w-[44rem]">
              <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                How It Works
              </p>
              <TerminalTitleSweep
                text="Accessible guidance. Clear next steps."
                className="text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
              />
            </div>

            <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[var(--gap)] md:grid-cols-3">
              {[
                {
                  num: "01",
                  icon: ClipboardCheck,
                  title: "Find the right tool",
                  desc: "Take the free assessment or browse the collection and preview exactly what’s included.",
                },
                {
                  num: "02",
                  icon: CreditCard,
                  title: "Purchase once",
                  desc: "Demo checkout only in this review prototype. When live, each kit and the bundle link to external Payhip checkout for a one-time purchase.",
                },
                {
                  num: "03",
                  icon: Rocket,
                  title: "Get moving",
                  desc: "Download your digital resources, learn at your own pace and bring questions to an optional clinic.",
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: EXPO_OUT }}
                    className="group relative rounded-[var(--radius-card)] border border-border bg-deep p-[clamp(1.5rem,3vw,2.25rem)] transition-all duration-300 hover:border-accent/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-[var(--radius)] border border-accent/30 bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[length:var(--text-h3)] leading-tight text-deep-foreground [font-family:var(--font-heading)]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 6. ADVISORY BRIDGE CTA */}
      <div id="lab-cta" data-section="lab-cta" className="scroll-mt-[6.5rem] border-t border-border/60 lg:scroll-mt-[9rem] print:hidden">
        <section
          aria-label="Zen Advisory Services"
          className="relative py-[var(--section-space)] text-foreground"
        >
          <div className="mx-auto w-[var(--container)]">
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-accent/35 bg-[linear-gradient(135deg,var(--deep)_0%,var(--secondary)_100%)] p-[clamp(2rem,4.5vw,3.75rem)] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 bottom-0 h-56 w-56 rounded-full bg-accent/12 blur-3xl"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-[38rem]">
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    Need more than a toolkit?
                  </p>
                  <h2 className="mt-3 text-balance text-[length:var(--text-h2)] leading-[1.06] tracking-[-0.03em] text-deep-foreground [font-family:var(--font-heading)]">
                    Let’s discuss your next business move.
                  </h2>
                  <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                    For tailored strategy, implementation and ongoing advisory, our consultancy services remain available for growing businesses and enterprise teams.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    {["Nairobi-based", "East African expertise", "Pan-African ambition"].map(
                      (tag) => (
                        <span key={tag} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <Link
                  to="/#platform"
                  className="btn-primary min-h-[3.5rem] w-full shrink-0 px-8 lg:w-auto"
                >
                  <p className="btn-label inline-flex items-center gap-2">
                    Explore Zen advisory services
                    <ArrowRight className="h-4 w-4" />
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Toolkit & Demo Checkout Modal */}
      <ToolkitPreviewModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onSelectBundle={() => setModalSelection("bundle")}
        onJumpToPlanner={() => scrollToSection("lab-planner")}
      />
    </div>
  );
}
