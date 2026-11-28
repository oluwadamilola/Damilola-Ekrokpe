# Damilola Olukoju: The Power Platform Playground

Personal portfolio for **Damilola Olukoju**, Power Platform Developer · AI & Automation · Software Developer.

The whole site is laid out as a **flow run**. Each section is a step in a Power Automate-style flow, connected by animated wires:

| Step | Section  | Flow metaphor |
| ---- | -------- | ------------- |
| —    | Hero     | A live example flow runs and branches on loop |
| 01   | About    | **Trigger**: who I am. Statement lights up word by word as you scroll |
| 02   | Projects | **Actions**: filterable bento grid with tilt cards and a case-study drawer |
| 03   | Skills   | **Connectors**: interactive ecosystem orbit with honest skill statuses |
| 04   | Journey  | **Run history**: Succeeded / Running / Queued timeline |
| 05   | Contact  | **Response**: send the output to you |

## Stack

React 18 · TypeScript · Vite 5 · Motion (Framer Motion) · Lucide icons · plain CSS with design tokens · self-hosted variable fonts (Bricolage Grotesque, Manrope, JetBrains Mono).

No GSAP or 3D libraries. Motion covers everything the site needs, which keeps the bundle small (~113 KB JS gzipped in total).

## Run it

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repo. Vercel detects Vite (`vercel.json` is included).
3. Build command `npm run build`, output directory `dist`.
4. Add your custom domain. The canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml` all assume **https://damilolaolukoju.com**, the domain listed on your GitHub profile. Change them in `index.html` and `public/` if you use a different one.

## Editing content: everything lives in `src/data/`

| File | What it controls |
| ---- | ---------------- |
| `site.ts` | Name, roles, headline, intro, photo, social links, email, CV |
| `projects.ts` | Every project card and case study |
| `skills.ts` | Ecosystem tools, their status and linked projects |
| `journey.ts` | Run-history timeline and "currently in the lab" items |

**Add a project:** copy an object in `projects.ts`, give it a unique `slug`, and set `status` honestly (`completed`, `in-progress`, `learning` or `planned`). Optional fields you leave out are simply not shown. To use a real screenshot, put it in `public/projects/` and set `image: '/projects/your-file.png'`. Without one, the card shows generated abstract art and never a fake screenshot.

**Link a skill to a project:** add the project's `slug` to that skill's `projects` array in `skills.ts`.

**Deep links:** every case study has a shareable URL, e.g. `/#project-lc-project-hub`.

## Content I need from you

Search the code for `TODO` to find each spot.

- [ ] **Email** (`site.ts → links.email`). The email card and the "Copy email" button stay hidden until it's set.
- [ ] **Photo** (`site.ts → photo`). Add e.g. `public/damilola.jpg` (square, at least 800 px). A monogram shows until then.
- [ ] **CV** (optional, `site.ts → links.cv`).
- [ ] **MSc Data Science**: year and university (`journey.ts`).
- [ ] **IT Support role**: dates, and job title / organisation if you're happy to make them public (`journey.ts`).
- [ ] **Power Apps Conference App**: the real problem, solution, data source, features and screenshots (`projects.ts`).
- [ ] **IT Service Desk Automation**: confirm the planned stack (`projects.ts`).
- [ ] **LC Project Hub**: confirm the "My role" wording and add 2–3 lessons learned in your own words.
- [ ] **Skill statuses** (`skills.ts`): these were set conservatively from GitHub evidence. Upgrade any tool you use day to day in your IT role, such as SharePoint or Microsoft 365 admin.
- [ ] **Certifications**: none are listed. PL-900 appears as *studying*. Add a journey entry once you pass an exam.
- [ ] **Screenshots** for LC Project Hub (it uses fictional demo data, so it's safe to show).

## Accessibility & motion

- Skip link, semantic landmarks, one `h1`, labelled sections, visible focus rings.
- The case-study drawer and mobile menu trap focus, close on Esc and restore focus to the control that opened them.
- `prefers-reduced-motion` turns off the intro loader, cursor glow, parallax, tilt, magnetic buttons, cycling headline and scroll-linked effects. Content stays fully visible.
- Decorative visuals are `aria-hidden`. The hero flow diagram has a text description.
- The particle canvas pauses when it's off-screen or the tab is hidden.

## Project structure

```
src/
  data/        content (edit these)
  sections/    Hero, About, Projects, Skills, Journey, Contact, Footer
  components/  Nav, Loader, StepHeader, ProjectDrawer, ProjectCover, TiltCard,
               Magnetic, Reveal, Counter, ParticleField, CursorGlow, Marquee, PhotoFrame
  hooks/       useMedia, useActiveSection
  styles/      tokens.css (design system), base.css
```
