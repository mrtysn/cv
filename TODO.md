# TODO.md

Task tracking for CV repository. Rules: mark tasks completed immediately when finished.

**Legend**: [ ] = pending, [x] = completed

## Next
- [x] Confirm the narrowed CSP on a real mobile in-app browser (checked on Android and iPhone 2026-08-10, both fine; the in-app browser was the case that motivated the original broad policy)
- [ ] Convert Experience class component to functional component (maintain same functionality)
- [ ] Convert Education class component to functional component (modernize to functional style)
- [ ] Add responsive breakpoints for tablet view (improve 451px-768px breakpoint)
- [ ] Add PropTypes validation to components (SectionItem, SkillRow, SectionTitle)
- [ ] Fix CSS class naming inconsistencies (standardize camelCase vs kebab-case)
- [ ] Remove the vestigial #loading CSS and app-loaded class (public/index.html styles an element that does not exist)
- [ ] Decide whether the education line "Ranked 1st in the case study competition All-Rounder by designing a puzzle game – 2016" names the company that held the round, gains a tag, or stays as is (src/data/education.json; open since 2026-11-30, no option chosen yet)
- [ ] Make `pnpm generate-pdf-local` headless by default: scripts/pdf-generator.js:31 opens a visible Chrome unless `CI=true`, so run it as `CI=true pnpm generate-pdf-local` until then
- [ ] Run the PDF through an open-source ATS simulator (github.com/sunnypatell/ats-screener) to check the three extraction engines aren't missing something

## Backlog
- [ ] Get the CV back under 4 pages (it crossed over when the Cypher entry grew; the four trims below are the levers)
- [ ] Reduce VenueX bullet points (currently 10 points, reduce to 3-4 max)
- [ ] Remove high school education section (not relevant for senior positions)
- [ ] Remove relevant courses from education entries (course listings don't add value)
- [ ] Remove 2nd and 3rd extracurricular items (streamline achievements section)
- [ ] Remove GTA reference (not professional for senior roles)
- [ ] Shrink skills section based on job target (focus on full-stack vs ML roles)
- [ ] Add SEO indexing to Google Search Console (improve discoverability)
- [ ] Deploy mertyas.in domain for CV project (custom domain setup)

## IRL Tasks
- [ ] Share CV template on LinkedIn (marketing/promotion post)
- [ ] Share CV template on Twitter (marketing/promotion post)
- [ ] Promote CV project on Reddit & Hacker News (coordinate with social media)
- [ ] Prepare backend focused CV version (emphasize backend skills)
- [ ] Prepare machine learning focused CV version (emphasize ML/AI experience)
