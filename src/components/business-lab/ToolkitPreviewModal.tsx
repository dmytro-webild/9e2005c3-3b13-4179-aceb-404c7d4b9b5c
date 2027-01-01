import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  Cpu,
  CreditCard,
  ExternalLink,
  Layers,
  Lock,
  Megaphone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  BUSINESS_LAB_FULL_SHOP_ENABLED,
  BUNDLE_INFO,
  TOOLKITS,
  ZEN_LOGO_URL,
  formatKsh,
  type PillarId,
  type ToolkitItem,
} from "@/data/businessLabData";

type Selection = ToolkitItem | "bundle" | null;

type ToolkitPreviewModalProps = {
  selection: Selection;
  onClose: () => void;
  onSelectBundle: () => void;
  onJumpToPlanner: () => void;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const PILLAR_ICONS: Record<PillarId, typeof TrendingUp> = {
  growth: TrendingUp,
  marketing: Megaphone,
  people: Users,
  digital: Cpu,
};

type ViewMode = "preview" | "checkout" | "confirmed";
type DemoMethod = "mpesa" | "card";

export default function ToolkitPreviewModal({
  selection,
  onClose,
  onSelectBundle,
  onJumpToPlanner,
}: ToolkitPreviewModalProps) {
  const reduce = useReducedMotion();
  const [view, setView] = useState<ViewMode>("preview");
  const [activeTab, setActiveTab] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<DemoMethod>("mpesa");
  const [demoRef, setDemoRef] = useState("ZEN-DEMO-4821");

  useEffect(() => {
    if (!BUSINESS_LAB_FULL_SHOP_ENABLED || !selection) return;
    setView("preview");
    setPaymentMethod("mpesa");
    setActiveTab(selection === "bundle" ? "growth" : selection.previewTabs[0]?.id ?? "");
  }, [selection]);

  useEffect(() => {
    if (!BUSINESS_LAB_FULL_SHOP_ENABLED || !selection) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selection, onClose]);

  if (!BUSINESS_LAB_FULL_SHOP_ENABLED) {
    return null;
  }

  const isBundle = selection === "bundle";
  const toolkit = selection && selection !== "bundle" ? selection : null;
  const price = isBundle ? BUNDLE_INFO.price : toolkit?.price ?? 0;
  const title = isBundle ? BUNDLE_INFO.title : toolkit?.title ?? "";
  const category = isBundle ? BUNDLE_INFO.category : toolkit?.category ?? "";
  const deliverables = isBundle ? BUNDLE_INFO.deliverables : toolkit?.deliverables ?? [];
  const payhipUrl = isBundle ? BUNDLE_INFO.payhipUrl : toolkit?.payhipUrl;
  const HeaderIcon = isBundle ? Layers : toolkit ? PILLAR_ICONS[toolkit.id] : Layers;

  const handleConfirmDemo = () => {
    if (!BUSINESS_LAB_FULL_SHOP_ENABLED) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setDemoRef(`ZEN-DEMO-${code}`);
    setView("confirmed");
  };

  return (
    <AnimatePresence>
      {selection && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="toolkit-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/85 backdrop-blur-md"
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EXPO_OUT }}
            data-lenis-prevent
            className="relative z-10 flex max-h-[90svh] w-full max-w-[52rem] flex-col overflow-hidden rounded-[var(--radius-card)] border border-accent/30 bg-deep text-deep-foreground shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border/80 bg-card/60 px-5 py-5 sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <HeaderIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    {category}
                  </span>
                  <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-accent">
                    {view === "preview" ? "Illustrative Preview" : "Demo Checkout"}
                  </span>
                </div>
                <h2
                  id="toolkit-modal-title"
                  className="mt-2.5 text-[length:var(--text-h3)] leading-[1.1] tracking-[-0.02em] text-deep-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              <AnimatePresence mode="wait">
                {view === "preview" && (
                  <motion.div
                    key="view-preview"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EXPO_OUT }}
                    className="space-y-6"
                  >
                    <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                      {isBundle ? BUNDLE_INFO.description : toolkit?.description}
                    </p>

                    {/* Inside-the-kit interactive preview */}
                    {isBundle ? (
                      <div className="rounded-[calc(var(--radius-card)*0.65)] border border-border bg-background/60 p-4 sm:p-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                            Included in the ZIP bundle
                          </span>
                          <span className="font-mono text-[0.7rem] text-muted-foreground">
                            4 PDF/Excel pairs + Start Here + 2-page check
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {TOOLKITS.map((item) => {
                            const Icon = PILLAR_ICONS[item.id];
                            return (
                              <div
                                key={item.id}
                                className="flex items-start gap-3 rounded-[var(--radius)] border border-border/80 bg-card/80 p-3.5"
                              >
                                <div className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent/10 text-accent">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                                    {item.category}
                                  </p>
                                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                                    {item.title}
                                  </p>
                                  <p className="mt-1 font-mono text-[0.65rem] text-accent">
                                    {item.formatSpec}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      toolkit && (
                        <div className="rounded-[calc(var(--radius-card)*0.65)] border border-border bg-background/60 p-4 sm:p-5">
                          <div className="flex flex-wrap gap-2 border-b border-border/70 pb-3">
                            {toolkit.previewTabs.map((tab) => {
                              const active = activeTab === tab.id;
                              return (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => setActiveTab(tab.id)}
                                  className={`cursor-pointer rounded-[var(--radius-button)] border px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-wider transition-all ${
                                    active
                                      ? "border-accent bg-accent text-accent-foreground font-semibold"
                                      : "border-border bg-card/70 text-muted-foreground hover:border-accent/40 hover:text-foreground"
                                  }`}
                                >
                                  {tab.label}
                                </button>
                              );
                            })}
                          </div>

                          {toolkit.previewTabs
                            .filter((tab) => tab.id === activeTab)
                            .map((tab) => (
                              <div key={tab.id} className="mt-4">
                                <p className="font-mono text-[0.65rem] uppercase tracking-[var(--label-tracking)] text-accent">
                                  Illustrative Mock-Up View
                                </p>
                                <h3 className="mt-1 text-xl text-foreground [font-family:var(--font-heading)]">
                                  {tab.heading}
                                </h3>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {tab.summary}
                                </p>
                                <div className="mt-4 space-y-2.5">
                                  {tab.items.map((row) => (
                                    <div
                                      key={row.label}
                                      className="flex flex-col gap-1 rounded-[var(--radius)] border border-border/70 bg-card/70 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                      <div className="min-w-0">
                                        <p className="text-xs font-semibold text-foreground">
                                          {row.label}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                          {row.detail}
                                        </p>
                                      </div>
                                      {row.status && (
                                        <span className="w-fit shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-accent">
                                          {row.status}
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                        </div>
                      )
                    )}

                    {/* Deliverables checklist */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                      <div className="md:col-span-3">
                        <h3 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          What’s included
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4 rounded-[calc(var(--radius-card)*0.55)] border border-border/80 bg-card/70 p-4 md:col-span-2">
                        <div>
                          <p className="font-mono text-[0.65rem] uppercase tracking-[var(--label-tracking)] text-accent">
                            Proposed Price
                          </p>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="font-mono text-2xl font-semibold text-foreground">
                              {formatKsh(price)}
                            </span>
                            {isBundle && (
                              <span className="font-mono text-xs text-muted-foreground line-through">
                                {formatKsh(BUNDLE_INFO.originalPrice)}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-[0.65rem] text-muted-foreground">
                            One-time purchase · No subscription
                          </p>
                          {isBundle && (
                            <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold text-accent">
                              <Sparkles className="h-3 w-3" />
                              Save {formatKsh(BUNDLE_INFO.savings)}
                            </p>
                          )}
                        </div>
                        {toolkit && (
                          <div className="border-t border-border/70 pt-3">
                            <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                              Best suited for
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-foreground/85">
                              {toolkit.idealFor}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {toolkit?.id === "growth" && (
                      <div className="flex flex-col items-start justify-between gap-3 rounded-[var(--radius)] border border-accent/30 bg-accent/10 p-4 sm:flex-row sm:items-center">
                        <p className="text-xs leading-relaxed text-foreground">
                          <strong className="text-accent">Try it live:</strong> Explore the interactive 90-day planner sample right on this page.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onJumpToPlanner();
                          }}
                          className="btn-secondary shrink-0 border border-accent/40 bg-deep px-4 py-2 text-[0.65rem]"
                        >
                          <p className="btn-label">Open planner</p>
                        </button>
                      </div>
                    )}

                    {!isBundle && (
                      <div className="flex flex-col items-start justify-between gap-3 rounded-[var(--radius)] border border-border bg-card/50 p-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                            Better value
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Get all four PDF/Excel pairs, Start Here guide and free 2-page check in The Business Toolkit Bundle for {formatKsh(BUNDLE_INFO.price)} (save {formatKsh(BUNDLE_INFO.savings)}).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={onSelectBundle}
                          className="cursor-pointer whitespace-nowrap font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-accent underline underline-offset-4 hover:text-foreground"
                        >
                          Switch to bundle
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {view === "checkout" && (
                  <motion.div
                    key="view-checkout"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EXPO_OUT }}
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3 rounded-[var(--radius)] border border-accent/40 bg-accent/10 p-4">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <div className="text-xs leading-relaxed text-foreground">
                        <strong className="font-semibold text-accent">Demo Checkout Only:</strong>{" "}
                        Live checkout is turned off in this prototype and prepared for external Payhip product links. No charges are made and no personal data is collected.
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                      <div className="space-y-4 md:col-span-3">
                        <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Preview payment option
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => setPaymentMethod("mpesa")}
                            className={`flex cursor-pointer flex-col items-start gap-2 rounded-[var(--radius)] border p-4 text-left transition-all ${
                              paymentMethod === "mpesa"
                                ? "border-accent bg-accent/10 text-foreground"
                                : "border-border bg-card/70 text-muted-foreground hover:border-accent/40"
                            }`}
                          >
                            <Smartphone className="h-5 w-5 text-accent" />
                            <div>
                              <p className="text-sm font-semibold text-foreground">M-Pesa</p>
                              <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                                Simulated STK
                              </p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPaymentMethod("card")}
                            className={`flex cursor-pointer flex-col items-start gap-2 rounded-[var(--radius)] border p-4 text-left transition-all ${
                              paymentMethod === "card"
                                ? "border-accent bg-accent/10 text-foreground"
                                : "border-border bg-card/70 text-muted-foreground hover:border-accent/40"
                            }`}
                          >
                            <CreditCard className="h-5 w-5 text-accent" />
                            <div>
                              <p className="text-sm font-semibold text-foreground">Card</p>
                              <p className="font-mono text-[0.625rem] uppercase tracking-wider text-muted-foreground">
                                Simulated Visa/MC
                              </p>
                            </div>
                          </button>
                        </div>

                        <div className="rounded-[var(--radius)] border border-border bg-background/50 p-4 text-xs text-muted-foreground">
                          {paymentMethod === "mpesa" ? (
                            <>
                              <div className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-wider text-foreground">
                                <Smartphone className="h-3.5 w-3.5 text-accent" />
                                M-Pesa preview · Demo only
                              </div>
                              <p className="mt-2 leading-relaxed">
                                No STK push is sent and no phone number is requested in this demo. When your Payhip product URLs are added, buyers will complete M-Pesa checkout directly on Payhip with instant file delivery.
                              </p>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-wider text-foreground">
                                <Lock className="h-3.5 w-3.5 text-accent" />
                                Card preview · Demo only
                              </div>
                              <p className="mt-2 leading-relaxed">
                                No card details are collected and no charge is made in this demo. When your Payhip product URLs are added, Visa and Mastercard payments will be handled on the external Payhip checkout page.
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="rounded-[calc(var(--radius-card)*0.55)] border border-border bg-card/80 p-5 md:col-span-2">
                        <img
                          src={ZEN_LOGO_URL}
                          alt="Zen Advisory"
                          className="h-6 w-auto object-contain"
                        />
                        <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Demo Order Summary
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">{title}</p>
                        <div className="my-4 space-y-2 border-y border-border/70 py-3 text-xs">
                          <div className="flex justify-between text-muted-foreground">
                            <span>Proposed price</span>
                            <span>{formatKsh(isBundle ? BUNDLE_INFO.originalPrice : price)}</span>
                          </div>
                          {isBundle && (
                            <div className="flex justify-between text-accent">
                              <span>Bundle savings</span>
                              <span>−{formatKsh(BUNDLE_INFO.savings)}</span>
                            </div>
                          )}
                          <div className="flex justify-between pt-1 font-mono text-sm font-semibold text-foreground">
                            <span>Demo total</span>
                            <span className="text-accent">{formatKsh(price)}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-[0.6875rem] text-muted-foreground">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                          <span>No charge will occur</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {view === "confirmed" && (
                  <motion.div
                    key="view-confirmed"
                    initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EXPO_OUT }}
                    className="flex flex-col items-center py-6 text-center"
                  >
                    <div className="flex size-16 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-5 font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      Demo Order Preview Complete
                    </p>
                    <h3 className="mt-2 text-[length:var(--text-h2)] text-foreground [font-family:var(--font-heading)]">
                      Thank you for previewing the flow.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      This simulated receipt demonstrates the post-checkout experience for{" "}
                      <span className="font-medium text-foreground">{title}</span>. No payment was processed and no personal details were stored.
                    </p>
                    <div className="mt-6 w-full max-w-sm rounded-[var(--radius)] border border-border bg-card/80 p-4 text-left">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Reference</span>
                        <span className="font-mono font-semibold text-accent">{demoRef}</span>
                      </div>
                      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                        <span>Method preview</span>
                        <span className="font-mono text-foreground">
                          {paymentMethod === "mpesa" ? "M-Pesa (Demo)" : "Card (Demo)"}
                        </span>
                      </div>
                      <div className="mt-2 flex justify-between border-t border-border/70 pt-2 text-xs text-muted-foreground">
                        <span>Proposed amount</span>
                        <span className="font-mono font-semibold text-foreground">
                          {formatKsh(price)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-border/80 bg-card/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              {view === "preview" && (
                <>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-secondary border border-border bg-background/50 px-5 py-2.5"
                  >
                    <p className="btn-label">Close preview</p>
                  </button>
                  {payhipUrl ? (
                    <a
                      href={payhipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-6 py-3"
                    >
                      <p className="btn-label inline-flex items-center gap-2">
                        Buy on Payhip · {formatKsh(price)}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </p>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setView("checkout")}
                      className="btn-primary px-6 py-3"
                    >
                      <p className="btn-label inline-flex items-center gap-2">
                        Demo checkout · {formatKsh(price)}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </button>
                  )}
                </>
              )}
              {view === "checkout" && (
                <>
                  <button
                    type="button"
                    onClick={() => setView("preview")}
                    className="btn-secondary border border-border bg-background/50 px-5 py-2.5"
                  >
                    <p className="btn-label inline-flex items-center gap-2">
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to preview
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDemo}
                    className="btn-primary px-6 py-3"
                  >
                    <p className="btn-label">Complete demo order preview</p>
                  </button>
                </>
              )}
              {view === "confirmed" && (
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary w-full px-6 py-3 sm:ml-auto sm:w-auto"
                >
                  <p className="btn-label">Return to Business Lab</p>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
