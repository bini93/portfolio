import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = ((await params).locale as Locale) ?? "de";
  const dict = await getDictionary(locale);
  const { impressum } = dict;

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

        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-2">
          {impressum.heading}
        </h1>
        <p className="text-text-secondary mb-8">{impressum.responsible}</p>

        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 mb-8">
          <address className="not-italic space-y-1 text-text-primary">
            <p className="font-semibold">{impressum.address.name}</p>
            <p>{impressum.address.street}</p>
            <p>{impressum.address.city}</p>
          </address>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 mb-8">
          <h2 className="font-heading font-semibold text-text-primary text-xl mb-4">
            {impressum.contact.heading}
          </h2>
          <dl className="space-y-2">
            <div>
              <dt className="text-xs font-mono text-accent uppercase tracking-wider">
                {locale === "de" ? "Telefon" : "Phone"}
              </dt>
              <dd>
                <a
                  href={`tel:${impressum.contact.phone.replace(/\s/g, "")}`}
                  className="text-text-primary hover:text-accent transition-colors"
                >
                  {impressum.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-mono text-accent uppercase tracking-wider">
                E-Mail
              </dt>
              <dd>
                <a
                  href={`mailto:${impressum.contact.email}`}
                  className="text-text-primary hover:text-accent transition-colors"
                >
                  {impressum.contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="prose prose-invert prose-sm max-w-none">
          <h2 className="font-heading font-semibold text-text-primary text-xl mb-3">
            {impressum.disclaimer}
          </h2>
          <p className="text-text-secondary leading-relaxed">{impressum.disclaimerText}</p>
        </div>
      </div>
    </main>
  );
}
