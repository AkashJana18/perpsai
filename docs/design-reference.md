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
  the CoinGecko green with restraint, earned luminance, ember glows, vignettes.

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

Change: the brand accent is now CoinGecko green. Primary #8dc63f, bright
#a6d45c, highlight #dcf0ae, deep #5f8f1f. Dark ink #0d1303 sits on the
green. CoinGecko blue #0093da is the secondary accent: it carries the
beam's second stop, the corner glows, and the attribution dot. PnL up and
down colors stay untouched.

Typography (Fable's three registers):

- Display: Cormorant Garamond (400, 500, 600 plus italics) for headlines,
  brand marks, and page titles. Landing headline sets one word in italic
  as the emotional beat.
- Body and UI: Geist.
- Mono: Geist Mono for all numbers, eyebrows, and labels in uppercase
  micro-caps, tracking 0.15em to 0.2em.

Light and depth:

- Page canvas is ink #08080a with a top-centered vignette, green and blue
  ember radial glows at the corners, and a faint 56px grid fading at 40 to 45
  percent.
- Green appears sparingly: gradient headlines, the beam sweep, glowing
  dots, card hover borders, primary CTAs. Secondary surfaces stay
  near-black with hairline edges.
- Landing CTAs are stadium pills (Fable). Terminal controls keep the
  10px radius for density.

## Landing page (v4)

The marketing page follows the trenchers.ai hierarchy captured on
2026-12-08: a fixed 62px nav, a full-viewport centered hero, one white
stadium CTA, a live terminal product shot, and then centered feature
sections with 42px titles and 15 to 18px muted body copy. The PerpsAI
differences are the copy, the CoinGecko green and blue accents, Cormorant
italics on a single word, and a terminal mock built from product tokens
instead of a screenshot.

Sections in order: hero, product shot ("Or take the wheel yourself."),
agents ("One terminal. Spawnable agents. Full control."), first trade
("Watch it hunt for its first trade."), paper to live ("Paper first. Live
when you are ready."), closing CTA, footer.

The logo is a candlestick body with a blue price tick and a four point
spark, one glyph at 32px. It appears in the nav, terminal rail, sidebar,
header, favicon, and closing CTA. Keep it monochrome-safe and do not add
a container shape that competes with the chart.

## Component recipes

- Primary button: green gradient (bright to deep), ink text, soft glow
  that intensifies on hover. Pills on the landing page.
- Eyebrow: mono micro-caps in green with a glowing dot, used above every
  section title.
- Section divider: one-pixel green gradient fading to transparent, with
  the eyebrow label to its left.
- Own chat bubble: green gradient with ink text; agent bubble stays the
  neutral badge tone.
- Active nav: green dot with an ember pulse.
- Attribution: CoinGecko green dot before "Data by CoinGecko API" on the
  landing page only.
