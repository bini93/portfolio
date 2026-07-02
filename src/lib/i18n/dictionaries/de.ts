import type { Dictionary } from "@/types/dictionary";

const de: Dictionary = {
    nav: {
        hero: "Start",
        about: "Über mich",
        techStack: "Tech Stack",
        werdegang: "Werdegang",
        projects: "Projekte",
        contact: "Kontakt",
    },

    hero: {
        greeting: "Hallo, ich bin",
        name: "Biniam Tessema",
        title: "Senior Frontend Developer & DevOps/Cloud Engineer",
        tagline:
            "Ich entwickle performante, barrierefreie Web­anwendungen mit modernem React-Ökosystem — von der UI-Architektur bis zum Production-Deployment.",
        cta: "Mehr über mich",
        imageAlt: "Porträtfoto von Endashaw Biniam Tessema",
    },

    about: {
        heading: "Über mich",
        paragraph1:
            "Als Frontend-Entwickler und DevOps/Cloud Engineer bei ion2s liegt mein Fokus auf der Entwicklung komplexer Webanwendungen — weit über reine UI/UX-Aspekte hinaus. Ich bringe tiefgehende Kenntnisse im gesamten React-Ökosystem mit und vereine technische Architektur mit nutzerzentriertem Design.",
        paragraph2:
            "Zuvor war ich als Software-Entwickler bei Weber Maschinenbau tätig, wo ich HMI-Anwendungen für Schneid- und Verpackungsmaschinen entwickelt habe.",
        location: "Hamburg",
        locationLabel: "Standort",
        emailLabel: "E-Mail",
        available: "Offen für neue Projekte",
        availableLabel: "Status",
    },

    techStack: {
        heading: "Tech Stack",
        categories: [
            {
                label: "Frontend",
                skills: [
                    "React",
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
                    "Django",
                    "PostgreSQL",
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
                    "ArgoCD",
                    "OpenTelemetry",
                    "Prometheus",
                    "Grafana",
                ],
            },
            {
                label: "CMS",
                skills: ["WordPress", "MODX", "Contentful"],
            },
            {
                label: "Sprachen",
                skills: ["JavaScript", "Python", "Go", "SQL", "PHP"],
            },
        ],
    },

    projects: {
        heading: "Projekte",
        items: [
            {
                number: "01",
                title: "Website / Webshop Relaunch",
                company: "ion2s",
                period: "02/2024 – heute",
                description:
                    "Neuentwicklung des Webshops eines großen Internetdienstleisters. Ablösung des veralteten CMS durch Contentful (Headless CMS) und Einführung eines verbesserten Checkout-Prozesses. Verantwortlich für Frontend-Architektur, CI/CD-Pipeline und Cloud-Infrastruktur auf AWS.",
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
                ],
            },
            {
                number: "02",
                title: "HMI für Schneid- und Verpackungsmaschinen",
                company: "Weber Maschinenbau",
                period: "04/2020 – 01/2024",
                description:
                    "Entwicklung einer Embedded-HMI-Applikation als Web-Frontend für Schneid- und Verpackungsmaschinen in der Lebensmittelbranche. Darstellung von Maschinendaten in Echtzeit-Dashboards und direkte Maschinensteuerung über eine React-Anwendung in Electron.",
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
                number: "03",
                title: "Web-Applikation zur Datenvisualisierung",
                company: "Intelligent Data Analytics GmbH & Co. KG",
                period: "05/2018 – 03/2020",
                description:
                    "Entwicklung einer Web-Applikation zur grafischen Darstellung von Daten aus verschiedenen Quellen mit konfigurierbaren Dashboards. Parallel dazu Aufbau eines internen React-Frameworks zur Vereinfachung von HTTP-Requests und REST-API-Anbindungen.",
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
                ],
            },
        ],
    },

    timeline: {
        heading: "Werdegang",
        presentLabel: "heute",
        entries: [
            {
                period: "02/2024 – heute",
                role: "Frontend-Entwickler und DevOps/Cloud Engineer",
                company: "ion2s",
                description:
                    "Relaunch des Webshops eines großen Internetdienstleisters mit React, Remix, TypeScript, Contentful und Chakra UI. Verantwortlich für Frontend-Architektur, Komponentenentwicklung und CI/CD-Pipeline.",
            },
            {
                period: "04/2020 – 01/2024",
                role: "Software-Entwickler",
                company: "Weber Maschinenbau",
                description:
                    "Entwicklung einer HMI-Embedded-Applikation für Schneid- und Verpackungsmaschinen in der Lebensmittelbranche mit React, Redux, Electron und Django/PostgreSQL.",
            },
            {
                period: "05/2018 – 03/2020",
                role: "Junior Frontend Developer",
                company: "Intelligent Data Analytics GmbH & Co. KG",
                description:
                    "Entwicklung eines internen React-Frameworks sowie einer Web-Applikation zur grafischen Darstellung von Daten aus verschiedenen Quellen.",
            },
            {
                period: "12/2015 – 04/2018",
                role: "Webentwickler",
                company: "Internetagentur Signalfeuer",
                description:
                    "Entwicklung und Support von Kundenprojekten, Implementierung von Dashboards und Grafana-Support für diverse Projekte.",
            },
        ],
    },

    contact: {
        heading: "Kontakt",
        description:
            "Offen für neue Projekte, spannende Ideen oder einfach einen kurzen Austausch — schreib mir gerne.",
        cta: "Schreib mir",
        emailLabel: "oder direkt per E-Mail",
    },

    footer: {
        tagline: "Gebaut mit Next.js, TypeScript & Tailwind CSS.",
        copyright: "Endashaw Biniam Tessema",
        links: {
            impressum: "Impressum",
            datenschutz: "Datenschutz",
        },
        social: {
            github: "GitHub Profil",
            linkedin: "LinkedIn Profil",
            email: "E-Mail schreiben",
        },
    },

    impressum: {
        heading: "Impressum",
        responsible: "Angaben gemäß § 5 TMG",
        address: {
            name: "Endashaw Biniam Tessema",
            street: "Vierländer Damm 82b",
            city: "20539 Hamburg",
        },
        contact: {
            heading: "Kontakt",
            phone: "+49 1525 6457424",
            email: "biniam93@gmail.com",
        },
        disclaimer: "Haftungsausschluss",
        disclaimerText:
            "Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann ich jedoch keine Gewähr übernehmen. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.",
    },

    datenschutz: {
        heading: "Datenschutzerklärung",
        intro: "Der Schutz Ihrer persönlichen Daten ist mir ein besonderes Anliegen. Diese Datenschutzerklärung informiert Sie über die Art, den Umfang und den Zweck der Verarbeitung personenbezogener Daten auf dieser Website.",
        sections: [
            {
                heading: "1. Verantwortlicher",
                content:
                    "Verantwortlicher im Sinne der DSGVO ist: Endashaw Biniam Tessema, Vierländer Damm 82b, 20539 Hamburg, E-Mail: biniam93@gmail.com",
            },
            {
                heading: "2. Hosting",
                content:
                    "Diese Website wird bei Vercel Inc., 340 Pine Street Suite 701, San Francisco, California 94104, USA, gehostet. Vercel verarbeitet automatisch Server-Log-Daten (IP-Adresse, Datum/Uhrzeit, aufgerufene Seite), die für den Betrieb der Website technisch notwendig sind. Die Datenverarbeitung erfolgt auf Basis von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Weitere Informationen: https://vercel.com/legal/privacy-policy",
            },
            {
                heading: "3. Cookies",
                content:
                    "Diese Website verwendet keine Tracking-Cookies oder Analyse-Dienste. Es werden ausschließlich technisch notwendige Session-Daten durch den Hosting-Anbieter verarbeitet.",
            },
            {
                heading: "4. Kontaktaufnahme",
                content:
                    "Wenn Sie mir per E-Mail schreiben, werden Ihre übermittelten Daten (Name, E-Mail-Adresse, Inhalt) ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.",
            },
            {
                heading: "5. Ihre Rechte",
                content:
                    "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO) sowie Datenübertragbarkeit (Art. 20 DSGVO). Beschwerden können Sie an die zuständige Datenschutzaufsichtsbehörde richten.",
            },
        ],
    },

    accessibility: {
        skipToMain: "Zum Hauptinhalt springen",
        openMenu: "Navigationsmenü öffnen",
        closeMenu: "Navigationsmenü schließen",
        switchLanguage: "Sprache wechseln",
        currentLanguage: "Aktuelle Sprache: Deutsch",
        github: "GitHub Profil von Endashaw Biniam Tessema (öffnet in neuem Tab)",
        linkedin:
            "LinkedIn Profil von Endashaw Biniam Tessema (öffnet in neuem Tab)",
        email: "E-Mail an Endashaw Biniam Tessema schreiben",
    },
};

export default de;
