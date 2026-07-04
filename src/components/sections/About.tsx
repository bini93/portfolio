import Image from "next/image";
import profileImage2 from "@/assets/DSC08841-2.jpg";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { AboutDict } from "@/types/dictionary";

interface AboutProps {
  dict: AboutDict;
}

export function About({ dict }: AboutProps) {
  const infoItems = [
    { label: dict.locationLabel, value: dict.location },
    { label: dict.emailLabel, value: "biniam93@gmail.com", isEmail: true },
    { label: dict.availableLabel, value: dict.available },
  ];

  return (
    <SectionWrapper
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-8">
          <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
            02.
          </span>
          {dict.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text */}
          <div>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>{dict.paragraph1}</p>
              <p>{dict.paragraph2}</p>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-surface rounded-xl border border-border overflow-hidden">
            {/* Photo */}
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={profileImage2}
                alt="Porträtfoto von Endashaw Biniam Tessema"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-6 sm:p-8">
            <dl className="space-y-4">
              {infoItems.map(({ label, value, isEmail }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="text-xs font-mono text-accent uppercase tracking-wider">
                    {label}
                  </dt>
                  <dd className="text-text-primary font-medium">
                    {isEmail ? (
                      <a
                        href={`mailto:${value}`}
                        className="
                          hover:text-accent transition-colors duration-200
                          focus-visible:outline-2 focus-visible:outline-accent focus-visible:rounded-sm
                        "
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
