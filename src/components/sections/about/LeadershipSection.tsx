import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Leader = {
  name: string;
  role: string;
  bio: string;
  photoSrc: string;
  photoAlt: string;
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
    photoSrc:
      "https://storage.googleapis.com/webild/users/user_3NEgz99GA9vqh0jkIb92JqCWpHl/uploaded-1798829487422-jdsdb850.png",
    photoAlt: "Portrait of Zellipah Kaniaru, Co-Founder & Leadership at Zen Advisory",
  },
  {
    name: "Kevin Karanja",
    role: "Co-Founder & Leadership",
    bio: "Leads operational readiness, people systems, and digital and technology transformation programmes.",
    photoSrc:
      "https://storage.googleapis.com/webild/users/user_3NEgz99GA9vqh0jkIb92JqCWpHl/uploaded-1798829487423-rrh0tnqc.png",
    photoAlt: "Portrait of Kevin Karanja, Co-Founder & Leadership at Zen Advisory",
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

        <div className="mx-auto mt-[clamp(2.75rem,5vw,4.25rem)] grid w-full max-w-[58rem] grid-cols-1 items-stretch justify-center gap-[clamp(1.75rem,3vw,2.5rem)] sm:grid-cols-2 lg:gap-10">
          {leaders.map((leader, index) => (
            <motion.article
              key={leader.name}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: EXPO_OUT }}
              className="group relative mx-auto flex h-full w-full max-w-[26rem] flex-col items-center overflow-hidden rounded-[var(--radius-card)] border border-border/90 bg-card px-[clamp(1.75rem,3vw,2.5rem)] py-[clamp(2rem,3.2vw,2.75rem)] text-center transition-all duration-400 hover:border-accent/50 hover:shadow-[0_16px_42px_-12px_color-mix(in_srgb,var(--accent)_16%,transparent)] sm:max-w-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,color-mix(in_srgb,var(--accent)_60%,transparent)_50%,transparent_100%)] opacity-75 transition-opacity duration-400 group-hover:opacity-100"
              />

              <div className="mb-7 w-full max-w-[18.5rem] rounded-[calc(var(--radius-image)+0.375rem)] border border-accent/30 bg-deep p-2 shadow-[0_16px_36px_-18px_rgba(0,0,0,0.8)] transition-colors duration-400 group-hover:border-accent/55">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-image)] bg-deep">
                  <Media
                    src={leader.photoSrc}
                    alt={leader.photoAlt}
                    width={720}
                    height={900}
                    loading="eager"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                </div>
              </div>

              <h3 className="text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.01em] text-foreground transition-colors duration-300 group-hover:text-accent [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                {leader.name}
              </h3>

              <p className="mt-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                {leader.role}
              </p>

              <div aria-hidden="true" className="my-4 h-px w-10 bg-accent/45" />

              <p className="max-w-[22rem] text-pretty text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                {leader.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
