# amir.a.account

Personal portfolio for Amir Abdulkadir, a Computer Science student at Northwestern University (Weinberg College) focused on systems and security.

**Stack:** Next.js 16 (App Router) · React 19 · GSAP 3 with `@gsap/react` · plain CSS · Deployed on Vercel

## Pages

| Route | Page | What's on it |
|---|---|---|
| `/` | About | Animated greeting, intro, skills line, links to LinkedIn, GitHub and email |
| `/working-on` | Working On | Current experiences, education, awards and activities |
| `/completed` | Completed | Finished projects, past experiences, certifications, schooling and clubs |


## Project structure

```
app/
  layout.js            root layout: font, nav, footer, transition wrapper
  page.js              About (/)
  working-on/page.js   /working-on
  completed/page.js    /completed
  globals.css          all styles; colors and fonts are variables at the top
  icon.png, apple-icon.png, favicon.ico
components/
  Nav.jsx              top navigation
  Footer.jsx
  Greeting.jsx         click-to-switch greeting and language search
  FilterGrid.jsx       type/skill filters and the card grid
  Card.jsx             a single widget
  Reveal.jsx           fade-up on load and on scroll
  TransitionProvider.jsx  page transition logic
  TransitionLink.jsx   internal link that plays the transition
data/
  content.js           intro, links, skills and every widget
  greetings.js         greeting phrases by language
```
