# 3D Avatar Studio

A web-based 3D avatar customization prototype. This milestone adds a local-first face-photo onboarding flow to the editable 3D avatar studio.

## Current photo workflow

- Camera-first live scan: the user grants camera permission once, then the wizard automatically guides and captures five views (front, left/right 45-degree, left/right near-profile).
- MediaPipe runs in VIDEO mode in the browser and waits for a stable face pose, centered framing, usable lighting and sufficient sharpness before each automatic capture.
- The scan advances to the next angle automatically; users do not need to press a shutter button between views.
- If camera access is unavailable, a single front-photo upload remains as a limited fallback for creating an initial face fit.
- Front-photo fitting with HumanForge fitSelfie: face-detail sliders, skin texture/tint and eye color.
- MediaPipe Face Landmarker and its WASM runtime are prepared into public/models and served by this app.
- Original photos are kept in browser IndexedDB only; no photo or video is sent to a server.
- Users can delete locally stored photos from the onboarding screen and resume an incomplete scan later.
- The fitted config is saved with the existing local avatar configuration and can be edited in the 3D studio.

## Important fitting limits

This is an initial face-fitting pipeline, not a promise of an exact digital twin.

- The current HumanForge solver still fits from the front-facing image only. The other four views are captured automatically and stored locally, but are not yet combined into a multi-view geometry solve.
- Hair style/color, beard, fine wrinkles, exact nose profile and other fine identity details are not fully inferred. These still require manual adjustment or a later fitting milestone.
- Body, hand, finger and nail photo-fitting flows are not part of this face milestone.
- Camera quality feedback is advisory. A detected face does not guarantee a precise reconstruction.
- Processing speed depends on the device and browser. GPU is attempted first and CPU is used as a fallback.

## Phase 1 editor features

- Male/female avatar presets
- Hair styles and colors
- Face shape, eyes, brows, nose, lips and mouth controls
- Skin and body customization
- Outfit and shoe options
- 360-degree rotation and zoom
- Focus views for face, left/right hands and individual fingers
- Responsive desktop/mobile interface
- Local save/load of the avatar configuration

## Technology

- React + TypeScript + Vite
- Three.js / WebGL
- HumanForge realistic-human runtime and CC0 MakeHuman-derived assets
- MediaPipe Tasks Vision running locally in the browser
- IndexedDB for local photo storage
- GitHub Actions + GitHub Pages for the public demo

## Local development

Run npm install, then npm run dev. The predev and prebuild scripts prepare the local MediaPipe WASM files and download the Face Landmarker task model into public/models if it is not already present. The first preparation needs an internet connection; photo processing itself runs in the browser.

For production, run npm run build and npm run preview.

See THIRD_PARTY_NOTICES.md for runtime, model and asset attribution. The public demo is considered live only after its published URL has been opened and verified in a browser.
