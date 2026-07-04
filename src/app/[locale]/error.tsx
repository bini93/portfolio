"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const content: Record<Locale, { heading: string; body: string; retry: string; back: string }> = {
  de: {
    heading: "Etwas ist schiefgelaufen",
    body: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es erneut oder kehre zur Startseite zurück.",
    retry: "Erneut versuchen",
    back: "Zur Startseite",
  },
  en: {
    heading: "Something went wrong",
    body: "An unexpected error occurred. Please try again or return to the home page.",
    retry: "Try again",
    back: "Go to home page",
  },
};

export default function LocaleError({ error, reset }: ErrorPageProps) {
  const params = useParams();
  const locale = ((params?.locale as Locale) ?? "de") as Locale;
  const t = content[locale] ?? content.de;

  // Log error details for debugging (only in development)
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[LocaleError]", error);
    }
  }, [error]);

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
      <p className="font-mono text-accent text-sm tracking-widest uppercase mb-4">500</p>
      <h1 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4">
        {t.heading}
      </h1>
      <p className="text-text-secondary max-w-md leading-relaxed mb-2">{t.body}</p>
      {error.digest && (
        <p className="text-xs font-mono text-text-secondary/50 mb-8">
          Error ID: {error.digest}
        </p>
      )}
      {!error.digest && <div className="mb-8" />}

      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={reset}
          className="
            min-h-[44px] px-6 py-2.5
            bg-accent-hover hover:bg-[#1d4ed8] text-white
            font-medium rounded-lg
            transition-colors duration-200
          "
        >
          {t.retry}
        </button>
        <a
          href={`/${locale}`}
          className="
            min-h-[44px] px-6 py-2.5
            border border-border
            text-text-secondary hover:text-text-primary hover:border-accent
            font-medium rounded-lg
            transition-colors duration-200
            inline-flex items-center
          "
        >
          {t.back}
        </a>
      </div>
    </main>
  );
}
