# Guidance for AI code completions (project-specific)

This file helps GitHub Copilot / other AI agents to make targeted, useful changes to the project.

## Big picture (what this repo is)

- A small Next.js (v16) TypeScript portfolio site using the app router (`app/` directory).
- Tailwind CSS is enabled via PostCSS (`postcss.config.mjs`) and global styles in `app/globals.css`.
- The project uses the new app directory patterns: `app/layout.tsx`, `app/page.tsx`, nested routes under `app/`.
- No external APIs, serverless functions, or third-party services are present in the repo; the site is static pages + components.

## Key files to reference

- `app/layout.tsx` — global layout: includes `Navbar` and sets `<html lang="fr">`.
- `app/page.tsx` — home page content (French text, hero call to action).
- `app/components/Navbar.tsx` — shared header and routing links.
- `app/globals.css` — global styles + color variables + dark-mode preference.
- `package.json` — scripts: `npm run dev`, `build`, `start`, and `lint`.
- `eslint.config.mjs` — project ESLint setup (Next.js core rules + TypeScript).

## Project conventions / patterns

- App Router: All pages live in `app/`. Each route is a folder with a `page.tsx` file that exports a default React component.
- Layouts: Use `app/layout.tsx` for the root layout. Nested route layouts (e.g., `app/projects/layout.tsx`) are allowed and follow Next's app router semantics.
- Components: Shared UI components go in `app/components/` (e.g., `Navbar.tsx`). Prefer small, composable components.
- React usage: Files are TypeScript with `export default function` components (server components by default). If client-only behavior is required (hooks, local state), add `"use client"` at the top.
- Routing: Use `next/link`'s `Link` for internal navigation. Example: <code>&lt;Link href="/projects" className="..."&gt;Projects&lt;/Link&gt;</code>.
- Styling: Tailwind utility classes in `className` are the main styling approach. Global colors & variables live in `app/globals.css`.
- Language: UI copy is in French — keep text localized/in French unless implementing cross-language features.
- Fonts: README mentions `next/font` + Geist, but the code currently uses CSS variables for fonts in `app/globals.css`; verify any font imports if you add them.

## Common tasks + how to do them

- Run app locally (dev server):
  - `npm run dev`
- Build for production:
  - `npm run build`
  - `npm run start` to run the built site
- Lint the repo:
  - `npm run lint` (uses `eslint` with Next + TypeScript config in `eslint.config.mjs`)
- Add a new route (page): create `app/<route>/page.tsx` and export a default React component.

  - Minimal example:

    ```tsx
    export default function AboutPage() {
      return (
        <main>
          <h1>À propos</h1>
        </main>
      );
    }
    ```

- Add a nested layout: create `app/<route>/layout.tsx` that wraps the nested pages.
- Add a component: create `app/components/MyComponent.tsx` with a PascalCase filename and default export.

## Code style and linting

- TypeScript is in `strict` mode; prefer explicit props typing and avoid using `any`.
- Follow Next.js/ESLint rules; use `npm run lint` to validate changes before PRs.
- Prefer Tailwind utility classes over global CSS when creating new component styles; keep global variables and base resets in `app/globals.css`.

## Accessibility and structure

- Maintain semantic HTML: `header` / `nav` / `main` / `footer` layout as in `app/layout.tsx`.
- Keep `html lang="fr"` set in `app/layout.tsx` — update only when adding multi-language support.

## Practical tips for AI-assisted changes

- If editing a page, be concise — modify or add only the necessary lines (e.g., new content or sections in `page.tsx`).
- For UI/structure changes, keep them local to components and pages; keep the `app/layout.tsx` wrapper unchanged unless the change is global.
- When adding dependencies or config changes (e.g., new PostCSS plugin), justify them and update `package.json` and relevant configs.
- No tests currently present — avoid adding test frameworks unless the PR includes CI and runnable examples.
- Do not change the Next.js major version without coordinating (this is a small portfolio site; updates may need careful review).

## Notes / TODOs (what we discovered)

- `app/contact/page.tsx` and `app/projects/page.tsx` are empty scaffolds — adding content is expected and safe.
- The README mentions fonts via `next/font`, but the repository doesn't currently import a font — consider using `next/font` or a CSS variable import if adding fonts.

## Questions for reviewer (ask if unsure)

- Should new content/copy remain in French or should we add i18n support? If yes, prefer adding a basic switch and a `lang` prop first.
- When adding substantial interactivity (client state), is `"use client"` the preferred pattern for small pages or should we add a dedicated client-side folder? (use `app/` with `use client` guard for now)

---

Reference files: `app/layout.tsx`, `app/page.tsx`, `app/components/Navbar.tsx`, `app/globals.css`, `package.json`, `eslint.config.mjs`.

If you want, I can also implement a checklist for PRs (lint, types, smoke run), or create a CONTRIBUTING.md next.
