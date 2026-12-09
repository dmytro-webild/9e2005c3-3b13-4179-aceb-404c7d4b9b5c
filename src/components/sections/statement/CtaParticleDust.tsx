import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type CtaParticleDustProps = {
  label?: string;
  title?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  ariaLabel?: string;
  className?: string;
};

const CtaParticleDust = ({ label, title = "The future of your work starts today", primaryCta, secondaryCta, ariaLabel, className }: CtaParticleDustProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const longest = Math.max(7, ...title.split(/\s+/).map((w) => w.length));

  return (
    <section data-particle="close" aria-label={ariaLabel ?? title} className={cn("relative z-[1] flex min-h-[90svh] items-center text-deep-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center py-[var(--section-space)] text-center [container-type:inline-size]">
        {label && <p className="mb-[clamp(0.75rem,1.4vw,1.25rem)] text-[length:var(--text-body-lg)] leading-[1.3] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">{label}</p>}
        <TerminalTitleSweep
          text={title}
          from="color-mix(in srgb, var(--deep-foreground) 22%, var(--deep))"
          final="var(--deep-foreground)"
          style={{ fontSize: `min(var(--text-h1), calc(150cqi / ${longest}))` }}
          className="max-w-[18ch] text-balance leading-[1] tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
        />
        {(primaryCta || secondaryCta) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: kit.distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="mt-[clamp(2.5rem,5vw,4.5rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
          >
            {primaryCta && (
              <a href={primaryCta.href} className="btn-primary min-h-[3.6875rem] px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem]">
                <p className="btn-label">{primaryCta.text}</p>
              </a>
            )}
            {secondaryCta && (
              <a href={secondaryCta.href} className="btn-secondary min-h-[3.6875rem] bg-background px-[clamp(2rem,4vw,3.5rem)] tracking-[0.12375rem]">
                <p className="btn-label">{secondaryCta.text}</p>
              </a>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CtaParticleDust;
