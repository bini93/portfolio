"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import type { TechStackDict } from "@/types/dictionary";

interface TechStackProps {
    dict: TechStackDict;
}

// Category → accent color mapping for visual grouping
const categoryColors: Record<string, string> = {
    Frontend: "from-blue-500/20 to-blue-500/5   border-blue-500/20",
    "Backend & APIs": "from-violet-500/20 to-violet-500/5 border-violet-500/20",
    "Testing & Tools":
        "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20",
    "DevOps & Cloud": "from-orange-500/20 to-orange-500/5 border-orange-500/20",
    CMS: "from-teal-500/20 to-teal-500/5   border-teal-500/20",
    Sprachen: "from-pink-500/20 to-pink-500/5   border-pink-500/20",
    Languages: "from-pink-500/20 to-pink-500/5   border-pink-500/20",
};

const defaultColor = "from-accent/10 to-accent/5 border-accent/20";

// Simple Icons CDN: https://cdn.simpleicons.org/{slug}/{hex-color}
const TECH_ICONS: Record<string, string> = {
    // Frontend
    React: "https://cdn.simpleicons.org/react/61DAFB",
    TypeScript: "https://cdn.simpleicons.org/typescript/3178C6",
    JavaScript: "https://cdn.simpleicons.org/javascript/F7DF1E",
    "Next.js": "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
    Remix: "https://cdn.simpleicons.org/remix/FFFFFF",
    Redux: "https://cdn.simpleicons.org/redux/764ABC",
    Angular: "https://cdn.simpleicons.org/angular/DD0031",
    AngularJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    Electron: "https://cdn.simpleicons.org/electron/47848F",
    "Chakra UI": "https://cdn.simpleicons.org/chakraui/319795",
    "Material-UI": "https://cdn.simpleicons.org/mui/007FFF",
    StyledComponent: "https://cdn.simpleicons.org/styledcomponents/DB7093",
    "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    "Framer Motion": "https://cdn.simpleicons.org/framer/0055FF",
    "Sass / CSS": "https://cdn.simpleicons.org/sass/CC6699",
    HTML: "https://cdn.simpleicons.org/html5/E34F26",
    Storybook: "https://cdn.simpleicons.org/storybook/FF4785",
    // Backend & APIs
    "Node.js": "https://cdn.simpleicons.org/nodedotjs/5FA04E",
    "Express.js": "https://cdn.simpleicons.org/express/FFFFFF",
    Django: "https://cdn.simpleicons.org/django/44B78B",
    PostgreSQL: "https://cdn.simpleicons.org/postgresql/4169E1",
    Java: "https://cdn.simpleicons.org/openjdk/FFFFFF",
    "Spring Boot": "https://cdn.simpleicons.org/springboot/6DB33F",
    Oracle: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
    GraphQL: "https://cdn.simpleicons.org/graphql/E10098",
    JWT: "https://cdn.simpleicons.org/jsonwebtokens/FFFFFF",
    // Testing & Tools
    Playwright: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
    SonarQube: "https://cdn.simpleicons.org/sonarqubeserver/4E9BCD",
    "Claude Code": "https://cdn.simpleicons.org/claude/D97757",
    "GitHub Copilot": "https://cdn.simpleicons.org/githubcopilot/FFFFFF",
    Lerna: "https://cdn.simpleicons.org/lerna/9333EA",
    Jest: "https://cdn.simpleicons.org/jest/C21325",
    Git: "https://cdn.simpleicons.org/git/F05032",
    Vite: "https://cdn.simpleicons.org/vite/646CFF",
    Webpack: "https://cdn.simpleicons.org/webpack/8DD6F9",
    Zod: "https://cdn.simpleicons.org/zod/3E67B1",
    "React Hook Form": "https://cdn.simpleicons.org/reacthookform/EC5990",
    Axios: "https://cdn.simpleicons.org/axios/5A29E4",
    rxjs: "https://cdn.simpleicons.org/reactivex/B7178C",
    // DevOps & Cloud
    Docker: "https://cdn.simpleicons.org/docker/2496ED",
    Kubernetes: "https://cdn.simpleicons.org/kubernetes/326CE5",
    AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "AWS ECS / ECR": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "AWS Lambda": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "AWS CDK": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "CloudFront / S3": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
    "GitLab CI": "https://cdn.simpleicons.org/gitlab/FC6D26",
    OpenTofu: "https://cdn.simpleicons.org/opentofu/FFDA18",
    Terraform: "https://cdn.simpleicons.org/terraform/844FBA",
    ArgoCD: "https://cdn.simpleicons.org/argo/EF7B4D",
    OpenTelemetry: "https://cdn.simpleicons.org/opentelemetry/FFFFFF",
    Prometheus: "https://cdn.simpleicons.org/prometheus/E6522C",
    Grafana: "https://cdn.simpleicons.org/grafana/F46800",
    Helm: "https://cdn.simpleicons.org/helm/0F1689",
    // CMS
    MODX: "https://cdn.simpleicons.org/modx/5BA3E5",
    WordPress: "https://cdn.simpleicons.org/wordpress/21759B",
    Directus: "https://cdn.simpleicons.org/directus/6644FF",
    Contentful: "https://cdn.simpleicons.org/contentful/2478CC",
    // Languages
    Python: "https://cdn.simpleicons.org/python/3776AB",
    Go: "https://cdn.simpleicons.org/go/00ADD8",
    PHP: "https://cdn.simpleicons.org/php/777BB4",
};

export function TechStack({ dict }: TechStackProps) {
    const shouldReduce = useReducedMotion();

    return (
        <SectionWrapper
            id="tech-stack"
            className="py-24 px-4 sm:px-6 lg:px-8 bg-surface/30"
        >
            <div className="max-w-6xl mx-auto">
                <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-12">
                    <span className="text-accent font-mono text-sm block mb-2 tracking-widest uppercase">
                        03.
                    </span>
                    {dict.heading}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {dict.categories.map((category, catIndex) => {
                        const colorClass =
                            categoryColors[category.label] ?? defaultColor;
                        return (
                            <motion.div
                                key={category.label}
                                initial={
                                    shouldReduce ? {} : { opacity: 0, y: 20 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={shouldReduce ? {} : { y: -3 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.45,
                                    delay: catIndex * 0.07,
                                    ease: "easeOut",
                                }}
                                className={`
                  relative overflow-hidden rounded-xl border p-6
                  bg-gradient-to-br ${colorClass}
                  hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]
                  transition-shadow duration-300
                `}
                            >
                                <h3 className="font-heading font-semibold text-text-primary mb-4 text-sm uppercase tracking-wider">
                                    {category.label}
                                </h3>
                                <ul
                                    className="flex flex-wrap gap-2"
                                    role="list"
                                    aria-label={`${category.label} ${dict.skillsLabel}`}
                                >
                                    {category.skills.map((skill) => {
                                        const iconUrl = TECH_ICONS[skill];
                                        return (
                                            <li
                                                key={skill}
                                                className="
                          flex items-center gap-1.5
                          px-2.5 py-1 rounded-md text-xs font-medium
                          bg-background/60 border border-border/60
                          text-text-secondary
                          hover:border-accent/60 hover:text-text-primary hover:bg-background
                          transition-colors duration-200
                          cursor-default
                        "
                                            >
                                                {iconUrl && (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={iconUrl}
                                                        alt=""
                                                        aria-hidden="true"
                                                        width={14}
                                                        height={14}
                                                        className="flex-shrink-0 opacity-80"
                                                    />
                                                )}
                                                {skill}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </SectionWrapper>
    );
}
