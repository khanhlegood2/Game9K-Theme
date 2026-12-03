# Game9K Portal

**A curated home for games that help people grow.**

Game9K is an editorially curated educational-game portal: closer to Netflix's selected catalogue than an open video platform. Studios keep creative freedom inside a shared content and quality standard. A game is published only after review; an unreleased game can apply to the Game9K Launchpad for a funding round tied to a specific game version.

> First product prototype. Game tiles are concept demos, not released games. There are no live funding rounds, real accounts, payments, or reward redemptions yet.

## Product principles from the concept recording

- Games should develop people, not normalize violence, exploitation, or degrading content.
- Scripture is the stated foundational axis for the first editorial direction, including Bible stories and parables; the wider purpose also includes wisdom, character, culture, and learning.
- Parents should be able to trust the catalogue because Game9K filters and reviews games before publication.
- Existing eligible HTML5 games can seed the catalogue quickly; original studio projects can be developed and funded through version-specific rounds.
- Game9K is a portal across many games, with web first and an app-ready product architecture.

## The 9K operating loop

| Layer | Sequence | Product meaning |
|---|---|---|
| Mindset | Know → Create → Discover | Learn, make, explore |
| Action | Commit → Act → Improve | Make a promise, practise, get better |
| Impact | Care → Connect → Build | Care for others, build community, create something lasting |

## Design system

