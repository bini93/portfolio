"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import type { Locale } from "@/lib/i18n/config";
import { useUiStore } from "@/lib/store/StoreProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavLink {
  href: string;
  label: string;
  id: string;
}

interface SocialLink {
  href: string;
  label: string;
  icon: ReactNode;
}

interface MobileDrawerProps {
  navLinks: NavLink[];
  locale: Locale;
  closeLabel: string;
  drawerLabel: string;
  navLabel: string;
  switchLanguageLabel: string;
  currentLanguageLabel: string;
  socialLinks: SocialLink[];
}

export function NavDrawer({
  navLinks,
  locale,
  closeLabel,
  drawerLabel,
  navLabel,
  switchLanguageLabel,
  currentLanguageLabel,
  socialLinks,
}: MobileDrawerProps) {
  const isOpen = useUiStore((s) => s.isMobileMenuOpen);
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen);
  const activeSection = useUiStore((s) => s.activeSection);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      previousFocusRef.current?.focus();
    }
  }, [isOpen]);

  // Escape key + focus trap
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      const drawer = document.getElementById("mobile-menu");
      if (!drawer) return;
      const focusable = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setMobileMenuOpen]);

  const linkVariants: Variants = {
    hidden: { opacity: 0, x: 24 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.05 + i * 0.06, duration: 0.3, ease: "easeOut" as const },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Panel */}
          <motion.div
            id="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={drawerLabel}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="
              fixed top-0 right-0 z-50 h-full w-full max-w-xs
              flex flex-col
              bg-surface border-l border-border
              shadow-[−20px_0_60px_rgba(0,0,0,0.5)]
            "
          >
            {/* Header row */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border/60">
              <span className="font-heading font-bold text-lg text-text-primary">EBT</span>
              <button
                ref={closeButtonRef}
                onClick={() => setMobileMenuOpen(false)}
                aria-label={closeLabel}
                className="
                  min-h-[44px] min-w-[44px] flex items-center justify-center
                  rounded-md text-text-secondary hover:text-text-primary
                  hover:bg-background/60 transition-colors duration-200
                "
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav aria-label={navLabel} className="px-4 py-6 flex-1 overflow-y-auto">
              <ul className="space-y-1" role="list">
                {navLinks.map(({ href, label, id }, index) => {
                  const isActive = activeSection === id;
                  return (
                    <motion.li
                      key={id}
                      custom={index}
                      variants={linkVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <a
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={`
                          group flex items-center gap-4
                          px-4 py-3.5 rounded-xl
                          min-h-[52px] transition-all duration-200
                          border-l-2
                          ${isActive
                            ? "border-accent bg-accent/10 text-text-primary"
                            : "border-transparent text-text-secondary hover:border-border hover:bg-background/50 hover:text-text-primary"
                          }
                        `}
                      >
                        <span className={`font-mono text-[10px] tracking-widest flex-shrink-0 transition-colors duration-200 ${isActive ? "text-accent" : "text-text-secondary/50 group-hover:text-text-secondary"}`}>
                          0{index + 1}
                        </span>
                        <span className="text-sm font-medium tracking-wide">{label}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer area: social + language */}
            <div className="px-6 py-6 border-t border-border/60 space-y-4">
              <div className="flex items-center gap-2">
                {socialLinks.map(({ href, label, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="
                      min-h-[44px] min-w-[44px] flex items-center justify-center
                      rounded-md text-text-secondary hover:text-accent
                      hover:bg-background/60 transition-colors duration-200
                    "
                  >
                    {icon}
                  </a>
                ))}
              </div>
              <LanguageSwitcher
                locale={locale}
                label={switchLanguageLabel}
                currentLanguageLabel={currentLanguageLabel}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
