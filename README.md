# PL UoP vs B2B Net Calc

A 100% local, offline-capable net income calculator comparing Polish employment contracts (**Umowa o pracę / UoP**) against sole proprietorship (**B2B / JDG**) under 2025–2026 Poland tax and ZUS rules.

## Features

- **Dual Comparison Basis**: Compare equal nominal amounts (UoP gross = B2B net invoice) or **same employer budget** (B2B invoice = UoP total employer cost including 20.48% ZUS + PPK).
- **All Polish B2B Tax Regimes**: **Ryczałt** (8.5% / 12% / 14% / 15% / 17% with 3-tier Składka Zdrowotna and 50% deduction), **Podatek liniowy 19%** (4.9% health insurance + annual deduction cap), and **Skala podatkowa 12% / 32%** (30,000 zł tax-free allowance + 120,000 zł bracket).
- **B2B ZUS Tiers & Optional Adjustments**: Duży ZUS, Preferencyjny ZUS (24 mo), Ulga na start (6 mo), voluntary chorobowe (2.45%), UoP KUP (250 / 300 zł), PPK (2% + 1.5%), PIT-0 under 26, 50% creative KUP, and B2B unpaid vacation days.
- **Exact Integer Grosze Math**: 12-month simulation accurately captures the 30× ZUS contribution cap and second PIT bracket with zero rounding drift.
- **Privacy & Offline Ready**: Zero external network calls or server uploads; share links encode only anonymous calculator settings in the URL `#fragment`; A4 `@media print` report support; downloadable standalone `offline.html`.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/pl-uop-vs-b2b/`. The request uses a fixed title and a random cache buster, excluding URL parameters, fragments, and user inputs.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Open [the preview](http://127.0.0.1:4173/).

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
