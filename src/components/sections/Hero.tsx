"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import profileImage from "@/assets/profile.jpg";
import type { HeroDict } from "@/types/dictionary";

interface HeroProps {
  dict: HeroDict;
}

export function Hero({ dict }: HeroProps) {
  const shouldReduce = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduce ? {} : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" } as Transition,
  });

  return (
    <section
      id="hero"
      className="
        relative min-h-screen flex items-center
        px-4 sm:px-6 lg:px-8
      "
      aria-labelledby="hero-heading"
    >
      {/* Radial gradient background glow */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.12)_0%,_transparent_60%)]
        "
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-24 lg:py-0">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.p
              {...fadeUp(0)}
              className="text-accent font-mono text-sm mb-4 tracking-widest uppercase"
            >
              {dict.greeting}
            </motion.p>

            <motion.h1
              {...fadeUp(0.1)}
              id="hero-heading"
              className="
                font-heading font-bold
                text-4xl sm:text-5xl lg:text-6xl
                leading-tight mb-4
              "
            >
              <span
                className="
                  bg-gradient-to-r from-text-primary via-accent to-text-primary
                  bg-clip-text text-transparent
                  bg-[length:200%_auto] animate-[shimmer_4s_linear_infinite]
                "
                style={{ backgroundPosition: "var(--shimmer-x) center" }}
              >
                {dict.name}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="
                font-heading font-semibold
                text-xl sm:text-2xl text-text-secondary mb-6
              "
            >
              {dict.title}
            </motion.p>

            <motion.p
              {...fadeUp(0.3)}
              className="text-text-secondary leading-relaxed max-w-lg mb-8 text-base sm:text-lg"
            >
              {dict.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
              <a
                href="#about"
                className="
                  inline-flex items-center gap-2
                  min-h-[44px] px-6 py-2.5
                  bg-accent-hover hover:bg-[#1d4ed8]
                  text-white font-medium rounded-lg
                  transition-colors duration-200
                  focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2
                "
              >
                {dict.cta}
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </a>

              <a
                href="mailto:biniam93@gmail.com"
                className="
                  inline-flex items-center gap-2
                  min-h-[44px] px-6 py-2.5
                  border border-border
                  text-text-secondary hover:text-text-primary hover:border-accent
                  font-medium rounded-lg
                  transition-colors duration-200
                "
              >
                Contact
              </a>
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            {...fadeUp(0.2)}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div
                aria-hidden="true"
                className="
                  absolute -inset-1 rounded-full
                  bg-gradient-to-br from-accent/30 to-transparent
                "
              />
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-border">
                <Image
                  src={profileImage}
                  alt={dict.imageAlt}
                  fill
                  sizes="(max-width: 640px) 224px, 288px"
                  className="object-cover object-top"
                  placeholder="blur"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
