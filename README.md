> **Prototype on sample data.** All figures, charts and predictions in this dashboard use sample data to demonstrate the concept. They do not describe real conservancies or real wildlife.

# Conservation Intelligence Dashboard

A modern conservation-tech dashboard for wildlife conservancies in Kenya. It demonstrates executive KPIs, geospatial intelligence, ranger operations, tourism analytics, climate monitoring, machine learning predictions, and a data engineering pipeline.

## Run Locally

```bash
npm install
npm run dev
```

Local URL:

```text
http://127.0.0.1:5173
```

## Build For Production

```bash
npm run build
```

The production website is generated in:

```text
dist/
```

## Deploy To Vercel

1. Push this project to GitHub.
2. Open Vercel and create a new project from the GitHub repository.
3. Use these settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Deploy To Netlify

1. Push this project to GitHub and connect it to Netlify, or drag and drop the `dist` folder into Netlify Drop.
2. Use these settings if connecting from GitHub:
   - Build command: `npm run build`
   - Publish directory: `dist`

## Data Upgrade Path

The current prototype uses realistic sample data inside the React app. To make it production-grade, connect it to:

- PostgreSQL/PostGIS
- Python/FastAPI
- Pandas/GeoPandas ETL jobs
- Ranger GPS logs
- Excel or CSV uploads
- Camera trap records
- Tourism booking records
- Weather and satellite APIs
- ML prediction outputs
