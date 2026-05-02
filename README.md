# RKS Properties - Vacant Land Deal Finder

A clean, mobile-first Next.js + TypeScript dashboard for evaluating **vacant land flips** with fake local seed data.

## Features

- Home page with app overview
- Deals dashboard with filters and sorting
- Parcel detail page
- Reusable UI components:
  - `DealCard`
  - `RiskBadge`
  - `ScoreBadge`
- Deal utilities for:
  - net profit calculation
  - max offer calculation
  - weighted score calculation
- 10 fake vacant land records seeded for North Florida (`src/data/properties.json`)

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Local JSON data

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run dev server:
   ```bash
   npm run dev
   ```
3. Open:
   ```
   http://localhost:3000
   ```

## Scoring Weights

- Profit potential: 40 points
- Title risk: 25 points
- Buildability/access: 20 points
- Resale demand: 15 points

## Disclaimer

This app uses fake seed data and estimated calculations only.
Profit, title quality, and buildability must be independently verified with county records, surveyors, and a licensed title company.
