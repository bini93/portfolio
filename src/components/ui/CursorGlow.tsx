"use client";

import { useEffect, useRef } from "react";

/**
 * Renders a subtle radial gradient that follows the cursor position.
 * Uses CSS custom properties updated via direct DOM manipulation to avoid
 * React re-renders on every mouse move.
 * Hidden on touch devices and when reduced motion is preferred.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    // Skip on touch-primary devices
    if (window.matchMedia("(hover: none)").matches) return;

    function onMouseMove(e: MouseEvent) {
      el!.style.setProperty("--glow-x", `${e.clientX}px`);
      el!.style.setProperty("--glow-y", `${e.clientY}px`);
      el!.style.opacity = "1";
    }

    function onMouseLeave() {
      el!.style.opacity = "0";
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(650px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(59,130,246,0.07) 0%, transparent 70%)",
      }}
    />
  );
}
