import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  TrendingUp,
  Calculator,
  CheckSquare,
  Target,
} from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import {
  BUSINESS_LAB_FULL_SHOP_ENABLED,
  DEFAULT_PLANNER_STATE,
  formatKsh,
  type ActionStatus,
  type PlannerAction,
  type PlannerState,
} from "@/data/businessLabData";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

type PlannerTab = "direction" | "numbers" | "actions";

const STATUS_STYLES: Record<ActionStatus, string> = {
  Planned: "border-border bg-background/70 text-muted-foreground",
  "In progress": "border-accent/45 bg-accent/15 text-accent",
  Done: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
};

const NEXT_STATUS: Record<ActionStatus, ActionStatus> = {
  Planned: "In progress",
  "In progress": "Done",
  Done: "Planned",
};

export default function GrowthPlanner() {
  if (!BUSINESS_LAB_FULL_SHOP_ENABLED) {
    return null;
  }
  return <GrowthPlannerContent />;
}

function GrowthPlannerContent() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<PlannerTab>("direction");
  const [planner, setPlanner] = useState<PlannerState>(() => ({
    ...DEFAULT_PLANNER_STATE,
    actions: DEFAULT_PLANNER_STATE.actions.map((a) => ({ ...a })),
  }));
  const [newActionText, setNewActionText] = useState("");
  const [newOwner, setNewOwner] = useState("Team");
  const [newDeadline, setNewDeadline] = useState("Day 28");

  const metrics = useMemo(() => {
    const current = Math.max(0, planner.currentRevenue);
    const target = Math.max(0, planner.targetRevenue);
    const gap = target - current;
    const growthPct = current > 0 ? (gap / current) * 100 : 0;
    const dealValue = Math.max(1, planner.avgDealValue);
    const convRate = Math.min(100, Math.max(1, planner.conversionRate));
    const margin = Math.min(100, Math.max(0, planner.profitMargin));

    const extraSales = gap > 0 ? Math.ceil(gap / dealValue) : 0;
    const totalSales = target > 0 ? Math.ceil(target / dealValue) : 0;
    const monthlyLeads = totalSales > 0 ? Math.ceil(totalSales / (convRate / 100)) : 0;
    const weeklyLeads = monthlyLeads > 0 ? Math.ceil(monthlyLeads / 4.33) : 0;
    const estProfit = target * (margin / 100);
    const quarterRevenue = target * 3;

    const month1 = current + gap * 0.3;
    const month2 = current + gap * 0.65;
    const ramp = [
      { label: "Current", value: current },
      { label: "Month 1", value: month1 },
      { label: "Month 2", value: month2 },
      { label: "Month 3", value: target },
    ];
    const maxRamp = Math.max(...ramp.map((r) => r.value), 1);

    const completedCount = planner.actions.filter((a) => a.status === "Done").length;
    const actionPct =
      planner.actions.length > 0
        ? Math.round((completedCount / planner.actions.length) * 100)
        : 0;

    return {
      gap,
      growthPct,
      extraSales,
      totalSales,
      monthlyLeads,
      weeklyLeads,
      estProfit,
      quarterRevenue,
      ramp,
      maxRamp,
      completedCount,
      actionPct,
    };
  }, [planner]);

  const updateField = <K extends keyof PlannerState>(key: K, value: PlannerState[K]) => {
    setPlanner((prev) => ({ ...prev, [key]: value }));
  };

  const updateAction = (id: string, patch: Partial<PlannerAction>) => {
    setPlanner((prev) => ({
      ...prev,
      actions: prev.actions.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const removeAction = (id: string) => {
    setPlanner((prev) => ({
      ...prev,
      actions: prev.actions.filter((item) => item.id !== id),
    }));
  };

  const handleAddAction = () => {
    const trimmed = newActionText.trim();
    if (!trimmed) return;
    const nextIndex = planner.actions.length + 1;
    const created: PlannerAction = {
      id: `act-${Date.now()}-${nextIndex}`,
      week: `Week ${Math.min(12, nextIndex)}`,
      action: trimmed,
      owner: newOwner.trim() || "Owner",
      deadline: newDeadline.trim() || `Day ${nextIndex * 7}`,
      status: "Planned",
    };
    setPlanner((prev) => ({ ...prev, actions: [...prev.actions, created] }));
    setNewActionText("");
    setNewDeadline(`Day ${(nextIndex + 1) * 7}`);
  };

  const handleReset = () => {
    setPlanner({
      ...DEFAULT_PLANNER_STATE,
      actions: DEFAULT_PLANNER_STATE.actions.map((a) => ({ ...a })),
    });
    setTab("direction");
  };

  const handleDownloadCsv = () => {
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows: (string | number)[][] = [
      ["Zen Business Lab - 90-Day Growth Planner (Sample)"],
      ["Business name", planner.businessName],
      ["90-day priority", planner.priority],
      ["Current monthly revenue (KSh)", planner.currentRevenue],
      ["Target monthly revenue (KSh)", planner.targetRevenue],
      ["Growth required (%)", metrics.growthPct.toFixed(1)],
      ["Monthly revenue gap (KSh)", metrics.gap],
      ["Average sale value (KSh)", planner.avgDealValue],
      ["Conversion rate (%)", planner.conversionRate],
      ["Additional sales needed / month", metrics.extraSales],
      ["Qualified leads needed / month", metrics.monthlyLeads],
      ["Weekly qualified leads", metrics.weeklyLeads],
      ["Estimated monthly profit at target (KSh)", Math.round(metrics.estProfit)],
      [],
      ["Week", "Action", "Owner", "Deadline", "Status"],
      ...planner.actions.map((a) => [a.week, a.action, a.owner, a.deadline, a.status]),
    ];

    const csv = rows.map((r) => r.map(escapeCsv).join(",")).join(String.fromCharCode(10));
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zen-90-day-growth-plan-sample.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs: { id: PlannerTab; label: string; icon: typeof Target }[] = [
    { id: "direction", label: "Direction", icon: Target },
    { id: "numbers", label: "Numbers", icon: Calculator },
    { id: "actions", label: "Action plan", icon: CheckSquare },
  ];

  return (
    <section
      aria-label="Interactive 90-Day Business Growth Planner"
      className="relative py-[var(--section-space)] text-foreground print:py-2"
    >
      <div className="mx-auto w-[var(--container)] print:w-full print:max-w-none">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 print:block">
          {/* Left editorial guide */}
          <div className="lg:col-span-4 print:hidden">
            <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
              First Release · Interactive Sample
            </p>
            <TerminalTitleSweep
              text="Your next 90 days, mapped out."
              className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
            />
            <p className="mt-[clamp(1.25rem,2.4vw,1.75rem)] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              See how the Growth Planner turns big business ambitions into weekly decisions. Input figures, build a target and take away a simple action plan.
            </p>

            <ol className="mt-8 border-b border-border/80">
              {[
                {
                  num: "01",
                  title: "Define the business move",
                  desc: "Set one focused priority and the outcome you want.",
                  targetTab: "direction" as PlannerTab,
                },
                {
                  num: "02",
                  title: "Work the numbers",
                  desc: "Translate your goal into monthly revenue and sales targets, using illustrative calculations.",
                  targetTab: "numbers" as PlannerTab,
                },
                {
                  num: "03",
                  title: "Make it happen",
                  desc: "Assign an owner, action and deadline for the next three weeks. Review progress and adjust.",
                  targetTab: "actions" as PlannerTab,
                },
              ].map((step) => {
                const isActive = tab === step.targetTab;
                return (
                  <li key={step.num} className="border-t border-border/80">
                    <button
                      type="button"
                      onClick={() => setTab(step.targetTab)}
                      className="group flex w-full cursor-pointer items-start gap-4 py-5 text-left transition-colors"
                    >
                      <span
                        className={`font-mono text-xs font-semibold tracking-wider transition-colors ${
                          isActive ? "text-accent" : "text-muted-foreground group-hover:text-accent"
                        }`}
                      >
                        {step.num}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`text-xl leading-tight transition-colors [font-family:var(--font-heading)] ${
                            isActive ? "text-accent" : "text-foreground group-hover:text-accent"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {step.desc}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Live summary strip */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-[var(--radius)] border border-border/80 bg-card/60 p-3.5">
                <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                  Growth target
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-accent">
                  {metrics.growthPct >= 0 ? "+" : ""}
                  {metrics.growthPct.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-[var(--radius)] border border-border/80 bg-card/60 p-3.5">
                <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                  Actions done
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                  {metrics.completedCount} / {planner.actions.length}
                </p>
              </div>
            </div>
          </div>

          {/* Right interactive planner workspace */}
          <div className="lg:col-span-8 print:w-full">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-deep shadow-[0_24px_75px_-22px_rgba(0,0,0,0.7)] print:rounded-none print:border-0 print:bg-transparent print:shadow-none">
              {/* Top app bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card/80 px-5 py-4 sm:px-7 print:bg-transparent print:px-0">
                <div>
                  <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    Business Growth Planner
                  </p>
                  <h3 className="mt-0.5 text-2xl leading-tight text-deep-foreground [font-family:var(--font-heading)]">
                    My 90-day plan
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                  <span className="size-1.5 animate-pulse rounded-full bg-accent print:hidden" />
                  Illustrative mock-up
                </span>
              </div>

              {/* Tab switcher */}
              <div className="grid grid-cols-3 border-b border-border/70 bg-background/40 print:hidden">
                {tabs.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`relative flex cursor-pointer items-center justify-center gap-2 px-3 py-3.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider transition-colors sm:text-xs ${
                        active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                      {active && (
                        <motion.div
                          layoutId="planner-tab-underline"
                          transition={{ duration: reduce ? 0 : 0.3, ease: EXPO_OUT }}
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  {tab === "direction" && (
                    <motion.div
                      key="tab-direction"
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EXPO_OUT }}
                      className="space-y-5"
                    >
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="planner-business-name"
                          className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground"
                        >
                          Business name
                        </label>
                        <input
                          id="planner-business-name"
                          type="text"
                          value={planner.businessName}
                          onChange={(e) => updateField("businessName", e.target.value)}
                          className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="planner-priority"
                          className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground"
                        >
                          My one 90-day priority
                        </label>
                        <textarea
                          id="planner-priority"
                          rows={2}
                          value={planner.priority}
                          onChange={(e) => updateField("priority", e.target.value)}
                          className="w-full resize-none rounded-[var(--radius)] border border-border bg-card/70 px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors focus:border-accent"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="planner-current-rev"
                            className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground"
                          >
                            Current monthly revenue (KSh)
                          </label>
                          <input
                            id="planner-current-rev"
                            type="number"
                            min={0}
                            step={5000}
                            value={planner.currentRevenue}
                            onChange={(e) =>
                              updateField("currentRevenue", Math.max(0, Number(e.target.value) || 0))
                            }
                            className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors focus:border-accent"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="planner-target-rev"
                            className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground"
                          >
                            Target monthly revenue (KSh)
                          </label>
                          <input
                            id="planner-target-rev"
                            type="number"
                            min={0}
                            step={5000}
                            value={planner.targetRevenue}
                            onChange={(e) =>
                              updateField("targetRevenue", Math.max(0, Number(e.target.value) || 0))
                            }
                            className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-4 py-3 font-mono text-sm text-foreground outline-none transition-colors focus:border-accent"
                          />
                        </div>
                      </div>

                      {/* Calculated outputs */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-[calc(var(--radius-card)*0.5)] border border-accent/35 bg-accent/10 p-4">
                          <div className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                            <TrendingUp className="h-3.5 w-3.5" />
                            Growth required
                          </div>
                          <p className="mt-2 font-mono text-3xl font-semibold text-foreground">
                            {metrics.growthPct.toFixed(1)}%
                          </p>
                        </div>

                        <div className="rounded-[calc(var(--radius-card)*0.5)] border border-border bg-card/80 p-4">
                          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                            Monthly revenue gap
                          </p>
                          <p className="mt-2 font-mono text-3xl font-semibold text-accent">
                            {formatKsh(metrics.gap)}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end pt-1 print:hidden">
                        <button
                          type="button"
                          onClick={() => setTab("numbers")}
                          className="btn-primary min-h-[3rem] w-full px-6 sm:w-auto"
                        >
                          <p className="btn-label inline-flex items-center gap-2">
                            Plan the numbers
                            <ArrowRight className="h-3.5 w-3.5" />
                          </p>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {tab === "numbers" && (
                    <motion.div
                      key="tab-numbers"
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EXPO_OUT }}
                      className="space-y-6"
                    >
                      {/* Editable planning assumptions */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="planner-deal-value"
                            className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground"
                          >
                            Avg. sale value (KSh)
                          </label>
                          <input
                            id="planner-deal-value"
                            type="number"
                            min={100}
                            step={500}
                            value={planner.avgDealValue}
                            onChange={(e) =>
                              updateField("avgDealValue", Math.max(100, Number(e.target.value) || 100))
                            }
                            className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-3.5 py-2.5 font-mono text-sm text-foreground outline-none focus:border-accent"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="planner-conv-rate"
                            className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground"
                          >
                            Conversion rate (%)
                          </label>
                          <input
                            id="planner-conv-rate"
                            type="number"
                            min={1}
                            max={100}
                            value={planner.conversionRate}
                            onChange={(e) =>
                              updateField(
                                "conversionRate",
                                Math.min(100, Math.max(1, Number(e.target.value) || 1)),
                              )
                            }
                            className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-3.5 py-2.5 font-mono text-sm text-foreground outline-none focus:border-accent"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="planner-margin"
                            className="font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground"
                          >
                            Target margin (%)
                          </label>
                          <input
                            id="planner-margin"
                            type="number"
                            min={0}
                            max={100}
                            value={planner.profitMargin}
                            onChange={(e) =>
                              updateField(
                                "profitMargin",
                                Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                              )
                            }
                            className="w-full rounded-[var(--radius)] border border-border bg-card/70 px-3.5 py-2.5 font-mono text-sm text-foreground outline-none focus:border-accent"
                          />
                        </div>
                      </div>

                      {/* Derived KPI cards */}
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                          { label: "Extra sales / mo", value: String(metrics.extraSales), accent: true },
                          { label: "Total sales / mo", value: String(metrics.totalSales) },
                          { label: "Leads / month", value: String(metrics.monthlyLeads) },
                          { label: "Leads / week", value: String(metrics.weeklyLeads), accent: true },
                        ].map((kpi) => (
                          <div
                            key={kpi.label}
                            className={`rounded-[var(--radius)] border p-3.5 ${
                              kpi.accent
                                ? "border-accent/35 bg-accent/10"
                                : "border-border bg-card/70"
                            }`}
                          >
                            <p className="font-mono text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                              {kpi.label}
                            </p>
                            <p className={`mt-1.5 font-mono text-2xl font-semibold ${kpi.accent ? "text-accent" : "text-foreground"}`}>
                              {kpi.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Animated 90-day revenue ramp bar chart */}
                      <div className="rounded-[calc(var(--radius-card)*0.55)] border border-border bg-background/60 p-5">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-mono text-[0.65rem] uppercase tracking-[var(--label-tracking)] text-accent">
                              Illustrative Revenue Ramp
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Est. monthly profit at target:{" "}
                              <span className="font-mono font-semibold text-foreground">
                                {formatKsh(metrics.estProfit)}
                              </span>
                            </p>
                          </div>
                          <span className="font-mono text-[0.6875rem] text-muted-foreground">
                            90-day pace: {formatKsh(metrics.quarterRevenue)}
                          </span>
                        </div>

                        <div className="grid h-44 grid-cols-4 items-end gap-3 sm:gap-5">
                          {metrics.ramp.map((bar, i) => {
                            const heightPct = Math.max(12, Math.round((bar.value / metrics.maxRamp) * 100));
                            const isTarget = i === metrics.ramp.length - 1;
                            return (
                              <div key={bar.label} className="flex h-full flex-col items-center gap-2">
                                <span className="shrink-0 font-mono text-[0.625rem] text-foreground/90 sm:text-[0.7rem]">
                                  {Math.round(bar.value / 1000)}k
                                </span>
                                <div className="flex min-h-0 w-full flex-1 items-end justify-center">
                                  <motion.div
                                    initial={reduce ? false : { height: "10%" }}
                                    animate={{ height: `${heightPct}%` }}
                                    transition={{ duration: 0.6, delay: i * 0.08, ease: EXPO_OUT }}
                                    className={`w-full max-w-[4.5rem] rounded-t-[var(--radius)] ${
                                      isTarget
                                        ? "bg-accent shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_30%,transparent)]"
                                        : "bg-gradient-to-t from-accent/25 to-accent/65"
                                    }`}
                                  />
                                </div>
                                <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                                  {bar.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
                        <button
                          type="button"
                          onClick={() => setTab("direction")}
                          className="btn-secondary border border-border bg-card/70 px-5 py-2.5"
                        >
                          <p className="btn-label inline-flex items-center gap-2">
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to direction
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => setTab("actions")}
                          className="btn-primary min-h-[3rem] px-6"
                        >
                          <p className="btn-label inline-flex items-center gap-2">
                            Build action plan
                            <ArrowRight className="h-3.5 w-3.5" />
                          </p>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {tab === "actions" && (
                    <motion.div
                      key="tab-actions"
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EXPO_OUT }}
                      className="space-y-5"
                    >
                      {/* Progress bar */}
                      <div className="rounded-[var(--radius)] border border-border bg-background/50 p-4">
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="font-mono uppercase tracking-wider text-muted-foreground">
                            Execution progress · {planner.businessName || "Your business"}
                          </span>
                          <span className="font-mono font-semibold text-accent">
                            {metrics.completedCount} / {planner.actions.length} ({metrics.actionPct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-border/60">
                          <motion.div
                            className="h-full rounded-full bg-accent"
                            animate={{ width: `${metrics.actionPct}%` }}
                            transition={{ duration: reduce ? 0 : 0.4, ease: EXPO_OUT }}
                          />
                        </div>
                      </div>

                      {/* Editable actions list */}
                      <div className="space-y-3">
                        {planner.actions.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-[calc(var(--radius-card)*0.45)] border border-border bg-card/75 p-4 transition-colors hover:border-accent/40"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                                {item.week}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateAction(item.id, { status: NEXT_STATUS[item.status] })
                                  }
                                  className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider transition-colors ${STATUS_STYLES[item.status]}`}
                                  title="Click to cycle status"
                                >
                                  {item.status}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeAction(item.id)}
                                  aria-label="Remove action"
                                  className="cursor-pointer rounded-full p-1 text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive print:hidden"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>

                            <input
                              type="text"
                              value={item.action}
                              onChange={(e) => updateAction(item.id, { action: e.target.value })}
                              aria-label={`${item.week} action description`}
                              className="mt-2.5 w-full rounded-[var(--radius)] border border-transparent bg-background/50 px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
                            />

                            <div className="mt-3 grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={item.owner}
                                onChange={(e) => updateAction(item.id, { owner: e.target.value })}
                                placeholder="Owner"
                                aria-label="Action owner"
                                className="rounded-[var(--radius)] border border-border/70 bg-background/40 px-3 py-1.5 font-mono text-xs text-foreground outline-none focus:border-accent"
                              />
                              <input
                                type="text"
                                value={item.deadline}
                                onChange={(e) => updateAction(item.id, { deadline: e.target.value })}
                                placeholder="Deadline"
                                aria-label="Action deadline"
                                className="rounded-[var(--radius)] border border-border/70 bg-background/40 px-3 py-1.5 font-mono text-xs text-foreground outline-none focus:border-accent"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Add new action form */}
                      <div className="rounded-[var(--radius)] border border-dashed border-accent/35 bg-background/40 p-4 print:hidden">
                        <p className="mb-2.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                          Add another action
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                          <input
                            type="text"
                            value={newActionText}
                            onChange={(e) => setNewActionText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleAddAction();
                              }
                            }}
                            placeholder="Describe the next concrete action..."
                            className="rounded-[var(--radius)] border border-border bg-card/70 px-3 py-2 text-sm text-foreground outline-none focus:border-accent sm:col-span-6"
                          />
                          <input
                            type="text"
                            value={newOwner}
                            onChange={(e) => setNewOwner(e.target.value)}
                            placeholder="Owner"
                            className="rounded-[var(--radius)] border border-border bg-card/70 px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent sm:col-span-2"
                          />
                          <input
                            type="text"
                            value={newDeadline}
                            onChange={(e) => setNewDeadline(e.target.value)}
                            placeholder="Deadline"
                            className="rounded-[var(--radius)] border border-border bg-card/70 px-3 py-2 font-mono text-xs text-foreground outline-none focus:border-accent sm:col-span-2"
                          />
                          <button
                            type="button"
                            onClick={handleAddAction}
                            className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-button)] bg-accent px-3 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-accent-foreground transition-opacity hover:opacity-90 sm:col-span-2"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Persistent footer toolbar */}
              <div className="border-t border-border/80 bg-card/60 px-5 py-4 sm:px-7 print:hidden">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-button)] border border-border bg-background/60 px-4 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / save PDF
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-button)] border border-accent/40 bg-accent/12 px-4 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download sample CSV
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground sm:ml-auto"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset example
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Your entries stay in this browser session. No personal data is sent or saved to Zen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
