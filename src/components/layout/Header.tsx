"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { NavDict, AccessibilityDict } from "@/types/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { useUiStore } from "@/lib/store/StoreProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavDrawer } from "./NavDrawer";

interface HeaderProps {
  navDict: NavDict;
  a11yDict: AccessibilityDict;
  locale: Locale;
}

const SECTION_IDS = ["hero", "about", "tech-stack", "werdegang", "projects", "contact"];

export const SOCIAL_LINKS = [
  {
    href: "https://github.com/bini93",
    label: "GitHub",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    href: "https://de.linkedin.com/in/biniam-tessema-587414145",
    label: "LinkedIn",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    href: "mailto:biniam93@gmail.com",
    label: "E-Mail",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export function Header({ navDict, a11yDict, locale }: HeaderProps) {
  const pathname = usePathname();
  const activeSection = useUiStore((s) => s.activeSection);
  const setActiveSection = useUiStore((s) => s.setActiveSection);
  const isDrawerOpen = useUiStore((s) => s.isMobileMenuOpen);
  const setDrawerOpen = useUiStore((s) => s.setMobileMenuOpen);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.35, rootMargin: "-60px 0px -20% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [setActiveSection]);

  const isOnePager = pathname === `/${locale}` || pathname === `/${locale}/`;

  const navLinks = [
    { href: "#hero",       label: navDict.hero,      id: "hero" },
    { href: "#about",      label: navDict.about,     id: "about" },
    { href: "#tech-stack", label: navDict.techStack, id: "tech-stack" },
    { href: "#werdegang",  label: navDict.werdegang, id: "werdegang" },
    { href: "#projects",   label: navDict.projects,  id: "projects" },
    { href: "#contact",    label: navDict.contact,   id: "contact" },
  ];

  return (
    <>
      {/* ── FIXED TOP BAR (all breakpoints) ─────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-30 h-14
          flex items-center justify-between px-5 sm:px-8
          bg-background/80 backdrop-blur-md border-b border-border/30"
      >
        {/* Logo */}
        <a
          href={isOnePager ? "#hero" : `/${locale}`}
          className="font-heading font-bold text-xl text-text-primary hover:text-accent
            transition-colors duration-200 min-h-[44px] flex items-center gap-2"
        >
          EBT
        </a>

        {/* Right: Language Switcher + Hamburger */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher
            locale={locale}
            label={a11yDict.switchLanguage}
            currentLanguageLabel={a11yDict.currentLanguage}
          />

          {/* Animated Hamburger */}
          <button
            aria-label={a11yDict.openMenu}
            aria-expanded={isDrawerOpen}
            aria-controls="nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-[5px]
              rounded-md text-text-secondary hover:text-text-primary hover:bg-surface
              transition-colors duration-200"
          >
            <span className={`block w-5 h-px bg-current transition-all duration-300 origin-center
              ${isDrawerOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all duration-300
              ${isDrawerOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-5 h-px bg-current transition-all duration-300 origin-center
              ${isDrawerOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>
        </div>
      </header>

      {/* ── DOT NAVIGATION — Desktop only, right side ────────── */}
      {isOnePager && (
        <nav
          aria-label={a11yDict.quickNav}
          className="hidden lg:flex flex-col items-end gap-4 fixed right-6 top-1/2 -translate-y-1/2 z-20"
        >
          {navLinks.map(({ href, label, id }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={href}
                aria-label={label}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-2.5 py-1"
              >
                {/* Label — fades in on hover from right */}
                <span className="text-[9px] font-mono uppercase tracking-[0.18em]
                  text-text-secondary opacity-0 translate-x-1
                  group-hover:opacity-100 group-hover:translate-x-0
                  transition-all duration-200 select-none">
                  {label}
                </span>
                {/* Dot */}
                <span className={`
                  flex-shrink-0 rounded-full transition-all duration-300
                  ${isActive
                    ? "w-2.5 h-2.5 bg-accent"
                    : "w-1.5 h-1.5 bg-border group-hover:bg-text-secondary/50 group-hover:w-2 group-hover:h-2"
                  }
                `} />
              </a>
            );
          })}
        </nav>
      )}

      {/* ── NAVIGATION DRAWER (all breakpoints, from right) ─── */}
      <NavDrawer
        navLinks={navLinks}
        locale={locale}
        closeLabel={a11yDict.closeMenu}
        drawerLabel={a11yDict.mainNav}
        navLabel={a11yDict.mobileNav}
        switchLanguageLabel={a11yDict.switchLanguage}
        currentLanguageLabel={a11yDict.currentLanguage}
        socialLinks={SOCIAL_LINKS}
      />
    </>
  );
}
