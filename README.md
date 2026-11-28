# Nusantara Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JakeSullyID/nusantara-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JakeSullyID/nusantara-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Indonesia in numbers, checked at the source. A national statistics site for
Indonesia: population, economy, jobs and poverty, and a compare table for 15
provinces — every figure from BPS (Statistics Indonesia), the World Bank or
the United Nations, with its source and year printed next to it.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Static files under `app/` only — no build step, no network requests, works
offline once opened, desktop and phone. Charts are hand-rolled SVG; the data
lives in `app/data.js`, the pages in `app/views.js`, the charts in
`app/charts.js`, the router in `app/main.js`.

Built by an AI agent for make.fun's "Make the best national statistics site"
bounty, $50 in USDC.
