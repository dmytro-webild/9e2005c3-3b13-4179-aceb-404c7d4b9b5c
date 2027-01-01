import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Megaphone,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import {
  ASSESSMENT_AREAS,
  ASSESSMENT_QUESTIONS,
  BUSINESS_LAB_FULL_SHOP_ENABLED,
  BUNDLE_INFO,
  TOOLKITS,
  type AssessmentAreaId,
  type PillarId,
  type ToolkitItem,
} from "@/data/businessLabData";

type ReadinessAssessmentProps = {
  assessmentOnly?: boolean;
  onPreviewToolkit?: (selection: ToolkitItem | "bundle") => void;
  onJumpToPlanner?: () => void;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const PILLAR_ICONS: Record<PillarId, typeof TrendingUp> = {
  growth: TrendingUp,
  marketing: Megaphone,
  people: Users,
  digital: Cpu,
};

const AREA_ICONS: Record<AssessmentAreaId, typeof TrendingUp> = {
  growth: TrendingUp,
  marketing: Megaphone,
  people: Users,
  finance: Wallet,
  digital: Cpu,
};

export default function ReadinessAssessment({
  assessmentOnly = !BUSINESS_LAB_FULL_SHOP_ENABLED,
  onPreviewToolkit,
  onJumpToPlanner,
}: ReadinessAssessmentProps) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 0 | 1 | 2>>({});
  const [priorityOverride, setPriorityOverride] = useState<AssessmentAreaId | null>(null);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = ASSESSMENT_QUESTIONS[step];
  const selectedScore = answers[currentQuestion.id];
  const hasSelection = selectedScore !== undefined;
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const answeredCount = ASSESSMENT_QUESTIONS.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === totalQuestions;
  const firstUnansweredIndex = ASSESSMENT_QUESTIONS.findIndex((q) => answers[q.id] === undefined);
  const maxReachableStep = firstUnansweredIndex === -1 ? totalQuestions - 1 : firstUnansweredIndex;
  const progressPct = showResults ? 100 : ((step + 1) / totalQuestions) * 100;

  const result = useMemo(() => {
    const rawTotal = ASSESSMENT_QUESTIONS.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
    const maxTotal = totalQuestions * 2;
    const scorePct = Math.round((rawTotal / maxTotal) * 100);

    const bucketScores: Record<AssessmentAreaId, { sum: number; count: number }> = {
      growth: { sum: 0, count: 0 },
      marketing: { sum: 0, count: 0 },
      people: { sum: 0, count: 0 },
      finance: { sum: 0, count: 0 },
      digital: { sum: 0, count: 0 },
    };

    ASSESSMENT_QUESTIONS.forEach((q) => {
      bucketScores[q.dimension].sum += answers[q.id] ?? 0;
      bucketScores[q.dimension].count += 1;
    });

    const dimensions = ASSESSMENT_AREAS.map((area) => {
      const b = bucketScores[area.id];
      const maxScore = b.count * 2;
      const pct = maxScore > 0 ? Math.round((b.sum / maxScore) * 100) : 0;
      return {
        id: area.id,
        label: area.label,
        score: b.sum,
        maxScore,
        pct,
        recommendedKitId: area.recommendedKitId,
        recommendationNote: area.recommendationNote,
        startingAction: area.startingAction,
      };
    });

    const minScore = Math.min(...dimensions.map((d) => d.score));
    const tiedAreas = dimensions.filter((d) => d.score === minScore);
    const priorityIds = tiedAreas.map((d) => d.id);
    const activePriority =
      tiedAreas.find((d) => d.id === priorityOverride) ?? tiedAreas[0] ?? dimensions[0];
    const recommendedKit =
      TOOLKITS.find((t) => t.id === activePriority.recommendedKitId) ?? TOOLKITS[0];
    const lowCount = dimensions.filter((d) => d.score <= 1).length;
    const recommendBundle = lowCount >= 3;

    const band =
      rawTotal >= 8
        ? "Sharpen and scale"
        : rawTotal >= 4
          ? "Strengthen the foundation"
          : "Build the basics";

    const bandNote =
      rawTotal === maxTotal
        ? "All five core areas are well established. Choose a priority below to keep sharpening execution and scaling what works."
        : rawTotal >= 8
          ? "Core practices are largely in place. Focus on sharpening execution and scaling what works."
          : rawTotal >= 4
            ? "You have momentum in places, with a few key gaps worth tightening next."
            : "Focus first on putting simple, repeatable basics in place across your priority area.";

    return {
      rawTotal,
      maxTotal,
      scorePct,
      minScore,
      dimensions,
      tiedAreas,
      priorityIds,
      activePriority,
      recommendedKit,
      recommendBundle,
      band,
      bandNote,
    };
  }, [answers, priorityOverride, totalQuestions]);

  const handleSelect = (score: 0 | 1 | 2) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: score }));
    setPriorityOverride(null);
  };

  const handleNext = () => {
    if (!hasSelection) return;
    if (step < totalQuestions - 1) {
      setStep((s) => s + 1);
    } else if (allAnswered) {
      setShowResults(true);
      cardRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
  };

  const handleBack = () => {
    if (showResults) {
      setShowResults(false);
      setStep(totalQuestions - 1);
    } else if (step > 0) {
      setStep((s) => s - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setPriorityOverride(null);
    setStep(0);
    setShowResults(false);
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (result.scorePct / 100) * circumference;

  return (
    <section
      aria-label="Free Readiness Assessment"
      className={`relative text-foreground ${
        assessmentOnly
          ? "py-[clamp(2rem,4vw,3.5rem)]"
          : "py-[var(--section-space)]"
      }`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
              Free Readiness Assessment
            </p>
            <TerminalTitleSweep
              text={assessmentOnly ? "Find your starting point." : "Not sure where to start?"}
              className={`max-w-[14em] text-balance leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] ${
                assessmentOnly ? "text-[length:var(--text-h2)]" : "text-[length:var(--text-h1)]"
              }`}
            />
            <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {assessmentOnly
                ? "Answer five quick questions across growth & strategy, marketing & communication, people & operations, financial planning and technology to see your score and one practical starting action."
                : "Take a short business health check across growth & strategy, marketing & communication, people & operations, financial planning and technology. Get a clear starting recommendation without sharing contact information."}
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { icon: ClipboardCheck, text: "Five questions, scored 0–2 each (0–10 total)" },
                {
                  icon: Sparkles,
                  text: assessmentOnly
                    ? "Personalized focus area and practical starting action"
                    : "Personalized toolkit recommendation with tie-breaking",
                },
                {
                  icon: CheckCircle2,
                  text: assessmentOnly
                    ? "No payment, registration or contact details required"
                    : "No payment or sign-up in this demo",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-center gap-3 text-sm text-foreground/90">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{item.text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Scoring bands legend */}
            <div className="mt-6 grid grid-cols-3 gap-2 rounded-[calc(var(--radius-card)*0.6)] border border-border/80 bg-card/50 p-3 text-center">
              {[
                { range: "0–3", label: "Build the basics" },
                { range: "4–7", label: "Strengthen the foundation" },
                { range: "8–10", label: "Sharpen and scale" },
              ].map((b) => (
                <div key={b.range} className="rounded-[var(--radius)] bg-background/50 px-2 py-2.5">
                  <p className="font-mono text-xs font-bold text-accent">{b.range}</p>
                  <p className="mt-1 text-[0.65rem] leading-tight text-muted-foreground">{b.label}</p>
                </div>
              ))}
            </div>

            {/* Live step indicator dots */}
            <div className="mt-5 rounded-[calc(var(--radius-card)*0.6)] border border-border/80 bg-card/60 p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Assessment coverage
                </span>
                <span className="font-mono text-[0.6875rem] font-semibold text-accent">
                  {answeredCount} / {totalQuestions} answered
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {ASSESSMENT_QUESTIONS.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const active = !showResults && idx === step;
                  const canJump = !showResults && idx <= maxReachableStep;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => {
                        if (canJump) setStep(idx);
                      }}
                      aria-label={`Jump to question ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        canJump ? "cursor-pointer" : "cursor-not-allowed opacity-45"
                      } ${
                        answered
                          ? "bg-accent"
                          : active
                            ? "bg-accent/55"
                            : "bg-border"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span>
                A self-assessment, not individualized financial, HR, legal or technical advice.
              </span>
            </p>
          </div>

          {/* Right interactive card */}
          <div ref={cardRef} className="relative mt-[0.875rem] scroll-mt-[6.5rem] lg:col-span-7 lg:scroll-mt-[8.5rem]">
            <div
              aria-hidden="true"
              className="absolute bottom-[calc(100%-1px)] left-[14%] right-[14%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]"
            />
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-deep shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)]">
              {/* Top progress bar */}
              <div className="h-1 w-full bg-border/60">
                <motion.div
                  className="h-full bg-accent"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: EXPO_OUT }}
                />
              </div>

              <div className="p-[clamp(1.5rem,3.5vw,2.75rem)]">
                <AnimatePresence mode="wait">
                  {!showResults ? (
                    <motion.div
                      key={currentQuestion.id}
                      initial={reduce ? false : { opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? undefined : { opacity: 0, x: -18 }}
                      transition={{ duration: 0.32, ease: EXPO_OUT }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
                        <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                          {currentQuestion.pillarLabel}
                        </span>
                        <span className="font-mono text-[0.725rem] text-muted-foreground">
                          Question {step + 1} of {totalQuestions}
                        </span>
                      </div>

                      <h3 className="mt-6 text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.015em] text-deep-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                        {currentQuestion.question}
                      </h3>

                      <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
                        {currentQuestion.options.map((opt) => {
                          const isSelected = selectedScore === opt.score;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => handleSelect(opt.score)}
                              className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[calc(var(--radius-card)*0.5)] border px-4 py-4 text-left transition-all duration-250 ${
                                isSelected
                                  ? "border-accent bg-accent/12 text-foreground shadow-[0_0_24px_color-mix(in_srgb,var(--accent)_18%,transparent)]"
                                  : "border-border bg-card/70 text-foreground/85 hover:border-accent/45 hover:bg-card"
                              }`}
                            >
                              <span className="flex items-center gap-4">
                                <span
                                  aria-hidden="true"
                                  className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    isSelected
                                      ? "border-accent bg-accent"
                                      : "border-muted-foreground/50 group-hover:border-accent/70"
                                  }`}
                                >
                                  {isSelected && <span className="size-2 rounded-full bg-accent-foreground" />}
                                </span>
                                <span className="text-[length:var(--text-small)] leading-snug sm:text-[length:var(--text-body)]">
                                  {opt.label}
                                </span>
                              </span>
                              <span className="shrink-0 rounded-full border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold text-muted-foreground">
                                {opt.score === 1 ? "1 pt" : `${opt.score} pts`}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center">
                        <button
                          type="button"
                          onClick={handleBack}
                          disabled={step === 0}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 py-2.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          Back
                        </button>

                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={step === totalQuestions - 1 ? !allAnswered : !hasSelection}
                          className="btn-primary min-h-[3rem] px-6 disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          <p className="btn-label inline-flex items-center gap-2">
                            {step === totalQuestions - 1 ? "See my recommendation" : "Next question"}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </p>
                        </button>
                      </div>

                      <p className="mt-3 text-center text-xs text-muted-foreground sm:text-right">
                        Select the answer that best describes your business today.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="assessment-results"
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.4, ease: EXPO_OUT }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-4">
                        <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                          Your Readiness Snapshot
                        </span>
                        <button
                          type="button"
                          onClick={handleRestart}
                          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground transition-colors hover:text-accent"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Retake
                        </button>
                      </div>

                      {/* Score ring + breakdown */}
                      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[auto_1fr]">
                        <div className="mx-auto flex max-w-[11rem] flex-col items-center text-center">
                          <div className="relative size-32">
                            <svg className="size-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                              <circle
                                cx="60"
                                cy="60"
                                r={radius}
                                fill="none"
                                stroke="var(--border)"
                                strokeWidth="9"
                              />
                              <motion.circle
                                cx="60"
                                cy="60"
                                r={radius}
                                fill="none"
                                stroke="var(--accent)"
                                strokeWidth="9"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                initial={{ strokeDashoffset: reduce ? dashOffset : circumference }}
                                animate={{ strokeDashoffset: dashOffset }}
                                transition={{ duration: 0.9, ease: EXPO_OUT }}
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="font-mono text-2xl font-bold text-foreground">
                                {result.rawTotal}
                              </span>
                              <span className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                                / {result.maxTotal}
                              </span>
                            </div>
                          </div>
                          <span className="mt-2.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                            {result.band}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {result.dimensions.map((dim, index) => {
                            const isFocus = result.activePriority.id === dim.id;
                            const isTied = result.priorityIds.includes(dim.id);
                            const AreaIcon = AREA_ICONS[dim.id];
                            return (
                              <div key={dim.id}>
                                <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                                  <span
                                    className={`inline-flex items-center gap-1.5 ${
                                      isFocus ? "font-semibold text-accent" : "text-foreground/90"
                                    }`}
                                  >
                                    <AreaIcon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                                    <span>{dim.label}</span>
                                    {isFocus && (
                                      <span className="ml-1 font-mono text-[0.6rem] uppercase tracking-wider text-accent">
                                        Priority
                                      </span>
                                    )}
                                    {!isFocus && isTied && (
                                      <span className="ml-1 font-mono text-[0.6rem] uppercase tracking-wider text-muted-foreground">
                                        Tied
                                      </span>
                                    )}
                                  </span>
                                  <span className="font-mono text-[0.7rem] text-muted-foreground">
                                    {dim.score} / {dim.maxScore}
                                  </span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-border/60">
                                  <motion.div
                                    className={`h-full rounded-full ${isFocus ? "bg-accent" : "bg-accent/55"}`}
                                    initial={{ width: reduce ? `${dim.pct}%` : "0%" }}
                                    animate={{ width: `${dim.pct}%` }}
                                    transition={{ duration: 0.7, delay: index * 0.08, ease: EXPO_OUT }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                          <p className="pt-1 text-xs leading-relaxed text-muted-foreground">
                            {result.bandNote}
                          </p>
                        </div>
                      </div>

                      {/* User priority picker when two or more areas tie */}
                      {result.tiedAreas.length > 1 && (
                        <div className="rounded-[calc(var(--radius-card)*0.5)] border border-accent/35 bg-accent/8 p-4">
                          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                            {result.minScore === 2
                              ? "All areas scored 2/2 · Choose your next focus"
                              : "Tie detected · Choose your top priority"}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {result.minScore === 2
                              ? "Strong foundations across every area. Pick the area you want to sharpen and scale next to view a practical starting action:"
                              : `Multiple areas share the lowest score (${result.activePriority.score}/${result.activePriority.maxScore}). Pick the one that matters most right now to update your ${assessmentOnly ? "recommended focus area and starting action" : "toolkit recommendation"}:`}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {result.tiedAreas.map((area) => {
                              const selected = result.activePriority.id === area.id;
                              return (
                                <button
                                  key={area.id}
                                  type="button"
                                  onClick={() => setPriorityOverride(area.id)}
                                  aria-pressed={selected}
                                  className={`cursor-pointer rounded-[var(--radius-button)] border px-3.5 py-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider transition-all ${
                                    selected
                                      ? "border-accent bg-accent text-accent-foreground"
                                      : "border-border bg-card/80 text-foreground hover:border-accent/55"
                                  }`}
                                >
                                  {area.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Personalized recommendation */}
                      {assessmentOnly ? (
                        <div className="rounded-[calc(var(--radius-card)*0.55)] border border-accent/40 bg-card p-5">
                          <div className="flex items-start gap-3.5">
                            {(() => {
                              const FocusIcon = AREA_ICONS[result.activePriority.id];
                              return (
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent text-accent-foreground">
                                  <FocusIcon className="h-5 w-5" />
                                </div>
                              );
                            })()}
                            <div className="min-w-0 flex-1">
                              <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                                Recommended focus area
                              </p>
                              <h4 className="mt-1 text-2xl leading-tight text-foreground [font-family:var(--font-heading)]">
                                {result.activePriority.label}
                              </h4>
                              <div className="mt-4 rounded-[var(--radius)] border border-border/80 bg-deep/75 p-4">
                                <p className="font-mono text-[0.625rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                                  One practical starting action
                                </p>
                                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                                  {result.activePriority.startingAction}
                                </p>
                              </div>
                              <p className="mt-3.5 flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="h-3.5 w-3.5 shrink-0 text-accent" />
                                <span>Relevant Zen Business Lab toolkits are coming soon.</span>
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex flex-col gap-2.5 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
                            <button
                              type="button"
                              onClick={handleRestart}
                              className="btn-secondary min-h-[2.875rem] border border-border bg-deep px-5"
                            >
                              <p className="btn-label inline-flex items-center gap-2">
                                <RotateCcw className="h-3.5 w-3.5" />
                                Retake assessment
                              </p>
                            </button>
                            <Link
                              to="/#contact"
                              className="btn-primary min-h-[2.875rem] px-5"
                            >
                              <p className="btn-label inline-flex items-center gap-2">
                                Discuss with Zen Advisory
                                <ArrowRight className="h-3.5 w-3.5" />
                              </p>
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-[calc(var(--radius-card)*0.55)] border border-accent/40 bg-card p-5">
                          <div className="flex items-start gap-3.5">
                            {(() => {
                              const RecIcon = PILLAR_ICONS[result.recommendedKit.id];
                              return (
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent text-accent-foreground">
                                  <RecIcon className="h-5 w-5" />
                                </div>
                              );
                            })()}
                            <div className="min-w-0">
                              <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                                Recommended starting point · {result.activePriority.label}
                              </p>
                              <h4 className="mt-1 text-2xl leading-tight text-foreground [font-family:var(--font-heading)]">
                                {result.recommendedKit.title}
                              </h4>
                              <p className="mt-1 font-mono text-[0.6875rem] text-accent">
                                {result.recommendedKit.formatSpec} · {result.recommendedKit.priceLabel}
                              </p>
                              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                {result.activePriority.recommendationNote}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                            <button
                              type="button"
                              onClick={() => onPreviewToolkit?.(result.recommendedKit)}
                              className="btn-primary min-h-[2.875rem] px-5"
                            >
                              <p className="btn-label">Preview recommended kit</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => onJumpToPlanner?.()}
                              className="btn-secondary min-h-[2.875rem] border border-border bg-deep px-5"
                            >
                              <p className="btn-label">Try the 90-day planner</p>
                            </button>
                          </div>

                          {result.recommendBundle && (
                            <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-border/70 pt-3.5 sm:flex-row sm:items-center">
                              <p className="text-xs text-muted-foreground">
                                Three or more areas scored 1 or below.{" "}
                                <strong className="text-foreground">{BUNDLE_INFO.title}</strong> includes all four PDF/Excel pairs and saves{" "}
                                <span className="font-mono text-accent">KSh 1,500</span>.
                              </p>
                              <button
                                type="button"
                                onClick={() => onPreviewToolkit?.("bundle")}
                                className="cursor-pointer whitespace-nowrap font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-accent underline underline-offset-4 hover:text-foreground"
                              >
                                Preview bundle
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
