# Third-party notices

## HumanForge

- Project: https://github.com/abdulrehman043/humanforge
- Revision: b629cbc9106f0565c909c4fa15cd91e5c98b38cf
- Code license: MIT (see the upstream LICENSE file).

The app does not claim ownership of HumanForge's runtime.

## Human model assets

The avatar assets are served from the same pinned HumanForge revision through jsDelivr. HumanForge documents the assets in assets/human as CC0 1.0:

- Base mesh, targets, rig, weights and expression units: MPFB2.
- System skins, eyes, brows, lashes, teeth, hairstyles, outfits, shoes and hats: MakeHuman system assets.
- Selected community hair and clothing packs: CC0 variants only.

Full asset provenance and per-item source references:
https://github.com/abdulrehman043/humanforge/blob/main/LICENSE.ASSETS.md

## MediaPipe Face Landmarker

- Runtime package: @mediapipe/tasks-vision 1.1.1.
- Package source and license: https://github.com/google-ai-edge/mediapipe
- Face Landmarker task model source: https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
- WASM runtime files are copied from the installed package into the local build output.

The app downloads the model once during the build/preparation step and serves it from its own public/models directory. User photographs are processed in the browser and are not uploaded to Google or to the app server. Review upstream package and model terms before redistributing this project outside its current prototype scope.
