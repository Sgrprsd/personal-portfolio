# Portfolio

Personal portfolio site. React 18, TypeScript, Vite, Tailwind CSS. Deployed on Vercel.

## Stack

- **React 18** + **TypeScript** — component architecture, strict types everywhere
- **Vite** — dev server, build tooling, path aliases via `@/`
- **Tailwind CSS** — utility-first styling with custom CSS variable design tokens
- **React Router v6** — client-side routing with lazy-loaded detail pages
- **shadcn/ui** + **Lucide React** — UI primitives and icons
- **Vercel** — production hosting with instant deploys

## Getting Started

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # tsc + vite build
npm run preview   # preview production build locally
```

Requires Node.js 18+ and npm 9+.

## Project Structure

```
src/
├── components/    # Section components: Hero, Navbar, Projects, Experience,
│                  # Skills, Approach, Contact + ui/ primitives
├── context/       # ThemeContext — theme state, toggle, OS preference listener
├── data/          # index.ts — all static content (projects, experience,
│                  # education, skills, approach)
├── pages/         # Home.tsx, ProjectDetail.tsx (lazy-loaded)
├── index.css      # CSS variable tokens, Tailwind layers, semantic utilities
├── App.tsx        # Router + ThemeProvider + Suspense boundaries
└── main.tsx       # Entry point
```

## Technical Decisions

### Zero-flicker dark mode

Theme persistence uses a three-layer strategy:

1. **Blocking inline script** in `index.html` reads `localStorage` before first paint and applies the `dark` or `light` class to `<html>`. Falls back to `prefers-color-scheme`, then defaults to dark.
2. **React context** (`ThemeContext.tsx`) syncs the class and `localStorage` on toggle.
3. **CSS transitions are deferred** — the `.theme-ready` class is added via `requestAnimationFrame` after initial paint. This scopes the 250ms `color` / `background-color` / `border-color` transitions so they never fire on page load.

```js
// index.html — runs synchronously, before React mounts
(function () {
  var theme = localStorage.getItem("theme");
  if (!theme) {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  document.documentElement.classList.add(theme);
})();
```

### CSS variable token system

All colors are defined as CSS custom properties (`--bg`, `--bg-elevated`, `--border`, `--fg`, `--fg-muted`, `--fg-faint`) with dark and light variants in `index.css`. Tailwind references them through semantic utility classes like `.bg-page`, `.bg-card`, `.text-primary`, `.text-muted` — so components never hard-code color values.

### Data layer

All portfolio content lives in a single file: `src/data/index.ts`. Projects, experience, education, skills, and engineering approach are typed interfaces exported as arrays. Components consume them directly — no CMS, no API, no build-time data fetching. Change the content in one place and it propagates everywhere.

### Route-level code splitting

`ProjectDetail` is lazy-loaded with `React.lazy()` + `Suspense`. The home page loads immediately; detail pages are fetched on navigation. Keeps the initial bundle small.

## Customization

All personal content is in [`src/data/index.ts`](src/data/index.ts):

- `projects` — featured work with stack, architecture notes, performance metrics, screenshots, and links
- `experience` — work history with role, company, highlights, and tech stack
- `education` — degrees and programs
- `skills` — categorized skill groups
- `approach` — engineering philosophy sections

Update these arrays and the site reflects your content. Resume PDF goes in `public/`.

## Deployment

Push to `main`. Vercel builds and deploys automatically.

```bash
# Or deploy manually
npx vercel
```

## Author

**Sagar Prasad** — [GitHub](https://github.com/Sgrprsd) · [LinkedIn](https://www.linkedin.com/in/sagar-prasad-2204/) · [Email](mailto:sagar.prasad2299@gmail.com)
