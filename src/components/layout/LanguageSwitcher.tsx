"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  currentLanguageLabel: string;
}

export function LanguageSwitcher({ locale, label, currentLanguageLabel }: LanguageSwitcherProps) {
  const pathname = usePathname();

  function getLocalePath(targetLocale: Locale): string {
    // Replace the current locale prefix with the target locale
    const segments = pathname.split("/");
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
    }
    return segments.join("/") || `/${targetLocale}`;
  }

  const otherLocale: Locale = locale === "de" ? "en" : "de";
  const otherLabel = otherLocale.toUpperCase();

  return (
    <Link
      href={getLocalePath(otherLocale)}
      aria-label={`${otherLabel} – ${label}, ${currentLanguageLabel}`}
      className="
        inline-flex items-center justify-center
        min-h-[44px] min-w-[44px] px-3
        rounded-md border border-border
        text-sm font-medium text-text-secondary
        hover:border-accent hover:text-text-primary
        transition-colors duration-200
        focus-visible:outline-2 focus-visible:outline-accent
      "
    >
      {otherLabel}
    </Link>
  );
}
