import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Timeline } from "@/components/sections/Timeline";
import { Projects } from "@/components/sections/Projects";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = ((await params).locale as Locale) ?? "de";
  const dict = await getDictionary(locale);

  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <Hero dict={dict.hero} />
      <About dict={dict.about} />
      <TechStack dict={dict.techStack} />
      <Timeline dict={dict.timeline} />
      <Projects dict={dict.projects} />

      {/* Contact anchor for nav link */}
      <section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8 text-center"
        aria-label={dict.nav.contact}
      >
        <div className="max-w-lg mx-auto">
          <p className="font-mono text-accent text-sm tracking-widest uppercase mb-4">06.</p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4">
            {dict.nav.contact}
          </h2>
          <p className="text-text-secondary mb-8">
            {dict.about.emailLabel}
          </p>
          <a
            href="mailto:biniam93@gmail.com"
            className="
              inline-flex items-center gap-2
              min-h-[44px] px-8 py-3
              bg-accent hover:bg-accent-hover
              text-white font-medium rounded-lg
              transition-colors duration-200
              text-lg
            "
          >
            biniam93@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
