# CLAUDE.md

CaltrainAppApp is a satirical directory of real Caltrain apps, styled as an over-marketed AI SaaS product. It is a static Astro site deployed to Cloudflare Workers Static Assets. Live at https://caltrainappapp.com/.

Read `PRODUCT.md` (product rules and voice) and `DESIGN.md` (art direction) before changing copy or styles. `.impeccable/surfaces/home.md` holds the home page's direction contract.

## Inspiration

This site is an adaptation of [FerryAppApp](https://www.ferryappapp.com/), a satirical directory of ferry apps. Look at ferryappapp.com for inspiration when adding sections, features, jokes or layout ideas. Borrow its premise, structure and SaaS-parody devices, then rewrite them for Caltrain in this site's own voice and red palette. Don't copy its app data, copy or assets verbatim. The submission form in `.github/ISSUE_TEMPLATE/submit-app.yml` follows FerryAppApp's five-question questionnaire. [Impeccable's slop catalog](https://impeccable.style/slop) is the second reference, for the "AI slop" visual tropes.

FerryAppApp's devices as of December 2026, for reference (purple/pink rather than red):

- Hero: "The ferry app for keeping track of ferry apps", with "No credit card required. No account required. No ferry required."
- Stat tiles: apps tracked, days since a new app, apps lost at sea, 0 ferries operated, "NaN%" on-time performance.
- Registry cards: an "Est. <month year>" launch date, a heart vote count, a joke one-liner, the app's own tagline quoted under "IN THEIR OWN WORDS", a "CERTIFIED VIBE-CODED" badge, a "FAN FAVORITE" crown, and a "This Website: you are here 📍" card for itself.
- "Davy Jones' Locker": dead apps, each with R.I.P., a quip and "lost at sea since <date>".
- A comparison table with absurd columns ("Makes the boat come sooner"), concluding "they are all ferry apps. One of them has boats."
- An AI name generator ("Launch your own ferry app"), features that include a leaked LLM reply ("Sure! Here's a sixth feature card…"), and testimonials with unfilled placeholders (`{user.firstName}`, "Lorem ipsum… [INSERT GLOWING TESTIMONIAL HERE]").
- Three $0 pricing tiers ("SSO (Sailing Sign-On)"), an FAQ, a footer version "v0.0.1-final-FINAL-2", a visible `{/* TODO: remove before launch */}`, a status link, a dark-mode toggle and an "Also Accept / Accept All" cookie banner.

ferryappapp.com is rendered by JavaScript, so a plain HTTP fetch returns an empty shell; open it in a real browser to read it.

## Commands

Node.js 22.18+ is required.

```sh
npm ci            # install from the lockfile
npm run dev       # dev server on 0.0.0.0:4321 (runs in the background; see below)
npm run check     # astro check (TypeScript strict); must report 0 errors
npm run build     # static build into dist/
npm run preview   # serve dist/
npm run deploy    # build, then `cf deploy dist` (needs Cloudflare auth)
```

`astro dev` starts the server in the background and returns. Manage it with `npx astro dev status`, `npx astro dev logs` and `npx astro dev stop`.

There is no test suite or linter. Before committing, run `npm run check` and `npm run build`. To check a deploy without uploading anything, run `npm run build && npx cf deploy dist --dry-run`.

## Layout

- `src/pages/index.astro` is the home page, with the directory and almost all the content. Features, FAQs, testimonials, pricing tiers and stats live as arrays in its frontmatter or inline in the markup.
- `src/pages/status.astro` is the satirical status page at `/status/`. Its components, maintenance notice and incidents live in `src/data/status.ts`, and the 90-day uptime bars are generated at build time from each component's `degraded` and `outage` rates, with a seeded random number generator so every build matches. A `promised` component (the quiet car) never gets built, so its bars stay empty.
- `src/pages/404.astro` is the "This page is delayed" page that Cloudflare serves for unknown paths (`notFoundHandling: "404-page"`).
- `src/layouts/Layout.astro` holds the shared `<head>`, the skip link and the analytics beacon. `src/components/SiteNav.astro` and `SiteFooter.astro` are shared by every page; pass `home` on the home page so section links stay in-page anchors and the slop toggle appears.
- `src/data/apps.ts` lists the apps. Each entry has `id`, `name`, `platform` (`"iOS" | "Android" | "Web"`), `icon` (emoji), `color` (a CSS class: `red`, `pink`, `purple`, `orange`, `blue`, `green`), `url`, `description`, `note` and `tag`. Optional fields: `launched` (original App Store release month), `quote` (the app's own words, verbatim), `vibeCoded` (only when the developer says so) and `sameAs` (the id of another listing that is the same product: caltrain.live is Caltrain Companion, listed twice on purpose for the jokes). Spread these out; not every tile needs every detail. `retiredApps` feeds the "End of the line" section. App counts across the page come from `apps.length`, so don't hardcode them.
- `src/data/community.ts` holds the Discord and removal-request links shared by the page and the client script.
- `src/scripts/client.ts` is the only client-side code (plain TypeScript, no framework). It handles platform filters and search, favorites in `localStorage` (key `caltrain-favorites`) and their "Fan favorite" badges, random app selection, extra slop mode, the cookie banner, the app-name generator and the RailGPT parody chat with canned replies. It looks elements up by id and `data-*` attributes from `index.astro`, so keep the two in sync. `src/scripts/nav.ts` runs the mobile menu on every page. The "This website" card (`#self-card`) sits in the app grid but is not an app: it is left out of counts and random picks, and shows only with no search and the All or Web filter.
- `src/styles/global.css` holds all styles. Design tokens are in `:root`.
- `public/favicon.svg` and `assets/icon.svg` are the 🚆 icons.
- `.github/ISSUE_TEMPLATE/submit-app.yml` is the app submission form that "Submit your app" links to.
- `cloudflare.config.ts` configures the Worker (`cf` CLI). There is no Wrangler config, no server code and there are no secrets.

## Rules

- **App facts must be real; descriptions are jokes.** Names, URLs, platforms, launch dates and quotes are checked against official sites or App Store pages. `description`, `note` and `tag` are comedy first, loosely based on what the app does; accuracy and usefulness are secondary. Keep them affectionate: don't claim a real app is broken or bad. Apple's lookup API (`itunes.apple.com/lookup?id=<id>&country=us`) gives release dates and shows whether an app is still listed. When you add or change an app, verify it and update the date in `README.md`.
- **The satire must read as satire.** Metrics, testimonials, pricing, the status page and RailGPT replies are jokes. Never add live train predictions, real billing, accounts, tracking cookies or a real AI API. Keep the affiliation disclaimer: this is not an official Caltrain service.
- **Public copy never mentions the stack** (Astro, Cloudflare, TypeScript and so on). The voice is cheerful absurdity: train puns and overconfident enterprise jargon.
- **Visual style is deliberate "AI slop":** Caltrain red `#E31837` (deeper `#bd102b`), charcoal background, gradient text, glass panels, glow orbs, pill badges. Emoji are accents: keep the 🚆 brand mark and app icons; use Lucide line icons (`@lucide/astro`) for features and actions; don't use emoji as punctuation in navigation, metrics or prose.
- **Accessibility stays intact:** keyboard focus, `prefers-reduced-motion`, responsive layouts, readable contrast. In the chat, insert text with `textContent`, never `innerHTML`.
- Cloudflare Web Analytics loads only in production builds (`import.meta.env.PROD`, in `Layout.astro`). Its beacon token is a public identifier, not a secret.
- The `ws` override in `package.json` pins a patched transitive dependency of the Cloudflare tooling. Keep it.
