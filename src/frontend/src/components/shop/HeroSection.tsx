import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";

type Props = {
  onShopNow: () => void;
};

export function HeroSection({ onShopNow }: Props) {
  return (
    <section className="relative overflow-hidden min-h-[82vh] flex items-center">
      {/* Background image — let it breathe with a lighter left scrim */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-aesthetic-shop.dim_1600x700.jpg"
          alt="Aesthetic curated items"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm directional vignette — less aggressive, more cinematic */}
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.975_0.008_70/0.82)] via-[oklch(0.975_0.008_70/0.45)] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.975_0.008_70/0.55)] via-transparent to-[oklch(0.975_0.008_70/0.08)]" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <div className="max-w-lg">
          {/* Eyebrow with decorative rule */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="block w-8 h-px bg-primary/60" />
            <span className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-primary">
              Thoughtfully curated
            </span>
          </motion.div>

          {/* Main headline — let Fraunces italic shine */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display leading-[1.05] text-foreground mb-7 text-balance"
            style={{ fontSize: "clamp(3rem, 7vw, 5.25rem)" }}
          >
            Curated{" "}
            <em className="not-italic font-light italic text-primary/90 block">
              Aesthetic
            </em>
            <span className="block">Finds</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="font-body text-base sm:text-[1.0625rem] text-foreground/60 leading-[1.7] mb-11 max-w-xs"
          >
            Objects that bring quiet beauty to everyday living — handmade,
            intentional, and made to last.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52 }}
            className="flex items-center gap-5"
          >
            <Button
              size="lg"
              data-ocid="hero.primary_button"
              onClick={onShopNow}
              className="rounded-full px-9 h-12 font-body font-medium text-[0.9375rem] bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_4px_24px_oklch(0.52_0.1_10/0.28)] hover:shadow-[0_6px_32px_oklch(0.52_0.1_10/0.38)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              Shop Now
            </Button>

            <button
              type="button"
              onClick={onShopNow}
              className="flex items-center gap-2 font-body text-sm text-foreground/50 hover:text-foreground/80 transition-colors duration-200"
            >
              <span>Explore</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="block"
              >
                <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative ornament — large faint letterform in the right half */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.7 }}
        aria-hidden="true"
        className="absolute right-[8%] bottom-[12%] font-display text-[18vw] leading-none text-foreground/[0.035] select-none pointer-events-none font-semibold hidden lg:block"
      >
        Æ
      </motion.div>

      {/* Bottom fade to product grid */}
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
