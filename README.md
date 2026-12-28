# Ashritha Group — Corporate Brand Showcase Website

A frontend-only corporate brand showcase uniting **Ashritha Supermarket** and **Ashritha Chit Funds** into a single codebase with a persistent floating **Unified Business Dock** and **independent visual identities** for each business.

## Key Features
- **Unified Business Dock**: Always-accessible floating pill dock to switch smoothly between *Ashritha Supermarket* and *Ashritha Chit Funds* across desktop, tablet, and mobile.
- **Independent Visual Identities**:
  - **Ashritha Supermarket** — Warm Linen (`#FBF9F4`), Deep Botanical Emerald (`#123524`), Harvest Terracotta (`#C86D3B`), and `Playfair Display`.
  - **Ashritha Chit Funds** — Crisp Alabaster (`#F7F8FA`), Executive Midnight Navy (`#0F1C2E`), Burnished Champagne Gold (`#B89352`), and `Cormorant Garamond`.
- **Ashritha Supermarket Showcase**: Hero, About, Brand Story / Mission / Vision, Interiors & Infrastructure, In-Store Experience, Quality & Customer Commitment, Photo Gallery (with lightbox preview), and Store Locations & Contact Info.
- **Ashritha Chit Funds Showcase**: Hero, About, Brand Story / Mission / Vision, Overview of Chit Fund Services, How Chit Funds Work, Company Values & Commitment, Office & Infrastructure Showcase, and Branch Locations & Contact Info.

## Scope Compliance
Strictly built as a brand showcase with **no** product catalogues, **no** search/filtering, **no** e-commerce, **no** financial calculators/comparisons, **no** online registrations/payments, **no** login/dashboards, **no** contact submission forms, and **no** backend/database/APIs. Placeholder information is clearly labeled wherever verified corporate data is unavailable.

## Data Files (Local Dummy JSON)
- `src/data/group.json`
- `src/data/supermarket.json`
- `src/data/chitFunds.json`

## Tech Stack
- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- `lucide-react`

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
Includes `.github/workflows/deploy.yml` and relative asset paths (`base: './'`) for automatic GitHub Pages deployment on pushes to `main`.
