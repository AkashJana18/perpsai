# AGENTS.md

Guidelines for any agent (human or AI) working in this repository.

## Project

PerpsAI (working name): an AI-native trading copilot for Solana perpetuals
and prediction markets. Read SPEC.md before changing behavior. Design rules
live in docs/design-reference.md.

## Commit conventions (hard rules)

- Use Conventional Commits: `type(scope): subject`, lowercase subject, no
  trailing period. Types: feat, fix, docs, refactor, perf, test, chore,
  build, style. Scopes mirror layers: ui, api, agent, paper, venues,
  marketdata, auth, db, alerts, docs.
- One logical change per commit. If the subject needs the word "and",
  split the commit.
- Keep commits modular: prefer diffs under roughly 200 lines. A large
  feature should land as a sequence of small commits (scaffold, then
  pieces) so each commit is reviewable on its own.
- Never commit secrets, keys, or .env files. Keep keys server-side, ship
  env.example with placeholders only. Leaked keys disqualify hackathon
  entries.
- Never commit generated build output, node_modules, or lockfile noise
  unrelated to the change.
- Commit messages must be free of em dashes, en dashes, and the other
  banned characters listed below.

## Prohibited characters (hard rule)

Never use em dash (U+2014), en dash (U+2013), figure dash (U+2012),
horizontal bar (U+2015), minus sign (U+2212), hyphen (U+2010), or
non-breaking hyphen (U+2011) in any file, comment, doc, commit message, or
PR description. Use a comma, a full stop, a colon, or a plain ASCII hyphen
(U+002D) inside compound words instead.

Before committing any prose or docs change, check it:

```bash
python3 -c "
b=open('FILE',encoding='utf-8').read()
bad=[hex(ord(c)) for c in b if hex(ord(c)) in
     ('0x2014','0x2013','0x2012','0x2015','0x2212','0x2010','0x2011')]
print('FOUND:', bad) if bad else print('clean')
"
```

## Verification before each commit

1. `npm run lint` and `npx tsc --noEmit` pass.
2. The dash check above passes for every changed prose file.
3. `git diff --stat` matches the intent of the commit subject.

## Structure and modularity

- Feature code lives under `src/` grouped by concern: app routes under
  `src/app`, reusable components under `src/components`, server-only logic
  under `src/lib`, types under `src/types`. See SPEC.md section 8.
- One component per file. Shared UI primitives (buttons, badges, tables)
  go in `src/components/ui` and must use the design tokens, never
  ad-hoc colors.
- Server-side secrets only. Client components never receive API keys.
- The paper engine must stay deterministic and pure: data in, decisions
  out, no wall-clock or network calls inside the engine itself.

## Data attribution

The landing page and README credit CoinGecko. In-app screens do not need a
repeated attribution line. Keep the landing credit as
"Data by CoinGecko API" with a link to the attribution guide.

## Scope guardrails

- No custodial wallets in v1. No mainnet live execution during the
  hackathon. Devnet and paper only.
- No financial advice phrasing anywhere in copy or agent prompts.
- Non-goals in SPEC.md section 3 are binding until explicitly changed in
  the spec.

## Dates that matter

- Dec 7: Perps hackathon submission ready (deadline Dec 8, 4pm ET).
- Dec 14: Long Tail submission ready (deadline Dec 15, 23:59 UTC).
- Time-box features to P0 first, then P1. Cut P1 before cutting any P0
  loop step.
