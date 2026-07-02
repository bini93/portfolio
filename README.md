# Portfolio — Endashaw Biniam Tessema

Personal portfolio website built with Next.js (App Router), React 19, TypeScript, and Tailwind CSS. Available in German and English.

**Live:** [biniam.dev](https://biniam.dev) <!-- update once deployed -->

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **State:** Zustand (SSR-safe via React Context)
- **i18n:** Lightweight dictionary-based routing (`/de`, `/en`)
- **Testing:** Jest + React Testing Library
- **CI/CD:** GitHub Actions → Vercel

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — automatically redirects to `/de`.

## Available Scripts

| Command            | Description                 |
| ------------------ | --------------------------- |
| `npm run dev`      | Start dev server            |
| `npm run build`    | Production build            |
| `npm run lint`     | Run ESLint                  |
| `npm test`         | Run Jest unit tests         |
| `npx tsc --noEmit` | Type-check without building |

## Project Structure

```
src/
├── app/[locale]/          # App Router pages (DE/EN)
│   ├── impressum/         # Legal imprint
│   └── datenschutz/       # Privacy policy (GDPR)
├── components/
│   ├── layout/            # Header, Footer, NavDrawer, LanguageSwitcher
│   ├── sections/          # Hero, About, TechStack, Timeline, Projects
│   └── ui/                # SkipLink, SectionWrapper, CursorGlow
├── lib/
│   ├── i18n/              # Dictionaries (de.ts, en.ts) + getDictionary
│   └── store/             # Zustand store + StoreProvider
└── types/                 # Dictionary TypeScript interfaces
```

## License

See [LICENSE](./LICENSE).
