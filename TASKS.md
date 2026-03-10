# Project Task Board

This file is the running delivery board for the Claw Comparison project.

I will update it whenever I complete, start, or re-scope work related to these tasks so you can track what is done, what is active, and what is still pending.

| Title | Status | Description |
| --- | --- | --- |
| Astro Bootstrap | `Completed` | Initialized Astro project structure, configured Node 24, added Astro scripts, TypeScript config, and buildable app scaffold. |
| Default Light Theme | `Completed` | Set the project shell and legacy page to use light mode as the default theme. |
| Footer GitHub Link | `Completed` | Added author footer metadata with the GitHub link `https://github.com/manaseslovera`. |
| Phase 2 Data Extraction | `Completed` | Moved the comparison content out of the monolithic HTML into structured Astro data and reusable components. |
| Remove Internal Migration Copy | `Completed` | Removed internal-only “Fase 1 / migracion Astro en progreso” content from the public UI. |
| Locale Routing | `Completed` | Added real locale-based rendering for `/es/` and `/en/` pages instead of relying on partial DOM translation. |
| Language Dropdown Base | `Completed` | Replaced the old language buttons with a dropdown-style control that targets locale navigation. |
| Single Theme Toggle Base | `Completed` | Replaced the two theme buttons with a single toggle button that changes icon by theme. |
| Footer Readability Layout | `Completed` | Reworked the footer into a vertical stacked layout and simplified the author line to use a GitHub icon link instead of a raw URL line. |
| Build Verification | `Completed` | Verified the Astro app builds successfully with `ASTRO_TELEMETRY_DISABLED=1 npm run build`. |
| Phase 3 i18n Hardening | `Completed` | Polished the route-based bilingual experience, fixed locale rendering issues, and tightened locale persistence behavior. |
| Framework Filter | `To Do` | Add a `*claw` filter section where all frameworks are selected by default and only selected frameworks remain visible in legend, table, and summary cards. |
| Locale Persistence UX | `Completed` | Improved locale persistence and root-page behavior so returning users land in their preferred language more predictably. |
| Accessibility Pass | `To Do` | Improve ARIA, keyboard behavior, status semantics, and overall accessibility for controls and comparison content. |
| CSS Cleanup | `To Do` | Continue reducing styling duplication, remove leftover rough edges from migration, and organize component styling more cleanly. |
| Legacy HTML Retirement | `To Do` | Decide whether to archive, delete, or keep `index.html` as legacy reference once the Astro version is fully trusted. |
| QA Across Views | `To Do` | Verify desktop/mobile layouts, both locales, both themes, and the final production output via preview. |
