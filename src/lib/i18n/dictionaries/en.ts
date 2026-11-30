import type { Dictionary } from "@/types/dictionary";

const en: Dictionary = {
    nav: {
        hero: "Home",
        about: "About",
        techStack: "Tech Stack",
        werdegang: "Experience",
        projects: "Projects",
        contact: "Contact",
    },

    hero: {
        greeting: "Hi, I'm",
        name: "Biniam Tessema",
        title: "Senior Frontend Developer & DevOps/Cloud Engineer",
        tagline:
            "I build scalable web applications and cloud infrastructure on AWS — from UI architecture and CI/CD automation to production deployment.",
        cta: "Learn more about me",
        imageAlt: "Portrait photo of Endashaw Biniam Tessema",
    },

    about: {
        heading: "About Me",
        paragraph1:
            "As Senior Frontend Developer at HanseMerkur, I continue developing frontend features of the existing frontend application and maintain and extend the web services and web interfaces. Previously at ion2s, I was responsible for complex web applications built with React and Remix as well as scalable AWS infrastructures using Terraform, Terragrunt and OpenTofu — automated via Kubernetes, ArgoCD and GitOps workflows.",
        paragraph2:
            "Previously, I worked as a Software Developer at Weber Maschinenbau, where I developed HMI applications for cutting and packaging machines in the IoT and embedded space, including real-time dashboards displaying live machine data in production-critical environments.",
        location: "Hamburg",
        imageAlt: "Portrait photo of Endashaw Biniam Tessema",
        locationLabel: "Location",
        emailLabel: "Email",
        available: "Open to new projects",
        availableLabel: "Status",
    },

    techStack: {
        skillsLabel: "skills",
        heading: "Tech Stack",
        categories: [
            {
                label: "Frontend",
                skills: [
                    "React",
                    "Angular",
                    "TypeScript",
                    "JavaScript",
                    "Next.js",
                    "Remix",
                    "Redux",
                    "Zustand",
                    "AngularJS",
                    "Electron",
                    "Chakra UI",
                    "Material-UI",
                    "StyledComponent",
                    "Tailwind CSS",
                    "Framer Motion",
                    "Sass / CSS",
                    "HTML",
                    "Storybook",
                ],
            },
            {
                label: "Backend & APIs",
                skills: [
                    "Node.js",
                    "Express.js",
                    "Java",
                    "Spring Boot",
                    "Django",
                    "PostgreSQL",
                    "Oracle",
                    "REST",
                    "GraphQL",
                    "SOAP",
                    "WebSocket",
                    "JWT",
                ],
            },
            {
                label: "Testing & Tools",
                skills: [
                    "Jest",
                    "Git",
                    "Vite",
                    "Webpack",
                    "Zod",
                    "React Hook Form",
                    "Axios",
                    "rxjs",
                    "Lerna",
                    "Playwright",
                    "SonarQube",
                    "Claude Code",
                    "GitHub Copilot",
                ],
            },
            {
                label: "DevOps & Cloud",
                skills: [
                    "Docker",
                    "Kubernetes",
                    "Helm",
                    "AWS",
                    "AWS ECS / ECR",
                    "AWS Lambda",
                    "AWS CDK",
                    "CloudFront / S3",
                    "Terraform",
                    "Terragrunt",
                    "OpenTofu",
                    "ArgoCD",
                    "OpenTelemetry",
                    "Prometheus",
                    "Grafana",
                    "GitLab CI",
                ],
            },
            {
                label: "CMS",
                skills: ["WordPress", "MODX", "Contentful", "Directus"],
            },
            {
                label: "Languages",
                skills: ["JavaScript", "Java", "Python", "Go", "SQL", "PHP"],
            },
        ],
    },

    projects: {
        heading: "Projects",
        technologiesLabel: "Technologies used",
        previous: "Previous projects",
        slideLabel: "Project",
        next: "Next projects",
        items: [
            {
                number: "01",
                title: "Frontend & Web Service Development",
                company: "HanseMerkur",
                period: "09/2026 – present",
                description:
                    "Continued development of the existing frontend application using Angular, plus maintenance and further development of the related web services and web interfaces using Java and Spring Boot on Oracle databases. Quality assurance with Playwright and SonarQube, build and deployment pipelines via GitLab CI.",
                tags: [
                    "TypeScript",
                    "Angular",
                    "rxjs",
                    "Java",
                    "Spring Boot",
                    "Oracle",
                    "REST",
                    "Directus",
                    "Playwright",
                    "SonarQube",
                    "GitLab CI",
                    "Claude Code",
                    "GitHub Copilot",
                ],
            },
            {
                number: "02",
                title: "Website / Web Shop Relaunch",
                company: "ion2s",
                period: "02/2024 – 08/2026",
                description:
                    "Greenfield rebuild of a major internet service provider's web shop. Replaced the legacy CMS with Contentful (headless CMS) and introduced an improved checkout flow. Responsible for frontend architecture, cloud infrastructure on AWS using Terraform, Terragrunt and OpenTofu, and GitOps automation via Kubernetes and ArgoCD.",
                tags: [
                    "TypeScript",
                    "React",
                    "Remix",
                    "React Router",
                    "Express.js",
                    "Node.js",
                    "Zod",
                    "React Hook Form",
                    "Zustand",
                    "Storybook",
                    "Chakra UI",
                    "Axios",
                    "JWT",
                    "Contentful",
                    "Rust",
                    "REST",
                    "SOAP",
                    "GraphQL",
                    "Vite",
                    "Jest",
                    "OpenTelemetry",
                    "Docker",
                    "Kubernetes",
                    "AWS",
                    "ArgoCD",
                    "Terraform",
                    "Terragrunt",
                    "OpenTofu",
                ],
            },
            {
                number: "03",
                title: "HMI for Cutting & Packaging Machines",
                company: "Weber Maschinenbau",
                period: "04/2020 – 01/2024",
                description:
                    "Development of an embedded HMI web application for cutting and packaging machines in the food industry. Displays real-time machine data in dashboards and enables direct machine control via a React/Electron application.",
                tags: [
                    "JavaScript",
                    "React",
                    "Redux",
                    "Redux Sagas",
                    "Electron",
                    "Node.js",
                    "WebSocket",
                    "Python",
                    "Django",
                    "PostgreSQL",
                    "Sass",
                    "StyledComponent",
                    "Webpack",
                    "Jest",
                ],
            },
            {
                number: "04",
                title: "Data Visualisation Web Application",
                company: "Intelligent Data Analytics GmbH & Co. KG",
                period: "05/2018 – 03/2020",
                description:
                    "Built a web application to visually display data from multiple sources via configurable dashboards. Simultaneously developed an internal React framework to simplify HTTP requests and REST API integrations. Additionally provided Grafana support: implementing new panels and legacy bugfixes for various client projects.",
                tags: [
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Redux",
                    "Material-UI",
                    "rxjs",
                    "Node.js",
                    "WebSocket",
                    "SQL",
                    "Webpack",
                    "Lerna",
                    "Jest",
                    "Docker",
                    "Go",
                    "AngularJS",
                    "Grafana",
                ],
            },
        ],
    },

    timeline: {
        heading: "Experience",
        presentLabel: "present",
        entries: [
            {
                period: "09/2026 – present",
                role: "Senior Frontend Developer",
                company: "HanseMerkur",
                description:
                    "Continued development of frontend features of the existing frontend application using Angular. Maintenance and further development of web services and web interfaces using Java and Spring Boot on Oracle databases.",
            },
            {
                period: "12/2025 – 08/2026",
                role: "Cloud & DevOps Engineer",
                company: "ion2s",
                description:
                    "Design and provisioning of scalable AWS infrastructures using Terraform, Terragrunt and OpenTofu. Established automated GitOps workflows via Kubernetes and ArgoCD. End-to-end system observability through OpenTelemetry.",
            },
            {
                period: "02/2024 – 08/2026",
                role: "Senior Frontend Developer",
                company: "ion2s",
                description:
                    "Relaunch of a major internet service provider's web shop using React, Remix, TypeScript, Contentful and Chakra UI. Responsible for frontend architecture, component development and CI/CD pipeline.",
            },
            {
                period: "04/2020 – 01/2024",
                role: "Software Developer",
                company: "Weber Maschinenbau",
                description:
                    "Development of an HMI embedded application for cutting and packaging machines in the food industry using React, Redux, Electron and Django/PostgreSQL.",
            },
            {
                period: "05/2018 – 03/2020",
                role: "Junior Frontend Developer",
                company: "Intelligent Data Analytics GmbH & Co. KG",
                description:
                    "Development of an internal React framework and a web application for visualising data from multiple sources. Additionally provided Grafana support: implementing new panels and legacy bugfixes for various client projects.",
            },
            {
                period: "12/2015 – 04/2018",
                role: "Working Student Web Development",
                company: "Internetagentur Signalfeuer",
                description:
                    "Development and maintenance of client websites using ModX and WordPress.",
            },
        ],
    },

    contact: {
        heading: "Get in Touch",
        description:
            "Open to new projects, exciting ideas, or just a quick chat — feel free to reach out.",
        cta: "Send me a message",
        emailLabel: "or write directly",
    },

    footer: {
        tagline: "Built with Next.js, TypeScript & Tailwind CSS.",
        legalNav: "Legal links",
        copyright: "Endashaw Biniam Tessema",
        links: {
            impressum: "Imprint",
            datenschutz: "Privacy Policy",
        },
        social: {
            github: "GitHub profile",
            linkedin: "LinkedIn profile",
            email: "Send an email",
        },
    },

    impressum: {
        heading: "Imprint",
        responsible: "Information according to § 5 TMG (German Telemedia Act)",
        address: {
            name: "Endashaw Biniam Tessema",
            street: "Vierländer Damm 82b",
            city: "20539 Hamburg, Germany",
        },
        contact: {
            heading: "Contact",
            phone: "+49 1525 6457424",
            email: "biniam93@gmail.com",
        },
        disclaimer: "Disclaimer",
        disclaimerText:
            "The content of this website has been compiled with the utmost care. However, I cannot guarantee the accuracy, completeness and timeliness of the content. As a service provider, I am responsible for my own content on these pages in accordance with general laws.",
    },

    datenschutz: {
        heading: "Privacy Policy",
        intro: "The protection of your personal data is of particular importance to me. This privacy policy informs you about the nature, scope and purpose of the processing of personal data on this website.",
        sections: [
            {
                heading: "1. Controller",
                content:
                    "The controller within the meaning of the GDPR is: Endashaw Biniam Tessema, Vierländer Damm 82b, 20539 Hamburg, Germany, email: biniam93@gmail.com",
            },
            {
                heading: "2. Hosting",
                content:
                    "This website is hosted by Vercel Inc., 340 Pine Street Suite 701, San Francisco, California 94104, USA. Vercel automatically processes server log data (IP address, date/time, page accessed) that is technically necessary for the operation of the website. Data processing is based on Art. 6(1)(f) GDPR (legitimate interest). More information: https://vercel.com/legal/privacy-policy",
            },
            {
                heading: "3. Cookies",
                content:
                    "This website does not use tracking cookies or analytics services. Only technically necessary session data is processed by the hosting provider.",
            },
            {
                heading: "4. Contact",
                content:
                    "If you contact me by email, the data you provide (name, email address, content) will only be used to process your request and will not be passed on to third parties. Legal basis: Art. 6(1)(b) GDPR.",
            },
            {
                heading: "5. Your Rights",
                content:
                    "You have the right to access (Art. 15 GDPR), rectification (Art. 16 GDPR), erasure (Art. 17 GDPR), restriction of processing (Art. 18 GDPR) and data portability (Art. 20 GDPR). You may lodge a complaint with the competent data protection supervisory authority.",
            },
        ],
    },

    accessibility: {
        skipToMain: "Skip to main content",
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        quickNav: "Quick navigation",
        mainNav: "Navigation",
        mobileNav: "Mobile navigation",
        switchLanguage: "Switch language",
        currentLanguage: "Current language: English",
        github: "GitHub profile of Endashaw Biniam Tessema (opens in new tab)",
        linkedin:
            "LinkedIn profile of Endashaw Biniam Tessema (opens in new tab)",
        email: "Send email to Endashaw Biniam Tessema",
    },
};

export default en;
