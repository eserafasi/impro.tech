# DESIGN.md — im-pro.tech

Written from the built site (direction B, "the Barichara door"). Tokens live in
`src/app/globals.css`; section styles in `src/app/[lang]/site.css`. Copy never lives in components: see `src/content/site.ts`.

## The idea

**Aquí y ahora (here and now).** Like improv, and like the way im-pro.tech
works, the page brings the visitor into the present moment. It knows the time
in Bogotá (UTC-5) and says what is happening right now in the im-pro.tech week:

| Moment | Chapter on the page |
| --- | --- |
| Monday: notes from the weekend shows | the clients rail |
| Tuesday to Wednesday: build | services, Open Impro |
| Thursday: changes go live | Built on Supabase, the live counter |
| Friday morning: Omi Farm sales meeting, the weekend's plan | Omi Farm |
| Friday night: box office | one real Friday (the 6 Nov WhatsApp chat, the real confirmation), Inspira |
| Weekend: shows | the photographs |

- **Signature:** "You are here" lights the current moment on the week strip
  and on its chapter (`src/lib/now.ts`, `src/components/now/`).
- **Rendering:** the clock is rendered on the server at request time
  (`connection()` inside Suspense) and keeps ticking on the client.
- **Light and dark:** dark is the stage (black, gel light from the owner's
  photos); light is "house lights on" (warm light ground). Tech consoles stay
  dark in both.
- **Privacy:** the customer's name is left out of the chat; the QR and code on
  the confirmation are blurred.

## Colour

Committed posture: añil covers a large share of the page on purpose.

| Role | Light (day) | Dark (the door at night) |
| --- | --- | --- |
| paper | sandstone `oklch(84% 0.035 78)` | añil night `oklch(23% 0.075 262)` |
| paper-2 (band) | tapia `oklch(78.5% 0.042 70)` | warm stone well `oklch(28% 0.03 60)` |
| ink | `oklch(23% 0.025 55)` | `oklch(93% 0.02 85)` |
| accent | añil `oklch(36% 0.13 262)` | ochre `oklch(80% 0.08 85)` |
| note (people) | door green `oklch(36% 0.07 160)` | `oklch(82% 0.08 160)` |
| door | añil `oklch(36% 0.13 262)` | `oklch(17% 0.06 262)` |
| door-well (code, footer) | `oklch(22% 0.08 262)` | `oklch(13% 0.04 262)` |

Rules: no literal colours outside the `:root` token block (the OG image is the
one exception, because Satori needs hex). Dark mode is designed, not inverted.
All text pairs pass WCAG AA (Lighthouse accessibility 100).

## Type

- **Alegreya** (display and people text): headings at 600, body at 400.
- **Alegreya Sans** (tech text inside doors, nav, labels): 400 and 700.
- **JetBrains Mono** for code and the TODO placeholders only.
- No tracked capitals, no eyebrows, no italic flourishes, no mid-dot strings.
- Labels are the body face a step smaller, sentence case.

## Material

- **Door**: `background: --color-door`, inset double line
  (`box-shadow: inset 0 0 0 8px door, inset 0 0 0 9px door-line`). Panels
  inside a door repeat the molding at a smaller step.
- **Well**: darker añil for code (`.well`), with an "Illustrative" or
  "Simplified" pill when the content is not production data.
- **Stone rules**: 3px `--color-rule` between list rows (clients, services,
  timeline), 1px inside.
- Radius 2px everywhere (doors are carpentry, not pills); pills only for tags.
- Shadows: none for depth; only the inset molding lines.

## Motion

Almost none, on purpose: hover colour shifts (220 ms, ease-out) and a 1px press
on buttons. Smooth scrolling for in-page links. All of it is disabled under
`prefers-reduced-motion`. The live counter updates its number in place
(`aria-live="polite"`).

## Layout

- Container 1200px, gutters 64 / 24 / 16px.
- Section gap 128 / 96 / 72px.
- The hero fills the first screen on desktop: text left (7/12), door right (5/12).

## Slots

`[data-slot]` boxes are dashed placeholders for real material (photos,
screenshots). Each carries a visible `TODO:` from `site.ts`.

## Quality bar (checked at the last build)

- Lighthouse mobile (3 runs each): Accessibility, Best Practices and SEO 100;
  CLS 0; Performance 84–95 (medians about 90 on `/`, 92 on `/es`). The LCP
  element is the live clock.
- CLS 0 on every page.
- Hallmark sloplint (render tier): one open Floor finding, gate 58 (98 to 109 words on the densest screens: the client cards and the real chat); waivers for 26b and 82 in the CSS stamp.
