import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Timeline } from "@/components/sections/Timeline";
import { Projects } from "@/components/sections/Projects";

const EMAIL = "biniam93@gmail.com";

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

            {/* Contact section */}
            <section
                id="contact"
                className="py-24 px-4 sm:px-6 lg:px-8 text-center"
                aria-labelledby="contact-heading"
            >
                <div className="max-w-lg mx-auto">
                    <p className="font-mono text-accent text-sm tracking-widest uppercase mb-4">
                        06.
                    </p>
                    <h2
                        id="contact-heading"
                        className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4"
                    >
                        {dict.contact.heading}
                    </h2>
                    <p className="text-text-secondary mb-8 leading-relaxed">
                        {dict.contact.description}
                    </p>

                    <a
                        href={`mailto:${EMAIL}`}
                        className="
                          inline-flex items-center gap-2.5
                          min-h-[44px] px-8 py-3
                          bg-accent-hover hover:bg-[#1d4ed8]
                          text-white font-medium rounded-lg
                          transition-colors duration-200
                          text-base
                        "
                    >
                        {/* Mail icon */}
                        <svg
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        {dict.contact.cta}
                    </a>

                    {/* <p className="mt-5 text-xs text-text-secondary">
                        {dict.contact.emailLabel}{" "}
                        <a
                            href={`mailto:${EMAIL}`}
                            className="text-accent hover:underline focus-visible:outline-none focus-visible:underline"
                        >
                            {EMAIL}
                        </a>
                    </p> */}
                </div>
            </section>
        </main>
    );
}
