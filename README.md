<div align="center">
  <a href="https://aygurs.github.io/GradToDev/">
    <img src="docs/readme-banner.svg" alt="GradToDev - build your dev foundations" width="880" />
  </a>

  <h3>A little learning goes a long way.</h3>

A free, interactive study library for graduate and junior developers.

  <a href="https://aygurs.github.io/GradToDev/">
    <img src="docs/live-demo.svg" alt="Explore the live demo" width="190" />
  </a>

  <br /><br />

![React](https://img.shields.io/badge/React-176648?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-176648?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-176648?style=flat-square&logo=vite&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-176648?style=flat-square&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-176648?style=flat-square&logo=css&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-176648?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-176648?style=flat-square&logoColor=white)

**19 topics · 543 flashcards · 475 practice questions**

</div>

## About

As someone who moved into software engineering from a completely different field, I know how overwhelming it can feel trying to work out what you actually need to learn as a junior developer.

There are so many resources out there, but sometimes it's nice to have somewhere you can just sit down, revisit the fundamentals and see how much you actually understand.

That's what I wanted GradToDev to be. I built it using React and TypeScript as a free, approachable study tool for graduates, juniors and anyone looking to refresh their development knowledge. It's also something I can come back to myself whenever I need a little refresher!

## What's in the study library?

The library is split into four areas, covering 19 different topics.

| Core JavaScript & TypeScript | Async & APIs |
| :--- | :--- |
| JavaScript Core Syntax | Async JavaScript & Fetch |
| JavaScript Array Methods | APIs & HTTP Basics |
| JavaScript String Methods | API Auth, Errors & Security Basics |
| Objects, Destructuring & Data Shaping | |
| TypeScript Basics & Narrowing | |
| TypeScript Generics & Utility Types | |

| Frontend & UI | Professional skills |
| :--- | :--- |
| HTML Semantics & Good Practices | Debugging, Testing & Code Quality |
| CSS Layout, Styling & Animations | Professional Dev Workflow |
| Frontend Components, DOM & Events | Node.js, Tooling & Runtime Fundamentals |
| React & UI Engineering Patterns | DSA & Problem Solving |
| | Web System Design Basics |
| | Security, Performance & Reliability |

There are two ways to study:

- **Flashcards:** Work through definitions, explanations and code examples at your own pace.
- **Questions:** Take a 25-question quiz for each topic, with a mixture of multiple-choice, typed-answer, true/false and scenario-based questions. You'll get feedback as you go and can review your answers at the end.

- **My progress:** See how much of each topic you've covered, how many flashcard rounds and quizzes you've finished, and your best quiz score. Progress is saved in your browser as a guest or synced across devices when signed in. Accounts are optional.
- **Shareable profiles:** Create an optional public study profile, feature up to four earned badges, and choose whether to share your learning totals. Profiles are private by default.
- **Achievements:** Earn nine study badges for milestones like completing your first topic, scoring 100% on a quiz and mastering the library. See what you have unlocked and what to work towards next.
- **Revision guidance:** Work through five spaced review stages using flashcards and quizzes. Get a suggested review date and see which topics need more practice, rather than just racing through the library.

I wanted the questions to go beyond memorising syntax or definitions. A lot of them involve reading code, figuring out what went wrong or deciding how you would approach a problem in a real project.

Optional accounts and private profiles are now supported when Supabase is configured. Profile and account data is cached with TanStack Query, so returning to those pages does not need to fetch fresh data every time. Signed-in progress is saved to Supabase, including study activity and completed sessions. Guest coverage can be imported explicitly. See the [Supabase setup guide](docs/supabase-setup.md) and [feature roadmap](docs/progress-roadmap.md).

## A few things I focused on

### Design and accessibility

I wanted GradToDev to feel more like a little study library than a typical tech website. Each topic has its own colourful book cover, with a simple illustration or icon to help identify it.

- Kept the colours, typography, spacing and controls consistent using shared CSS tokens and reusable components.
- Added clear keyboard focus indicators, semantic HTML, accessible form labels and a skip-to-content link.
- Respected reduced-motion preferences when using Lenis for smooth scrolling.
- Made long code examples scroll independently, so they don't break the layout on smaller screens.
- Reserved space for the scrollbar to prevent the content jumping sideways between study modes.

### Performance

Because the library contains quite a lot of content, I didn't want users downloading every flashcard and question just to browse the homepage.

- Split the learning materials into individual topic files and lazy-load the content when it's needed.
- Kept the topic catalogue lightweight so searching and navigation stay simple.
- Used locally hosted Inter typography and lightweight SVG illustrations.
- Kept animations subtle and avoided unnecessary animation libraries.

Following the optimisation, the initial homepage transfer size dropped from around 193 KiB to 120 KiB in local Lighthouse tests.

### Code organisation

I tried to keep the project straightforward, without adding extra architectural complexity that it doesn't need.

- Enabled strict TypeScript and unused-code checks.
- Reused components for topic cards, book covers, navigation, progress indicators and study layouts.
- Kept the learning content separate from the components that render it, so new topics are easy to add.
- Used Flexbox for most one-dimensional layouts and CSS Grid for the card layouts.
- Added ESLint, Prettier, Vitest and Playwright to keep the code consistent and help catch regressions.

## Lighthouse results

<div align="center">
  <img src="docs/lighthouse-scores.svg" alt="Lighthouse audit: 100 Performance, 100 Accessibility, 100 Best Practices and 100 SEO" width="880" />
</div>

I'm really happy that GradToDev achieved **100 in all four Lighthouse categories** on both desktop and mobile in the earlier UI refresh production build. These results predate the account and progress features.

| Metric | Desktop | Mobile |
| :--- | ---: | ---: |
| Performance | 100 | 100 |
| First Contentful Paint (FCP) | 0.2 s | 0.8 s |
| Largest Contentful Paint (LCP) | 0.4 s | 0.8 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| Speed Index | 0.2 s | 0.8 s |

*Lighthouse results from local production-build audits on 22 December 2026. Scores can vary across devices and conditions, and automated accessibility checks do not replace a manual audit.*

## Technology

| Technology | Used for |
| :--- | :--- |
| TanStack Query | Server-data caching, background refresh and prefetching |
| React + TypeScript | Components, state and interaction |
| Vite | Development, production builds and code splitting |
| CSS | Shared design tokens, Flexbox and Grid |
| Lenis | Smooth wheel scrolling |
| Inter (Fontsource) | Locally hosted typography |
| Lucide React | Interface and topic icons |
| ESLint + Prettier | Code quality and formatting |
| Vitest + Playwright | Unit tests and browser regression tests |

## Getting started

You'll need Node.js 22.12+ (or Node.js 24 LTS) and npm.

```bash
npm ci
npm run dev
```

Vite will open the site at [http://localhost:5173/GradToDev/](http://localhost:5173/GradToDev/).

Build and preview the production site:

```bash
npm run build
npm run preview
```

## Code quality and testing

```bash
npm run lint
npm test
```

The unit tests check answer grading, content integrity, topic counts and selected JavaScript examples.

To run the browser tests, build the site and install the Chromium browser once:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser tests cover searching and navigation, keyboard access, flashcard interactions, quiz scoring and reviewing results, including a 320px-wide mobile layout.

Use `npm run format` to format application code and CSS, or `npm run format:check` to check formatting.

## Adding learning content

The individual topic files live in [`src/data/topics/`](src/data/topics/). Each contains the flashcards and practice questions for a topic.

To add a topic, create its content file, register its title and counts in the catalogue, add it to a category and choose a book design in `src/data/library.ts`. Run the unit tests to make sure the content and counts are consistent.

For typed answers, the grader accepts the expected answer and any explicitly listed alternatives. Code punctuation and case are preserved, while natural-language concepts can opt into case-insensitive matching.

A few useful references for maintaining the learning material: [MDN](https://developer.mozilla.org/en-US/), [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), [React Learn](https://react.dev/learn), [Node.js documentation](https://nodejs.org/en/learn) and [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/).

## Deployment

The project is configured to deploy to GitHub Pages. Whenever changes are pushed to `main`, GitHub Actions installs the dependencies, runs ESLint and the unit tests, builds the project and publishes the contents of `dist/`.

You can find the workflow in [`.github/workflows/`](.github/workflows/).

---

<div align="center">
  <sub>Designed and developed by <a href="https://aydev.site">Aydin Gursoy · aydev.</a></sub>
</div>