The portal uses the **Furrow** material in [Theme9K](https://github.com/khanhlegood2/Theme9K/blob/main/skills/hallmark/references/themes/furrow.md), and follows the guardrails in [Game9K SKILL.md](https://github.com/khanhlegood2/Theme9K/blob/main/skills/hallmark/SKILL.md).

- Canonical Furrow tokens and base layer: 1440px canvas, 64px desktop gutters, 4px-derived spacing, Red Hat Display/Text/Mono, warm manila paper, near-black ink, tangerine signal, and grass green for reviewed/current states.
- Furrow-style map loupe on the Play Atlas: pointer-following circular glass, 1.9× magnification, smoothed motion, keyboard-readable source map, and no hover-only lens on touch/reduced-motion devices.
- Furrow's Book / Day / Inspection patterns are reinterpreted as a game catalogue register, a player–studio–review daily timeline, and a per-version evidence dossier.
- Red Hat Display and Red Hat Text; Red Hat Mono only for figures and measured values.
- OKLCH tokens, a centred capped container, keyboard focus, and reduced-motion support.
- No invented user counts, ratings, testimonials, funding totals, or published-game claims.
- Illustrative game covers are CSS concept artwork until real game key art is supplied.

## Current prototype routes

- / — curated discovery, editorial rails, catalogue filters, and the 9K loop.
- /atlas — interactive vector map of editorial zones, the studio route, and the Game9K review boundary.
- Homepage `#book` — filterable catalogue register, adapted from Furrow's working log index.
- Homepage `#day` — illustrative hour-by-hour timeline across player, studio, and editorial review tracks.
- Homepage `#inspection` — version-based screening dossier, with an animated folded report sheet; all unassessed items remain explicitly unapproved.
- /games/[slug] — concept game profile and proposed review metadata.
- /loyalty — learning-first loyalty model inspired by Duolingo.
- /launchpad — game-version funding model and review-to-release workflow.
- /standards — proposed editorial screening framework for studios and parents.

The catalogue data is local and static in src/lib/catalog.ts. This keeps the prototype usable before database credentials or production services exist.

## K1–K3 cultural vocabulary

| Level | Keywords | Scope |
|---|---|---|
| K1 — KNOW | KNOWLEDGE · KREATIVITY · KURIOSITY | INDIVIDUAL · Con người |
| K2 — KINSHIP | KINDNESS · KEEP PROMISES · KAIZEN | TEAM · Tập thể |
| K3 — CREATE | KINETIC · KATALYST · KINGDOM | FUTURE · Tương lai |

The original spellings from the Game9K cultural diagram are preserved.

## Recording-grounded product direction

The concept recording identifies the following product anchors:

- **Core content:** Scripture is the founding content axis, with New Testament parables and everyday stories as an especially memorable format.
- **Mission:** education, human development, character, positive culture and communicating good values.
- **Editorial filter:** do not publish violent, sexualised, degrading or otherwise harmful content, especially where children are the audience.
- **Platform model:** a curated portal closer to Netflix than an open upload platform; studios keep creative freedom while meeting a shared Game9K standard.
- **Production path:** existing suitable games can be screened for the initial catalogue; new concepts can seek support by version and milestone.

The K1–K3 vocabulary below is retained from the founder-provided cultural diagram and is distinct from the three-part operating loop above.
## Target architecture

~~~mermaid
flowchart TD
  U[Player / Parent] --> P[Game9K Portal]
  S[Game Studio] --> SUB[Studio Submission]
  P --> CAT[Curated Catalogue]
  SUB --> GATE[Editorial + Safety Review]
  GATE --> CAT
  GATE --> LP[Game9K Launchpad]
  LP --> V[Game Version]
  V --> R[Version-specific Funding Round]
  R --> M[Milestone Delivery + Evidence]
  M --> GATE
  CAT --> PLAYER[HTML5 / Web Game Runtime]
  P --> LOY[Loyalty & Learning Progress]
  PLAYER --> LOY
  LOY --> REWARD[Parent-safe Rewards]
~~~

## Core data entities

- Studio owns one or more Game projects.
- Game has one or more immutable GameVersion records.
- GameVersion has its own ScreeningReview and optional FundingRound.
- FundingRound is scoped to exactly one version; later versions require separate rounds and disclosures.
- LoyaltyAccount belongs to a player/guardian context. Every point change is an append-only LoyaltyLedger event.
- Reward has eligibility, guardian approval, and redemption history.

## Proposed screening policy

1. **Mission fit:** clear learning or human-development purpose.
2. **Age suitability:** age guidance, reading level, difficulty, accessibility, and parent-facing content notes.
3. **Safety:** review violence, sexualization, harassment, hate, gambling mechanics, privacy, chat, user-generated content, and external links.
4. **Learning integrity:** learning goals, evidence of learning, source quality, and understandable feedback.
5. **Scripture and values:** when a game makes Biblical or theological claims, attach exact references and require qualified editorial review. Do not fabricate verses or imply doctrinal endorsement without review.
6. **Commercial integrity:** disclose ads, sponsorship, purchases, subscriptions, and data collection before publication.
7. **Release gate:** approve a specific build/version, not the game brand forever. Material updates trigger re-review.

The final policy, age-rating scheme, and theology review process need approval from the Game9K editorial board and appropriate specialists before production launch.

## Loyalty — learning first

- Award points for completed learning goals, reflection, creating, and positive collaboration — not raw minutes played, ad views, or compulsive engagement.
- Use gentle streaks and recovery days; never shame a child for missing a day.
- Set guardian-visible daily play limits and age-appropriate rewards.
- No loot boxes, pay-to-win, behavioural ad targeting, or unapproved child purchases.
- Keep the ledger auditable so point balances can be recalculated.

## Launchpad — one round per game version

1. Studio submits a game and version-specific scope.
2. Game9K screens the concept and studio.
3. A public round page discloses milestones, budget allocation, instrument, risks, rights, and delivery evidence.
4. Funding is accepted only through a legally approved instrument and payment provider.
5. Funds are released against verified milestones.
6. The delivered build is reviewed again before release.
7. A later version opens a new round with its own scope and disclosure.

**Legal boundary:** “Funding” is a product concept here, not a legal determination. Do not accept investment, promise financial returns, or collect public money until the structure is reviewed for the relevant jurisdictions (including Vietnam), securities/crowdfunding rules, consumer protection, tax, payments, KYC/AML, and child-safety implications. Reward-based backing, sponsorship, grants, revenue share, debt, and equity are different instruments and must not be mixed together.

## Roadmap

### P0 — portal prototype
- [x] Establish Next.js App Router and the Furrow visual system.
- [x] Demonstrate curated rails, filters, concept game pages, loyalty, launchpad, standards, and the Play Atlas.
- [x] Replace all six concept-game covers with local interactive Anatomy figures.
- [ ] Replace illustrative game descriptions with verified game assets and approved editorial records when those are available.

### P1 — catalogue and screening
- [ ] Supabase schema, row-level security, audit events, storage for game builds and review evidence.
- [ ] Studio submission workflow and reviewer console.
- [ ] Versioned game manifests, content notes, age guidance, and approval history.
- [ ] HTML5 game player sandbox with restrictive iframe permissions and CSP.

### P2 — player and family accounts
- [ ] Authentication, profiles, guardian-child relationship, consent, and privacy controls.
- [ ] Progress sync, learning goals, loyalty ledger, parental limits, and reward fulfilment.

### P3 — Launchpad
- [ ] Studio due diligence and version-scoped campaign pages.
- [ ] Milestone budget, evidence, disclosures, reporting, and audit logs.
- [ ] Legal review and regulated payment integration before any live round.

### P4 — native app and scale
- [ ] PWA first, then native wrappers after the web experience and child-safety controls are validated.
- [ ] Analytics focused on learning outcomes, safety incidents, and studio delivery.

## Local development

Node.js 20+ recommended.

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

~~~bash
npm run typecheck
npm test
npm run build
~~~

## Vietnamese and English

The header language control switches the portal between Vietnamese (the default) and English. The choice is saved in IndexedDB when available, and stays active for the current session if storage is blocked. It also updates accessible labels, document metadata, dynamically rendered catalogue content, and the local Anatomy and Folio illustrations without reloading their interactive state.

Portal text pairs live in `src/i18n/translations.ts` and `src/i18n/additionalTranslations.ts`. Embedded illustrations use `public/i18n/illustrations.js`; example data such as the hash-map keys and typed computer text is intentionally left unchanged. The parent sends the selected language to each frame and may request a content-height measurement from Folio frames; the Anatomy figures keep their `allow-scripts` sandbox without `allow-same-origin`. Run `npm test` for language-switching, persistence-race, dynamic-content and embedded-frame regression tests.

## Mobile navigation

On screens up to 960px, the header keeps the language control and a compact menu in one row, including phones in landscape. The menu is a native `details` disclosure with real links, so it also works before hydration and without JavaScript. It closes on navigation, Escape, outside interaction or a desktop-sized resize; the active route is indicated in the menu. Its layout can wrap if the visitor increases text size, rather than letting controls overlap.

## Deployment

The app is prepared for a standard Vercel Next.js deployment. Configure Game9K-Theme as a new Vercel project and use the defaults (Next.js, root directory ./). No environment variables are required for this prototype. Add Supabase and payment secrets only when those backend features are implemented.


## Interactive Anatomy figures for the six concept games

The six concept-game cards and their detail-page thumbnails use local interactive figures adapted from [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy):

| Game | Anatomy figure | Local exhibit |
|---|---|---|
| Parable Path | Arcade cabinet | public/anatomy/arcade-cabinet.html |
| Seed & Seasons | Ripple tank | public/anatomy/ripple-tank.html |
| Wisdom Workshop | Dial indicator | public/anatomy/dial-indicator.html |
| River of Courage | Raptor 2 engine | public/anatomy/raptor-engine.html |
| Wordbuilders | Desk computer | public/anatomy/desk-computer.html |
| Kindred Quest | Push button | public/anatomy/push-button.html |

These are animated editorial illustrations, not playable Game9K games or evidence that the concept games have been built. Their original hover and keyboard interactions remain available inside the thumbnails. The six standalone HTML figures and the MIT notice are stored locally in public/anatomy/.

The catalogue hides non-matching cards instead of remounting their interactive frames. After the homepage has been visited, the root layout also retains it hidden during client-side navigation, avoiding expensive synchronous frame teardown. The figures pause when out of view and resume on return; their state is kept until the browser reloads or closes the page. A fresh visit to another route does not mount the homepage. The two Atlas maps use separate SVG and accessibility IDs when both are mounted.

The Raptor and ripple tank detail pages use the same retention strategy because their WebGL frames can also block navigation while being destroyed, especially with software rendering. Only these two costly details are retained, and only after a visit; the other four details still unmount normally. At most two additional detail frames stay in memory until reload, pause while hidden, and resume when revisited. Atlas map links use client-side navigation so they can preserve these frames as well.

## Interactive Folio illustrations

Game9K embeds four interactive educational plates adapted from [Folio Anatomy](https://github.com/khanhlegood2/folio-anatomy) and its [live documentation](https://ramakm.github.io/folio-anatomy/docs/):

- /folio/heart.html — Loyalty exhibit.
- /folio/hashmap.html — Play Atlas catalogue/index exhibit.
- /folio/attention.html — Standards/editorial inspection exhibit.
- /folio/grid.html — Launchpad/studio network exhibit.

The original SVG/WebGL/3D views, numbered part inspection and loupe interaction are retained inside local, same-origin iframe documents. These are explanatory illustrations, not playable Game9K games, not automated review tools, and not evidence of actual user or studio activity.

Folio Anatomy is distributed under the MIT License. The required notice is preserved in public/folio/THIRD_PARTY_NOTICES.txt.



## Homepage floating Test Rig

The homepage hero's floating object study uses the interactive **Test Rig / Press and pull** figure from [khanhlegood2/anatomy/examples/test-rig](https://github.com/khanhlegood2/anatomy/tree/main/examples/test-rig). The React/SVG source is ported into `src/components/test-rig/`, preserving the spring physics, pointer/touch drag, automatic in-view demonstration, live dial/readout and keyboard controls.

The Test Rig is rendered as a native React component in the hero rather than an iframe. The six game catalogue thumbnails remain mapped to their own Anatomy figures.
