export interface NavDict {
    hero: string;
    about: string;
    techStack: string;
    werdegang: string;
    projects: string;
    contact: string;
}

export interface HeroDict {
    greeting: string;
    name: string;
    title: string;
    tagline: string;
    cta: string;
    imageAlt: string;
}

export interface AboutDict {
    heading: string;
    paragraph1: string;
    paragraph2: string;
    location: string;
    locationLabel: string;
    emailLabel: string;
    imageAlt: string;
    available: string;
    availableLabel: string;
}

export interface TechCategory {
    label: string;
    skills: string[];
}

export interface TechStackDict {
    heading: string;
    skillsLabel: string;
    categories: TechCategory[];
}

export interface TimelineEntry {
    period: string;
    role: string;
    company: string;
    description: string;
}

export interface TimelineDict {
    heading: string;
    presentLabel: string;
    entries: TimelineEntry[];
}

export interface ProjectItem {
    number: string;
    title: string;
    company: string;
    period: string;
    description: string;
    tags: string[];
}

export interface ProjectsDict {
    heading: string;
    technologiesLabel: string;
    previous: string;
    slideLabel: string;
    next: string;
    items: ProjectItem[];
}

export interface FooterDict {
    tagline: string;
    copyright: string;
    legalNav: string;
    links: {
        impressum: string;
        datenschutz: string;
    };
    social: {
        github: string;
        linkedin: string;
        email: string;
    };
}

export interface ImpressumDict {
    heading: string;
    responsible: string;
    address: {
        name: string;
        street: string;
        city: string;
    };
    contact: {
        heading: string;
        phone: string;
        email: string;
    };
    disclaimer: string;
    disclaimerText: string;
}

export interface DatenschutzDict {
    heading: string;
    intro: string;
    sections: Array<{
        heading: string;
        content: string;
    }>;
}

export interface AccessibilityDict {
    skipToMain: string;
    openMenu: string;
    closeMenu: string;
    quickNav: string;
    mainNav: string;
    mobileNav: string;
    switchLanguage: string;
    currentLanguage: string;
    github: string;
    linkedin: string;
    email: string;
}

export interface ContactDict {
    heading: string;
    description: string;
    cta: string;
    emailLabel: string;
}

export interface Dictionary {
    nav: NavDict;
    hero: HeroDict;
    about: AboutDict;
    techStack: TechStackDict;
    timeline: TimelineDict;
    projects: ProjectsDict;
    contact: ContactDict;
    footer: FooterDict;
    impressum: ImpressumDict;
    datenschutz: DatenschutzDict;
    accessibility: AccessibilityDict;
}
