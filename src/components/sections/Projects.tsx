"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { ProjectsDict } from "@/types/dictionary";

interface ProjectsProps {
  dict: ProjectsDict;
}

export function Projects({ dict }: ProjectsProps) {
  const shouldReduce = useReducedMotion();

  return (
    <SectionWrapper
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-12">
          <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
            05.
          </span>
          {dict.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {dict.items.map((project, index) => (
            <motion.article
              key={project.number}
              initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduce ? {} : { y: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              aria-labelledby={`project-${project.number}-title`}
              className="
                group relative flex flex-col
                bg-surface rounded-xl border border-border p-6
                hover:border-accent/50
                hover:shadow-[0_16px_40px_rgba(59,130,246,0.1)]
                transition-colors duration-300
              "
            >
              {/* Project number */}
              <span
                aria-hidden="true"
                className="
                  font-mono text-5xl font-bold
                  text-border group-hover:text-accent/20
                  absolute top-4 right-6
                  select-none transition-colors duration-300
                "
              >
                {project.number}
              </span>

              {/* Header */}
              <header className="mb-4 pr-10">
                <time
                  className="text-xs font-mono text-accent uppercase tracking-wider block mb-1"
                  dateTime={project.period}
                >
                  {project.period}
                </time>
                <h3
                  id={`project-${project.number}-title`}
                  className="font-heading font-semibold text-text-primary text-lg leading-tight mb-1"
                >
                  {project.title}
                </h3>
                <p className="text-accent text-sm font-medium">{project.company}</p>
              </header>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>

              {/* Tech tags */}
              <footer>
                <ul
                  className="flex flex-wrap gap-1.5"
                  role="list"
                  aria-label="Verwendete Technologien"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="
                        px-2 py-0.5 rounded text-xs font-mono
                        bg-background border border-border/70
                        text-text-secondary
                      "
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
