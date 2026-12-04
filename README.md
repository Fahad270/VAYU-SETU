# VAYUSETU

VAYUSETU is a clickable product prototype for air-quality monitoring, analysis and citizen communication. It contains two connected portals:

- **Government portal** — monitoring, hotspots, forecasts, source-context, recommendations, action tracking, sensor quality, citizen-report review, regional movement and city progress.
- **Citizen portal** — personal air summary, air-quality map, forecast, health guidance, local alerts, pollution reporting, community reports, saved locations, personalisation and official advisories.

The interface is populated with consistent Mumbai / Maharashtra demonstration data. It is a **prototype only**: values are synthetic, no live monitoring or trained forecasting model is connected, and nothing is an official government record or communication.

## Tech stack

- React 19 + Vite 8
- React Router 7
- Tailwind CSS 4
- Recharts
- Leaflet + OpenStreetMap, with a built-in schematic map fallback
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173/`).

## Build

```bash
npm run build
npm run preview
```

## Lint

```bash
npm run lint
```

## Project structure

```text
src/
  components/    layout, UI, charts, maps and shared page components
  config/        portal navigation
  context/       saved locations, profile and notification state
  data/          demonstration data and research background content
  pages/         11 government pages and 10 citizen pages
  utils/         shared helpers
```

## Demo-data notice

All station readings, AQI values, hotspots, forecasts, advisories, reports, actions and progress figures are synthetic demonstration content. The prototype does not claim confirmed source attribution, live sensor access, a trained ML model or real government intervention. Saved places, profile preferences and demo form submissions stay in the browser.
