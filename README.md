# Le Tour · Follow the Yellow

A city tracker for the [Tour de France](https://www.letour.fr/) that follows the **maillot jaune** (yellow jersey) through every stage town — with OpenStreetMap integration, French/English support, and an unreasonable amount of French meme energy.

![Tour de France 2026](https://img.shields.io/badge/Tour-2026-yellow?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- **Follow the Yellow** — animated marker tracing the yellow jersey's path from Barcelona to Paris
- **Interactive map** — full 3,320 km route with completed stages in gold and today's stage highlighted
- **City tracker** — every town the maillot jaune has passed through, in order
- **Stage timeline** — all 21 stages plus rest days; click to zoom the map
- **GC standings** — top 10 general classification after each stage
- **OpenStreetMap** — real OSM tiles (OSM France in French), Nominatim place search, reverse geocoding on the yellow marker
- **Bilingual UI** — English and French with localized city names (Barcelone, Tarragone, etc.)
- **French memes** — ALLONS-Y! bursts, Astérix, omelette du fromage, hon hon hon, and more

## Quick Start

**Requirements:** Node.js 18+

```bash
cd le-tour
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Other commands

```bash
npm run build    # production build → dist/
npm run preview  # serve the production build locally
npm run lint     # run Oxlint
```

## Usage

| Action | What happens |
|--------|--------------|
| **Follow the Yellow — ALLONS-Y!** | Animates the maillot jaune along completed stages; triggers an ALLONS-Y! burst |
| **ALLONS-Y!** button | Fires the 10th Doctor shout overlay anytime |
| **Meme chips** (sidebar) | Click Doctor Who, Astérix, etc. for quote bursts |
| **OSM search** | Search towns in France/Spain; map flies to the result |
| **🇫🇷 / 🇬🇧 toggle** | Switch language; preference saved in `localStorage` |
| **Stage list** | Click a stage to focus the map |

## Data

Race data is bundled for the **2026 Tour de France** (113th edition, 4–26 July):

- 21 stages across Spain and France
- Yellow jersey holder and GC top 10 (updated through Stage 3 in the seed data)
- Stage towns with coordinates for map rendering

To simulate a different race day, change the `TODAY` constant in `src/App.tsx`:

```ts
const TODAY = new Date('2026-07-07'); // Stage 4: Carcassonne → Foix
```

Live results are not fetched automatically — update `src/data/race.ts` and stage winners in `src/data/stages.ts` as the race progresses.

## OpenStreetMap

This project uses OpenStreetMap data via:

- **[Leaflet](https://leafletjs.com/)** + **[react-leaflet](https://react-leaflet.js.org/)** for the map
- **[Nominatim](https://nominatim.openstreetmap.org/)** for place search and reverse geocoding
- **OSM standard tiles** (English) and **[OSM France](https://www.openstreetmap.fr/)** tiles (French locale)

Please respect the [Nominatim Usage Policy](https://operations.osmfoundation.org/policies/nominatim/) — avoid heavy automated querying.

## Project Structure

```
src/
├── components/     # UI (map, timeline, memes, search)
├── data/           # Stages, GC standings, meme quotes
├── hooks/          # Follow-the-yellow animation
├── i18n/           # EN/FR translations and city names
├── services/       # OSM / Nominatim API helpers
└── types.ts
```

## Tech Stack

- [Vite](https://vite.dev/) 8
- [React](https://react.dev/) 19 + TypeScript
- [Leaflet](https://leafletjs.com/) / [react-leaflet](https://react-leaflet.js.org/)
- [OpenStreetMap](https://www.openstreetmap.org/)

## License

MIT — see [LICENSE](LICENSE).

## Acknowledgements

- Route and stage data based on the [official 2026 Tour de France route](https://www.letour.fr/en/overall-route)
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- ALLONS-Y! belongs to the BBC / Doctor Who — used here with maximum enthusiasm and zero commercial intent

## Multi-platform (web · iOS · Android · Windows · Mac · Linux)

This app is a **Progressive Web App (PWA)** — installable from the browser on phones and desktops.

| Platform | How |
|----------|-----|
| **Web** | Any modern browser |
| **iOS** | Safari → Share → **Add to Home Screen** |
| **Android** | Chrome → **Install app** / Add to Home screen |
| **Windows / Mac / Linux** | Chrome or Edge → Install from address bar |

```bash
npm start
# → http://localhost:3474
# Use the Network URL on a phone (same Wi‑Fi)
```

Serve over **HTTPS** (or localhost) for install + offline. Core files are cached by `sw.js`.


## Media policy

Ship original / free UI art only. Do not commit scraped site dumps, broadcaster logos, or third-party product images.
