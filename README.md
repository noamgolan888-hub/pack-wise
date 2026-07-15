# PackWise — Smart Pack & Travel Planner

Pack smart. Travel light.

PackWise generates a tailored packing checklist from your destination, trip length, and trip type (Adventure/Camping, Urban/City Break, Tropical/Beach, or Cold Weather), then lets you check items off as you pack — watch them move smoothly from **Items to Pack** into **Packed Items**, with a live progress bar. Add your own custom items, adjust quantities, and your trip is saved automatically so it's still there next time you open the app.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Lucide React icons
- Framer Motion
- `localStorage` persistence (no backend)

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build locally
```

## Deployment

Pushing to `main` automatically builds and deploys the app to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.
