import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = ((await params).locale as Locale) ?? "de";
  const dict = await getDictionary(locale);
  const { datenschutz } = dict;

  return (
    <main id="main-content" tabIndex={-1} className="outline-none py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Back link */}
        <Link
          href={`/${locale}`}
          className="
            inline-flex items-center gap-2 mb-8
            text-sm text-text-secondary hover:text-accent
            transition-colors duration-200
            min-h-[44px]
          "
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          {locale === "de" ? "Zurück" : "Back"}
        </Link>

        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4">
          {datenschutz.heading}
        </h1>
        <p className="text-text-secondary mb-12 leading-relaxed">{datenschutz.intro}</p>

        <div className="space-y-8">
          {datenschutz.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading font-semibold text-text-primary text-xl mb-3">
                {section.heading}
              </h2>
              <p className="text-text-secondary leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
