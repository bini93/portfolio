"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { TechStackDict } from "@/types/dictionary";

interface TechStackProps {
  dict: TechStackDict;
}

// Category → accent color mapping for visual grouping
const categoryColors: Record<string, string> = {
  Frontend:       "from-blue-500/20 to-blue-500/5   border-blue-500/20",
  "Backend & APIs":"from-violet-500/20 to-violet-500/5 border-violet-500/20",
  "Testing & Tools":"from-emerald-500/20 to-emerald-500/5 border-emerald-500/20",
  "DevOps & Cloud":"from-orange-500/20 to-orange-500/5 border-orange-500/20",
  Sprachen:       "from-pink-500/20 to-pink-500/5   border-pink-500/20",
  Languages:      "from-pink-500/20 to-pink-500/5   border-pink-500/20",
};

const defaultColor = "from-accent/10 to-accent/5 border-accent/20";

export function TechStack({ dict }: TechStackProps) {
  const shouldReduce = useReducedMotion();

  return (
    <SectionWrapper
      id="tech-stack"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-12">
          <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
            03.
          </span>
          {dict.heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dict.categories.map((category, catIndex) => {
            const colorClass = categoryColors[category.label] ?? defaultColor;
            return (
              <motion.div
                key={category.label}
                initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={shouldReduce ? {} : { y: -3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: catIndex * 0.07, ease: "easeOut" }}
                className={`
                  relative overflow-hidden rounded-xl border p-6
                  bg-gradient-to-br ${colorClass}
                  hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]
                  transition-shadow duration-300
                `}
              >
                <h3 className="font-heading font-semibold text-text-primary mb-4 text-sm uppercase tracking-wider">
                  {category.label}
                </h3>
                <ul
                  className="flex flex-wrap gap-2"
                  role="list"
                  aria-label={`${category.label} Skills`}
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="
                        px-2.5 py-1 rounded-md text-xs font-medium
                        bg-background/60 border border-border/60
                        text-text-secondary
                        hover:border-accent/60 hover:text-text-primary hover:bg-background
                        transition-colors duration-200
                        cursor-default
                      "
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
