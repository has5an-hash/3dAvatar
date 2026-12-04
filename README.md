# 3D Avatar Studio

A web-based 3D avatar customization prototype. Phase 1 focuses on a live, editable avatar; photo-based face fitting and hand-photo fitting are planned for later phases.

## Phase 1 scope

- Male/female avatar presets
- Hair styles and colors
- Face shape, eyes, brows, nose, lips and mouth controls
- Skin and body customization
- Outfit and shoe options
- 360-degree rotation and zoom
- Focus views for face, left/right hands and individual fingers
- Responsive desktop/mobile interface
- Local save/load of the avatar configuration

## Planned phases

1. **Interactive 3D avatar editor** — the current milestone.
2. **Face photo fitting** — use a user's face photo as a fitting reference, with clear limits and local-first processing.
3. **Hand photo fitting** — fit hand proportions and appearance from photos; then expand nail customization.
4. **Commerce integrations** — virtual try-on, beauty services, bookings and shop integrations.

## Technology

- React + TypeScript + Vite
- Three.js / WebGL
- HumanForge realistic-human runtime and CC0 MakeHuman-derived assets
- GitHub Actions + GitHub Pages for the public demo

## Third-party assets and notices

The 3D human runtime is provided by [HumanForge](https://github.com/abdulrehman043/humanforge) (MIT code license). Its MakeHuman/MPFB2-derived human model assets are documented by that project as CC0; see [HumanForge asset-license notes](https://github.com/abdulrehman043/humanforge/blob/main/LICENSE.ASSETS.md). The app will keep third-party notices and source references visible in this repository. Asset delivery is pinned to a specific upstream commit rather than a moving branch.

## Status

The repository was empty when the prototype work began. This README records the agreed scope; implementation and browser testing are tracked in the phase-one branch. The demo is not considered ready until the GitHub Actions build and live page are verified.
