# Design reference: mythic terminal aesthetic (v3)

Sources and evidence:

- Trenchers.ai public CSS bundle, broken down with REA browser capture on
  2026-12-08 (files: assets/boot-core-BkN7V8Px.css and
  assets/landing-page-ExtK3zCR.css). Copies retained under .data/design
  (gitignored).
- Fable's editorial design system (fable.co analysis): three-register
  typography, serif display with one italic emphasis word, stadium-pill
  CTAs, mono micro-cap eyebrows.
- Mythcore/dark-fantasy principles: ink darkness as foundation, antique
  gold with restraint, earned luminance, ember glows, vignettes.

## Evidence: tokens from the Trenchers bundle (2026-12-08)

Neutral scale:

- page base #0a0a0a, terminal bg #0f1010, badge #232323, button #1a1a1a
  and #101010, hover #252525, input #282828, drawer #1c1c1c, popup #1b1b1b
- table divider #303030, hairlines #505050 and #404040 inset
- accent #ff0751 with highlight #ff85a9, blue accents #07f and #6af
- PnL up #2fe0a4, down #ec397a
- landing: near-black site base with a soft radial overlay ellipse from
  the top center, terminal panels on #0f1010
- signature motion: animated beams (blurred, hue-shifting light sweeps)
  driven by --beam-* variables and keyframes

## PerpsAI v3: Mythos

Keep: the neutral hairline system above (deepened one step to ink),
Geist and Geist Mono with tabular numerals, PnL green and red, 10px radii
inside the terminal, dense tables, bottom tab nav, ambient glows and the
beam sweep motion language.

Change: the brand accent is now antique gold. Primary #d9a441, bright
#f2c76e, highlight #f7e3b8, deep #8f6a1e. Dark ink #120b02 sits on gold.
CoinGecko green #8dc63f and blue #0093da are reserved for attribution and
data credit, never for brand chrome.

Typography (Fable's three registers):

- Display: Cormorant Garamond (400, 500, 600 plus italics) for headlines,
  brand marks, and page titles. Landing headline sets one word in italic
  as the emotional beat.
- Body and UI: Geist.
- Mono: Geist Mono for all numbers, eyebrows, and labels in uppercase
  micro-caps, tracking 0.15em to 0.2em.

Light and depth:

- Page canvas is ink #08080a with a top-centered vignette, gold ember
  radial glows at the corners, and a faint 56px grid fading at 40 to 45
  percent.
- Gold appears sparingly: gradient headlines, the beam sweep, glowing
  dots, card hover borders, primary CTAs. Secondary surfaces stay
  near-black with hairline edges.
- Landing CTAs are stadium pills (Fable). Terminal controls keep the
  10px radius for density.

## Component recipes

- Primary button: gold gradient (bright to deep), ink text, soft glow
  that intensifies on hover. Pills on the landing page.
- Eyebrow: mono micro-caps in gold with a glowing dot, used above every
  section title.
- Section divider: one-pixel gold gradient fading to transparent, with
  the eyebrow label to its left.
- Own chat bubble: gold gradient with ink text; agent bubble stays the
  neutral badge tone.
- Active nav: gold dot with an ember pulse.
- Attribution: CoinGecko green dot before "Data by CoinGecko API".
