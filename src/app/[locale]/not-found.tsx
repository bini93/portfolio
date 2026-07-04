"use client";

import { useParams } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

const content: Record<Locale, { code: string; heading: string; body: string; back: string }> = {
  de: {
    code: "404",
    heading: "Seite nicht gefunden",
    body: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    back: "Zur Startseite",
  },
  en: {
    code: "404",
    heading: "Page not found",
    body: "The page you are looking for does not exist or has been moved.",
    back: "Go to home page",
  },
};

export default function LocaleNotFound() {
  const params = useParams();
  const locale = ((params?.locale as Locale) ?? "de") as Locale;
  const t = content[locale] ?? content.de;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="
        outline-none min-h-[60vh]
        flex flex-col items-center justify-center
        px-4 py-24 text-center
      "
    >
      <p
        aria-hidden="true"
        className="font-heading font-bold text-8xl sm:text-9xl text-surface select-none mb-4"
      >
        {t.code}
      </p>
      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4">
        {t.heading}
      </h1>
      <p className="text-text-secondary max-w-md leading-relaxed mb-8">{t.body}</p>
      <a
        href={`/${locale}`}
        className="
          inline-flex items-center gap-2
          min-h-[44px] px-6 py-2.5
          bg-accent-hover hover:bg-[#1d4ed8] text-white
          font-medium rounded-lg
          transition-colors duration-200
        "
      >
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
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        {t.back}
      </a>
    </main>
  );
}
