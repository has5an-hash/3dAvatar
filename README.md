# 3D Avatar Studio

A web-based 3D avatar customization prototype. Phase 1 focuses on a live, editable avatar; photo-based face fitting and hand-photo fitting are planned for later phases.

## Current development

The working implementation is on the **phase-1-avatar-studio** branch: https://github.com/has5an-hash/3dAvatar/tree/phase-1-avatar-studio

It includes a Persian React/Three.js editor, male/female presets, appearance controls, 360-degree rotation, zoom and close-up camera targets for hands and individual fingers.

The latest successful GitHub Actions build publishes the generated static files to the **gh-pages** branch.

## Live demo activation

The connected GitHub integration can push the generated site but cannot change the repository's Pages administration setting. To activate the public demo once:

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **gh-pages** and folder **/(root)**, then save.

The intended demo address is:

https://has5an-hash.github.io/3dAvatar/

The address is live only after that setting is saved and GitHub finishes publishing.

## Planned phases

1. **Interactive 3D avatar editor** — current milestone.
2. **Face photo fitting** — photo-guided facial fitting and texture work, with clear accuracy limits and local-first processing.
3. **Hand photo fitting** — fit hand proportions and appearance from photos, then expand nail customization.
4. **Commerce integrations** — virtual try-on, beauty services, bookings and shop integrations.

## Technology

- React + TypeScript + Vite
- Three.js / WebGL
- HumanForge realistic-human runtime and CC0 MakeHuman-derived assets
- GitHub Actions + GitHub Pages

## Third-party assets and notices

The 3D human runtime is provided by [HumanForge](https://github.com/abdulrehman043/humanforge) (MIT code license). Its MakeHuman/MPFB2-derived human model assets are documented by that project as CC0 1.0; see [HumanForge asset-license notes](https://github.com/abdulrehman043/humanforge/blob/main/LICENSE.ASSETS.md). The implementation pins a specific upstream commit and keeps third-party notices in the working branch.

The app is a prototype; unimplemented features are not represented as complete.
