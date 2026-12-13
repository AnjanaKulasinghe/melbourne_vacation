# Our Melbourne Adventure

A responsive, static family travel journal for Melbourne, 25 December 2026 to 6 January 2027. Built with React, TypeScript, Vite, Framer Motion and Lucide icons. The trip plan and general configuration live in `src/data/itinerary.ts` and `src/data/tripConfig.ts`.

The published site is configured for `https://melbourne.koungasolutions.co.nz`. The included `CNAME` file enables that custom domain on GitHub Pages. Point the domain's DNS records to GitHub Pages and enable **Settings → Pages → GitHub Actions** in the repository. If using the custom domain, add its DNS records at your DNS provider; a CNAME record for `melbourne` should point at the GitHub Pages hostname for the repository owner.

## Local development

Requires Node.js 22 or another current supported LTS release.

```sh
npm ci
npm run dev
```

## Checks and production build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

The Pages workflow runs on every push to `main` and can also be started manually from the Actions tab. It checks types, lints, builds, then deploys the `dist` artifact using GitHub's official Pages actions. For a repository URL without a custom domain, the workflow automatically sets Vite's base path to `/<repository>/`; when `CNAME` exists, the base path is `/`.

## Updating the holiday

Edit `src/data/itinerary.ts` for dates, titles, descriptions, stops, suggested times, links, statuses, costs, notes and waypoints. Edit `src/data/tripConfig.ts` for the date range, home base, traveller count, timezone or currency. Day numbers and weekdays are derived from each date; moving a day or activity requires no UI changes.

- To swap days, move their objects in the `itinerary` array; the display order follows the array and the date shown follows each object's `date`.
- To update a booking, set the activity's `bookingStatus` to `confirmed`, `booking-required`, `pending`, `optional` or `free`. Only use `confirmed` after it is actually booked.
- To add an attraction, add an activity with a stable unique `id`, destination and category; add its destination to `mapWaypoints` for directions.
- Put replacement images in `public/images/` and set a day's `image` to its filename. The current destination illustrations were generated for this journal and are labeled as illustrative on the site.
- Update the daily `budget` ranges for attractions, dining, transportation and optional spending to revise the trip estimate; the summary recalculates automatically.
- Google Maps directions are generated from the home base and itinerary waypoints. The New Year's Eve plan uses public transport, and departure ends at Melbourne Airport.

The detailed activity times, venue for the wildlife park, some gathering venues and cost ranges are provisional because the supplied brief only included the overview. Review these before making reservations. Keep home addresses, flight references, children's names and contact details out of this public site.

## Custom domain

`CNAME` currently contains `melbourne.koungasolutions.co.nz`. To use a different custom domain, change that file and configure matching DNS records. To return to the repository URL, remove `CNAME`; the workflow will then build for the repository subdirectory automatically. Search crawlers are discouraged through `noindex` metadata and `robots.txt`, which are not access controls.
