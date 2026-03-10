# Claw Comparison

A bilingual Astro site for comparing the fictional `*claw` ecosystem of personal AI agent frameworks.

## Stack

- Astro
- TypeScript
- Node.js 24

## Features

- Static Astro site
- Spanish and English pages
- Route-based locale rendering:
  - `/es/`
  - `/en/`
- Light theme by default
- Single theme toggle
- Language dropdown
- Data-driven comparison table and summary cards

## Getting Started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
  data/
  layouts/
  pages/
  styles/
TASKS.md
index.html
```

## Notes

- The main comparison content is rendered from structured data in `src/data/comparison.ts`.
- The root route redirects to the preferred locale when possible.
- `index.html` is still present as the legacy source/reference file from the original static version.
- Progress tracking lives in `TASKS.md`.

## Current Priorities

- Add framework filtering
- Improve accessibility
- Clean up remaining styling rough edges
- Decide when to retire the legacy `index.html`
