# Design reference: professional terminal aesthetic

Source: Trenchers.ai public CSS bundle
(https://trenchers.ai/assets/index-CgYt6pRS.css), retrieved 2026-12-02 for
design reference. Values below are lifted from that bundle and adapted for
PerpsAI. PerpsAI keeps the neutral system and changes only the accent.

## Evidence: extracted tokens from the Trenchers bundle

Neutral scale (near-black hierarchy):

- page bg `#0f0f0f`, page `#171717`, panel `#151515`, card inner `#0d0d0d`
- button dark `#1a1a1a`, button darkest `#101010`, button hover `#252525`
- badge `#232323`, menu popup `#1b1b1b`, drawer `#1c1c1c`, input `#282828`
- table divider `#303030`, row divider inset hairlines `#505050` / `#404040`

Semantic:

- Trenchers accent `#ff0751`, accent highlight `#ff85a9`
- PnL up `#2fe0a4`, PnL down `#ec397a`
- dash accent blue `#07f`, soft `#6af`; social indigo `#4d68ff`
- own chat bubble gradient `linear-gradient(#07f, #003faf)`, other bubble
  `#232323`

Typography:

- Geist for UI, Geist Mono for numbers, with tabular numerals
- letter-spacing tightened on headings (`-.025em` tracking-tight)
- compact sizes: 12px base labels, 13-14px rows, 10-11px meta

Shape and depth:

- base radius 10px (`--radius-md: .625rem`), larger radii 12-16px
- hairline inset shadows instead of drop shadows:
  `0 .5px 0 #fff3`, inset `0 -.5px #505050`, inset `0 .5px #404040`
- glass buttons with edge shadows; dividers as 1px inset lines
- dark theme with layered greys, never flat black on white borders

Layout:

- terminal-first density: sticky headers, dense tables, fixed trade bar
- mobile-first PWA with bottom tab nav (3.5rem) and safe-area insets
- desktop gets a left rail plus panels; mobile collapses to tabs

## PerpsAI adaptation

Keep: the neutral scale above, Geist and Geist Mono, 10px base radius,
hairline inset shadows, PnL green and red, dense terminal tables, bottom
tab nav on mobile.

Change (updated 2026-12-08): brand accent moved from the Solana gradient to
the CoinGecko palette at the user's request. Primary accent `#8DC63F`
(CoinGecko green), secondary `#0093DA` (CoinGecko blue), highlight
`#B8E986`. White text sits on the accent gradient.

Glow language: Trenchers uses ambient radial washes and soft edge
highlights instead of hard drop shadows. PerpsAI applies the same: fixed
ambient radial washes in green and blue behind the terminal shell, a
56px grid fading out at 40 percent, glow shadows on the logo marks,
primary buttons, chat bubbles, and hover states on cards
(`shadow-glow`, `shadow-glow-soft` tokens). Up and down PnL colors stay
as Trenchers uses them (`#2fe0a4` / `#ec397a`).

## Component recipes

- Button: dark surface `#1a1a1a`, hairline inset edges, 10px radius, white
  text, hover to `#252525`. Primary variant uses the accent gradient.
- Badge: `#232323` pill, 10-11px label, hairline top highlight.
- Table: header row uppercase 10px muted; rows separated by inset
  `#303030` hairlines; all numbers in Geist Mono with tabular numerals.
- Card/panel: `#151515` on `#0f0f0f`, 1px border `#ffffff1a` where a border
  is needed, inset hairline edges otherwise.
- Input: `#282828` background, focus ring in accent, 10px radius.
- Chat: other bubbles `#232323`, own bubbles accent gradient, rounded 12px
  with a small corner on the last message of a group.
- Nav: bottom tabs on mobile with safe-area padding; desktop left rail
  with icon plus label, active item in accent with a hairline underline.
