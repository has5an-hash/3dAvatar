# Architecture and cost plan

## Target architecture

The project should keep expensive image and geometry work on the user's device. The central server must not run face reconstruction or GPU inference.

1. **Frontend / PWA:** React, TypeScript, Three.js, delivered as static files through a CDN.
2. **Face landmarks:** MediaPipe Tasks Vision in the browser (WebAssembly, GPU delegate when available, CPU fallback).
3. **Head geometry:** Google GNM Head v3, evaluated by the typed-array JavaScript runtime in the browser.
4. **Photo fitting:** Differential landmark registration and regularized least-squares identity fitting in the browser. The current lab is a one-frontal-image proof of concept; multi-view fitting remains to be implemented and benchmarked.
5. **Application API:** A small VPS or serverless API for accounts, saved avatar parameters, shop catalog metadata, bookings and order state only.
6. **Asset storage:** Large, immutable model files served from a CDN/object store, not through the application API. User photos remain local by default. If a later feature explicitly needs cloud storage, use opt-in, short-lived uploads and retention controls.

## Why this can fit a low monthly server budget

The full upstream GNM web model is about 35 MB, but the build now prunes it to a fit-only browser asset of about 2.2 MB by retaining the first 24 head-identity components and removing the unused expression basis. The GNM forward pass, landmark detection, and current identity solve run in the browser. A small server therefore handles ordinary API/database traffic rather than GPU jobs or per-user 3D reconstruction.

The compact GNM fit asset and UV sidecar fit comfortably under Cloudflare Pages' 25 MiB per-file limit. The full 35 MB upstream file is fetched during build only; it is not served to end users. If later phases add the full expression model, high-resolution textures, product media or user-generated files, place those in object storage (for example R2) or another CDN.

Cloudflare R2's published free tier includes 10 GB-month storage, 1 million Class A operations, 10 million Class B operations, and no egress charge. It remains a useful future option for product images, full-resolution assets and user-authorized media. Re-check provider terms and pricing before production deployment.

As a current market example, Iranian VPS listings include 2 GB RAM / 2 vCPU plans around 540,000 to 780,000 toman per month. That is a plausible starting budget for a lightweight API and database only, not for image inference, video transcoding, storing all user photos, or an unlimited number of simultaneous users.

## Capacity is not a fixed user count

A claim such as "many users" must be measured, not guessed. Actual capacity depends on:
- simultaneous API requests and database connections;
- saved-avatar write/read frequency and payload size;
- catalog and product image traffic;
- login/OTP provider costs and rate limits;
- whether photos or generated assets are uploaded;
- monthly bandwidth and backup retention.

Before launch, run load tests against the selected VPS and database with realistic API payloads. Track p50/p95 latency, error rate, CPU, RAM, database connections, bandwidth, and cost. Scale the API tier only when those measurements require it.

## Performance guardrails

- Load the GNM model only when the user enters the fitting flow.
- Pin immutable model and WASM asset revisions.
- Cache static model assets in the browser and CDN.
- Run fitting in a Web Worker if profiling shows main-thread stalls.
- Use a compact fit-only model for low-memory devices if it passes quality tests.
- Detect low-memory / unsupported WebGL devices and offer a graceful fallback.
- Never send raw camera frames to the application API by default.

## Current prototype limits

- The GNM lab uses a frontal still image and 24 leading identity components.
- The five-view camera scan is stored locally but is not yet jointly optimized.
- Photo-to-UV texture baking, hair reconstruction, and body/hand reconstruction are not implemented.
- No production user-count guarantee is made until a load test is run.
