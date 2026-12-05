# Portfolio v2 — hybrid "operations, accounting & web systems" profile

## Why
Grace applies to several kinds of roles (accounting/bookkeeping, e-commerce operations,
virtual assistant, admin, junior web dev). v1 led with "Web Developer" and with games, so a
recruiter for any non-dev role could not tell within seconds what she offers. v2 must work as
one link sent with *any* of those applications.

## Goals
- Headline states the hybrid: accountancy background + operations/data + web systems.
- A recruiter finds their own track fast: four "how I can help" tracks, each with its proof.
- Real work history and credentials (CS Professional 91.23, QuickBooks Online cert) are on the page,
  not only in the PDF resume.
- Projects ordered by business value (accounting system, automations, full-stack apps) before games,
  with filters by track.

## Non-goals / anti-goals
- No invented achievements, numbers or testimonials: only what the Nov 27 resume and the repos say.
- No new stack or deploy change: same CRA + MUI site, same brown/cream palette and Formspree form.
- Not a government-application tool (government hiring uses the PDS; portfolio barely matters there).

## Approaches considered
1. **One hybrid site with track sections + project filters (chosen).** One link for every application.
2. Separate routed pages per role (/va, /dev, /accounting). More tailored, but 4× the upkeep and
   recruiters still land on one page.
3. Text-only rewrite of v1. Cheapest, but the games-first layout and skill carousel stay.

## Design
- All copy lives in `src/data/profile.js` so it can be retuned without touching layout.
- Sections: Home (hero + quick facts) → About (summary + 4 tracks) → Experience (timeline +
  education/credentials) → Skills (grouped chips) → Projects (filterable) → Contact → Footer.
- Projects without a public site/repo show "Demo available on request"; projects without a screenshot
  get a palette-coloured title panel.
- v1 is preserved on branch `portfolio-v1-original`; v2 lives on `portfolio-v2-redesign`.

## Left to Grace
- The header "Resume" link still points to the old tinyurl; swap in the current PDF.
- Screenshots for the accounting system and lesson-plan app, if she wants images instead of panels.
