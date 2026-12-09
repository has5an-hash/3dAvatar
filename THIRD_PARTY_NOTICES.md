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


## Google GNM Head and browser fitting runtime

- Parametric head model: https://github.com/google/GNM — Apache License 2.0.
- Browser forward model and fitting implementation: https://github.com/google/xrblocks/tree/main/samples/avatar_lab/gnm — Apache License 2.0.
- Pinned XR Blocks source revision: `a31379f2977bd7669d968a9deff3322b0af73680`.
- The `FaceFit.js` and `FaceCorrespondence.js` fitting implementation documents its upstream derivation from https://github.com/edualvarado/gnm-webcam-puppet — Apache License 2.0.
- Quantized GNM browser model and UV sidecar: https://github.com/xrblocks/assets-gnm — Apache License 2.0.
- Pinned model-asset revision: `35ab2adcfd38ebc8741b89c8fa96b19e39076cf8`. The build downloads the upstream ~35 MB `gnm_head_web.bin`, prunes it to the first 24 head-identity components (about 2.2 MB), and retains the ~397 KB UV sidecar. The derived file is generated locally by `scripts/prepare-gnm-fit-model.mjs` and is not a new upstream model.
- The Apache 2.0 license text is included at `licenses/Apache-2.0.txt`.

The GNM fitting lab runs landmark detection, identity fitting, mesh generation, and rendering in the user's browser. The user's photo is not uploaded to the GNM asset host or to an application backend.
