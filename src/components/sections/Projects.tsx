"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { ProjectsDict } from "@/types/dictionary";

interface ProjectsProps {
  dict: ProjectsDict;
}

export function Projects({ dict }: ProjectsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector("article");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: direction * (card.clientWidth + gap),
      behavior: "smooth",
    });
  };

  const arrowClass = `
    hidden sm:flex items-center justify-center w-10 h-10 rounded-full
    border border-border bg-surface text-text-primary
    hover:border-accent/60 hover:text-accent
    disabled:opacity-30 disabled:pointer-events-none
    transition-colors duration-200
  `;

  return (
    <SectionWrapper
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary">
            <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
              05.
            </span>
            {dict.heading}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              className={arrowClass}
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label={dict.previous}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className={arrowClass}
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label={dict.next}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateEdges}
          tabIndex={0}
          role="region"
          aria-label={dict.heading}
          className="
            flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth
            -mx-4 px-4 sm:mx-0 sm:px-0 py-2 pb-4
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            [&>article:first-child]:ml-auto [&>article:last-child]:mr-auto
          "
        >
          {dict.items.map((project) => (
            <article
              key={project.number}
              aria-labelledby={`project-${project.number}-title`}
              className="
                group relative flex flex-col flex-none snap-start
                w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]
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
            </article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
