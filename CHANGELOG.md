# Changelog

A plain record of what changed, who decided it, and who built it.
Valeur & Désir is designed and directed by Varana Anand and built with AI-assisted development (Claude).

## 2 December 2026 — launch fixes

Decided by Varana: fix everything a visitor would see as unfinished before sharing the site; for the house-page measures, use option A (show price power now, mark the others "coming in v2").
Built by Claude.

- **Ticker strip (all pages):** "DÉSIR —" now shows each house's live Désir Score.
- **House pages, top box:** the empty Désir circle now shows the house's score.
- **House pages, "How it is wanted":** added a live Price Power measure (score, bar, and the growth figure it comes from). Resale premium, conversation and scarcity are marked "Coming in v2". The label "The three measures" became "The measures".
- **Home page, "The plot twist":** the illustrative chart is replaced by a live ledger: each house's Désir Score next to its one-year share-price change, plus a short "How the score works" note linking to every number and source.
- **assets/site.js:** two new hooks, `data-score-bar` (bar width = score) and `data-growth` (growth figure and period).
- Checked every page at desktop and phone sizes: no empty data hooks, no sideways scrolling, no console errors.

Still to do before sharing: the five house verdicts (Varana writes them), the Sunday Dispatch button, and a fact-check pass.

## 30 November 2026 — Désir Score v1

Decided by Varana: signals (social buzz, hype, search, price power); no Wikipedia; Option A, price power measured as core sales growth only.
Built by Claude: `data/price-power.json` (research with sources), `scripts/build-score.mjs` (min-max scaling), `data/desir-score.json`, and the score circles on the home page.

## November 2026 — the site and the price pipeline

Decided by Varana: the concept, the name, the five houses, the storytelling approach and the old-money design direction.
Built by Claude: the six pages, `assets/site.js`, the EODHD price script and the weekday GitHub Actions workflow.
Set up by Varana: the GitHub repository, Vercel hosting, and the EODHD API key stored as a GitHub secret.
