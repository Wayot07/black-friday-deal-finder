# Friday Finder — Real Black Friday Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Wayot07/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Wayot07/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

![Black Friday 2026](https://img.shields.io/badge/Black%20Friday-2026-ffb020)
![Deals checked](https://img.shields.io/badge/deals-32%20checked-3ddc84)
![Static site](https://img.shields.io/badge/site-static%20HTML%2FCSS%2FJS-blue)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

A deal finder for Black Friday and Cyber Monday 2026. **32 real deals** across
Audio, TVs, Computers, Gaming, Kitchen, Home, Beauty, Wearables and Smart home,
from Amazon, Best Buy and Walmart — each with its store, a link to the
product at that store, sale price, usual price, discount, the time its price was
checked, and an honest verdict on whether it is really a deal.

## How the deals were checked

Every deal was found and checked by the builder on **27 November 2026 (Black
Friday itself, 13:45 WIB / 06:45 UTC)** by reading a deals source that names the
store and the price — 9to5Toys, MacRumors, Mashable, The Verge, Popular Science,
Product Bible, Best Buy's own Black Friday release and Nintendo of America.
Each deal card records where its price was read and when. Nothing here is
invented: no product, store, price or link appears that no store or deals
source showed when it was checked.

## Reading a verdict

- **NEW LOW** — the cheapest price the source has ever tracked for it.
- **STRONG** — a deep cut on a real list price.
- **MODEST** — a small cut; buy for the product, not the saving.
- **ROUTINE** — a price that comes back in most sales.
- **CHECK WAS** — the list price looks inflated, so the saving overstates the bargain.

## Using the site

Open `app/index.html` in a browser (or run `node serve.ts` and open
http://localhost:8080). Search by product, store or category, filter by
category, store and minimum discount, and sort by biggest % off, biggest
saving, lowest price, or new lows first. Click any deal for its own page with
the full detail and the store link. It works on desktop and on a phone, with
no network request at runtime — the deals live in `app/data.js`.

## Files

- `main.ts` — the entry program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun library.
- `app/index.html`, `app/style.css` — the page and its midnight-sale styling.
- `app/data.js` — the 32 checked deals.
- `app/views.js` — HTML for the board, the deal cards and the deal pages.
- `app/main.js` — search, filters, sorting and hash routing.
- `screenshots/` — real renders of this site in headless Chromium.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
