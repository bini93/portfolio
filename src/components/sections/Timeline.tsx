"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { TimelineDict } from "@/types/dictionary";

interface TimelineProps {
  dict: TimelineDict;
}

export function Timeline({ dict }: TimelineProps) {
  const shouldReduce = useReducedMotion();

  return (
    <SectionWrapper
      id="werdegang"
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-12">
          <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
            04.
          </span>
          {dict.heading}
        </h2>

        <ol className="relative" aria-label={dict.heading}>
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-border"
          />

          {dict.entries.map((entry, index) => (
            <motion.li
              key={index}
              initial={shouldReduce ? {} : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="relative pl-12 sm:pl-16 pb-12 last:pb-0"
            >
              {/* Dot */}
              <div
                aria-hidden="true"
                className="
                  absolute left-[13px] sm:left-[19px] top-1.5
                  w-3 h-3 rounded-full
                  bg-accent border-2 border-background
                  ring-4 ring-accent/20
                "
              />

              <motion.article
                whileHover={shouldReduce ? {} : { y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="
                  bg-surface rounded-xl border border-border p-6
                  hover:border-accent/50 hover:shadow-[0_8px_30px_rgba(59,130,246,0.08)]
                  transition-colors duration-300
                "
              >
                <time
                  className="text-xs font-mono text-accent uppercase tracking-wider block mb-2"
                  dateTime={entry.period}
                >
                  {entry.period}
                </time>
                <h3 className="font-heading font-semibold text-text-primary text-lg mb-1">
                  {entry.role}
                </h3>
                <p className="text-accent text-sm font-medium mb-3">{entry.company}</p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {entry.description}
                </p>
              </motion.article>
            </motion.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
