# Digital Energy Footprint Calculator

A production-ready MVP for estimating daily electricity use, cost, carbon emissions, category breakdowns, and practical equivalencies from common technology activities.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- React Hook Form and Zod
- Browser `localStorage` for calculation history
- JSON energy factor database

This MVP intentionally does not use PostgreSQL or Prisma. Energy factors live in `src/config/energy-factors.json`, and saved calculations stay in the user's browser.

## Features

- Daily usage form for computers, devices, streaming, gaming, AI, microwave use, and other electronics
- Configurable energy factors, electricity rate, emissions factor, and equivalency constants
- Results dashboard with Wh, kWh, electricity cost, CO2e emissions, and EV-mile equivalent
- Interactive category contribution chart
- Real-world comparisons for smartphone charges, LED bulb hours, microwave runtime, EV miles, and tree offsets
- Local calculation history page
- Dark mode
- CSV export
- PDF export
- Shareable URL containing only calculator inputs
- API routes for calculator and energy factor config
- Unit tests for the calculation engine

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
npm run test     # Run Vitest unit tests
```

## Configuration

Edit `src/config/energy-factors.json` to adjust:

- `settings.electricityRateUsdPerKwh`
- `settings.emissionsKgCo2ePerKwh`
- `equivalencies`
- `activities`

Each activity has:

```json
{
  "key": "laptopHours",
  "label": "Laptop use",
  "unit": "hours",
  "category": "COMPUTING",
  "whPerUnit": 55,
  "description": "Typical mixed-use laptop power draw."
}
```

The calculator multiplies `amount * whPerUnit`, then aggregates totals and category percentages.

## Project Structure

```text
src/
  app/
    api/calculate/route.ts
    api/factors/route.ts
    history/page.tsx
    page.tsx
  components/
    breakdown-chart.tsx
    calculator-app.tsx
    footprint-form.tsx
    history-page.tsx
    results-dashboard.tsx
    theme-provider.tsx
    theme-toggle.tsx
    ui.tsx
  config/
    energy-factors.json
  lib/
    calculator.ts
    calculator.test.ts
    export.ts
    format.ts
    share.ts
    storage.ts
    utils.ts
  types/
    energy.ts
```

## Deployment

The app can deploy to Vercel, Netlify, or any Node-compatible Next.js host. No database provisioning is required for the MVP.

## Notes on Estimates

The included values are configurable planning estimates, not metered measurements. Actual electricity use varies by device model, charger efficiency, display brightness, workload, grid region, and service provider infrastructure.
