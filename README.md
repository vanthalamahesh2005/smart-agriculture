# AgriTech AI – Smart Agriculture Platform

A responsive React frontend for an AI-powered farming assistant, designed for individual farmers. Includes English/Telugu interface, dashboard, crops, weather demo, soil health, irrigation simulator, AI assistant demo, disease image upload preview, market prices, schemes, notifications and profile.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/   Reusable sidebar, header, stat cards
  data/         Demo data and translations
  pages/        Dashboard and feature pages
  App.jsx       Navigation and application state
  main.jsx      React entry point
  styles.css    Responsive styling
```

## Important demo limitations
- Weather and market information are sample data, not live feeds.
- AI assistant responses are demo guidance, not a connected AI service.
- Disease image upload only previews the image; it does not diagnose a disease.
- Soil readings are sample values; real monitoring needs compatible IoT sensors.
- Irrigation controls are simulations and do not operate a physical pump.
- Government scheme details should be verified with official government sources before applying.

## Next integrations
Connect a backend/API for authentication, farmer profiles, live weather, verified market prices, AI services, IoT sensors and secure irrigation hardware controls. Never expose API keys in frontend code.
