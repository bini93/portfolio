import Link from "next/link";
import type { FooterDict } from "@/types/dictionary";
import type { Locale } from "@/lib/i18n/config";

interface FooterProps {
  footerDict: FooterDict;
  locale: Locale;
}

export function Footer({ footerDict, locale }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
          {/* Legal Links */}
          <nav aria-label={footerDict.legalNav}>
            <ul className="flex items-center gap-5" role="list">
              <li>
                <Link
                  href={`/${locale}/impressum`}
                  className="hover:text-text-primary transition-colors duration-200"
                >
                  {footerDict.links.impressum}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/datenschutz`}
                  className="hover:text-text-primary transition-colors duration-200"
                >
                  {footerDict.links.datenschutz}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Copyright + Tagline */}
          <p className="text-text-secondary/80">
            © {currentYear} {footerDict.copyright} · {footerDict.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
