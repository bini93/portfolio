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
  const [stops, setStops] = useState(dict.items.length);
  const [active, setActive] = useState(0);

  const getStep = () => {
    const el = trackRef.current;
    const card = el?.querySelector("article");
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.clientWidth + gap;
  };

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    const step = getStep();
    if (!el || !step) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setStops(Math.max(1, Math.round(max / step) + 1));
    setActive(Math.min(Math.round(el.scrollLeft / step), Math.round(max / step)));
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * getStep(),
      behavior: "smooth",
    });
  };

  const [dragging, setDragging] = useState(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !trackRef.current) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    const delta = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(delta) > 5) {
      drag.current.moved = true;
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    if (drag.current.moved) el.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!drag.current.active || !el) return;
    const wasDragging = drag.current.moved;
    drag.current.active = false;
    if (!wasDragging) return;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    setDragging(false);
    const step = getStep();
    if (step) {
      const max = el.scrollWidth - el.clientWidth;
      el.scrollTo({
        left: Math.min(Math.round(el.scrollLeft / step) * step, max),
        behavior: "smooth",
      });
    }
  };

  const scrollToStop = (index: number) => {
    trackRef.current?.scrollTo({ left: index * getStep(), behavior: "smooth" });
  };

  const arrowClass = `
    flex items-center justify-center w-10 h-10 rounded-full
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
        </div>

        <div
          ref={trackRef}
          onScroll={updateEdges}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (drag.current.moved) {
              e.preventDefault();
              e.stopPropagation();
              drag.current.moved = false;
            }
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={dict.heading}
          className={`
            flex gap-6 overflow-x-auto
            ${dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory scroll-smooth sm:cursor-grab"}
            -mx-4 px-10 sm:mx-0 sm:px-0 py-2 pb-4
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            [&>article:first-child]:ml-auto [&>article:last-child]:mr-auto
          `}
        >
          {dict.items.map((project) => (
            <article
              key={project.number}
              aria-labelledby={`project-${project.number}-title`}
              className="
                group relative flex flex-col flex-none snap-center sm:snap-start
                w-[calc(100vw-5rem)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]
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
                  aria-label={dict.technologiesLabel}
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

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            className={arrowClass}
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label={dict.previous}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: stops }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToStop(i)}
                aria-label={`${dict.slideLabel} ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className="group/dot flex h-8 w-6 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    i === active
                      ? "w-6 bg-accent"
                      : "w-2 bg-text-secondary/50 group-hover/dot:bg-accent/70"
                  }`}
                />
              </button>
            ))}
          </div>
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
    </SectionWrapper>
  );
}
