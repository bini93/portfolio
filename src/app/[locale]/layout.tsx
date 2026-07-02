import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { StoreProvider } from "@/lib/store/StoreProvider";
import { SkipLink } from "@/components/ui/SkipLink";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = ((await params).locale as Locale) ?? "de";
  return {
    title:
      locale === "de"
        ? "Endashaw Biniam Tessema — Senior Frontend Developer"
        : "Endashaw Biniam Tessema — Senior Frontend Developer",
    description:
      locale === "de"
        ? "Portfolio von Endashaw Biniam Tessema, Senior Frontend Developer aus Hamburg. React, TypeScript, Next.js."
        : "Portfolio of Endashaw Biniam Tessema, Senior Frontend Developer based in Hamburg. React, TypeScript, Next.js.",
    metadataBase: new URL("https://bini93.vercel.app"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        de: "/de",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_US",
      siteName: "Endashaw Biniam Tessema",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = ((await params).locale as Locale) ?? "de";
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${outfit.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-background text-text-primary font-body antialiased">
        <StoreProvider>
          <CursorGlow />
          <SkipLink label={dict.accessibility.skipToMain} />
          <Header
            navDict={dict.nav}
            a11yDict={dict.accessibility}
            locale={locale}
          />
          {/* pt-14 = height of fixed top bar */}
          <div className="pt-14">
            {children}
            <Footer
              footerDict={dict.footer}
              locale={locale}
            />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
