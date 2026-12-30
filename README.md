# StockPilot

A mobile-responsive inventory operations dashboard for a fictional manufacturing supplier. Live demo: https://stockpilot-siam.vercel.app

## Features
- Inventory valuation, SKU counts, stock-health and category analytics
- Search, status/category filters and sortable inventory
- Add, edit, remove and adjust stock
- Reorder thresholds and out-of-stock alerts
- Local inventory activity history
- CSV exports with spreadsheet formula protection
- Accessible native form dialog, keyboard navigation and responsive design

## Architecture
Vanilla JavaScript ES modules, semantic HTML, modern CSS and a Node.js Vercel serverless function. A shared sample catalog has been seeded in Neon PostgreSQL. GET /api/catalog supports a fixed read-only SQL query when DATABASE_URL is configured; the live deployment retrieves its 12 seeded records from Neon PostgreSQL. The database URL must stay server-side. Demo mutations are deliberately stored only in the visitor's localStorage so visitors cannot affect each other's workspace. Bundled seed data makes the UI usable offline or during backend interruptions. This is an interactive demo, not a production multi-user inventory system.

## Development
- npm install
- npm test
- Set DATABASE_URL in your local environment or Vercel project, never commit credentials.
- Apply db/schema.sql, then db/seed.sql to populate the sample catalog.
- npm run dev (Vercel CLI)

## Deployment
Deploy to Vercel with the Other framework preset; API functions are detected automatically. Configure DATABASE_URL as a sensitive production variable. No paid services are required for the intended demo usage, subject to hosting quotas.

## Data model
Inventory records include SKU primary key, name, category, location, on-hand quantity, reorder threshold, unit cost and unit of measure. Numeric constraints prevent negative quantities and costs. Client validation rejects duplicate SKUs; CSV exports protect formula-leading cells.
