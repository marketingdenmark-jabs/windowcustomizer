# Sparvinduer 3D Window & Door Configurator

A catalog-driven 3D configurator for Sparvinduer windows and doors. The UI is generated from product data (categories, templates, presets, and rules) instead of hardcoded models.

## Highlights
- Real-time 3D model updates with PBR materials, lighting, and shadows
- Category → Preset → Stepper flow matching real assortment journeys
- Parametric templates (windows + doors) and data-driven presets
- Rule-based constraints and validation
- Save, load, copy, and export configuration JSON
- Screenshot export for product renders

## Tech Stack
- React + Vite
- Three.js via React Three Fiber + Drei

## Setup
```bash
cd /Users/ChristianPedersen/Documents/window-customizer
npm install
npm run dev
```

## Project Structure
- `src/catalog/catalog.js` — categories + presets
- `src/catalog/templates.js` — parametric template definitions
- `src/catalog/options.js` — material, glass, hardware options
- `src/catalog/steps.js` — UI step definitions and flows
- `src/rules/validate.js` — rules and constraint validation
- `src/state/config.js` — configuration creation, merging, sanitization
- `src/components/CategoryGrid.jsx` — category selection tiles
- `src/components/PresetGrid.jsx` — preset selection tiles
- `src/components/Stepper.jsx` — stepper layout
- `src/components/ControlRenderer.jsx` — schema-driven controls
- `src/three/ProductScene.jsx` — canvas + lighting
- `src/three/ProductModel.jsx` — modular geometry renderer
- `src/styles.css` — UI styling

## Notes
- Templates are reusable; presets are only data.
- The 3D model uses columns/rows to generate fag/ruder/muntins procedurally.
- Opening behavior (side-hung, top-hung, tilt/turn, sliding, lift-slide) is tied to template rules.
