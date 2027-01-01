import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { UserRound } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Leader = {
  name: string;
  role: string;
  bio: string;
  photoSrc?: string;
  photoAlt?: string;
  initials: string;
};

type LeadershipSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  leaders?: Leader[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_LEADERS: Leader[] = [
  {
    name: "Zellipah Kaniaru",
    role: "Co-Founder & Leadership",
    bio: "Guides market entry, marketing and communication, and client advisory engagements across East Africa.",
    initials: "ZK",
  },
  {
    name: "Kevin Karanja Kanyaru",
    role: "Co-Founder & Leadership",
    bio: "Leads operational readiness, people systems, and digital and technology transformation programmes.",
    initials: "KK",
  },
];

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function LeadershipSection({
  label = "LEADERSHIP",
  title = "Meet our leadership",
  description = "Experienced advisors working hands-on with growing businesses and enterprise teams across Nairobi and East Africa.",
  leaders = DEFAULT_LEADERS,
  ariaLabel,
  className,
}: LeadershipSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative z-[1] border-t border-border/60 bg-background py-[var(--section-space)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <p className="mb-3 font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}

        <TerminalTitleSweep
          text={title}
          className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.04em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
        />

        {description && (
          <p className="mt-[clamp(1.25rem,2.4vw,1.75rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground">
            {description}
          </p>
        )}

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full max-w-[56rem] grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 sm:gap-8">
          {leaders.map((leader, index) => (
            <motion.article
              key={leader.name}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: EXPO_OUT }}
              className="group flex h-full flex-col items-center rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.75rem,3vw,2.5rem)] text-center transition-all duration-400 hover:border-accent/50 hover:shadow-[0_12px_36px_color-mix(in_srgb,var(--accent)_12%,transparent)]"
            >
              <div className="relative mb-6 flex aspect-[4/5] w-full max-w-[15rem] items-center justify-center overflow-hidden rounded-[var(--radius-image)] border border-accent/25 bg-[linear-gradient(155deg,var(--deep)_0%,var(--secondary)_100%)]">
                {leader.photoSrc ? (
                  <img
                    src={leader.photoSrc}
                    alt={leader.photoAlt ?? leader.name}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 px-4 text-center">
                    <span className="flex size-16 items-center justify-center rounded-full border border-accent/35 bg-accent/10 font-heading text-2xl tracking-wider text-accent">
                      {leader.initials}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">
                      <UserRound className="h-3 w-3 text-accent/80" />
                      Portrait pending
                    </span>
                  </div>
                )}
              </div>

              <h3 className="text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.01em] text-foreground transition-colors duration-300 group-hover:text-accent [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                {leader.name}
              </h3>

              <p className="mt-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                {leader.role}
              </p>

              <p className="mt-3 max-w-[22rem] text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                {leader.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
