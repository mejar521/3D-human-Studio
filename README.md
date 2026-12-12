# 3D-human-Studio
A responsive browser prototype for uploading reference photos, previewing a sample 3D scene, and exporting a local GLB demo asset.

## Important
This starter is a **UI + 3D viewer prototype**, not an AI reconstruction engine. The demo GLB is a simple procedural placeholder. Real photo-to-human reconstruction requires a compatible 3D-generation service/API or a locally run reconstruction pipeline. Do not expose API keys in browser JavaScript.

## Run locally
1. Unzip the project.
2. Open `index.html` in a modern browser, or serve the folder with any static web host.
3. On iPad, upload the folder to a static hosting provider or use a local development server accessible from Safari.
4. Use **Load demo model** to view the included GLB.

## Deploy as a public prototype
Upload the project folder to a static hosting service (for example, GitHub Pages or another static host). The site is responsive for iPad Safari, Android browsers, and desktop.

## Replace the demo with a real AI API later
Implement a backend endpoint such as `POST /api/jobs`:
- Accept validated image uploads.
- Store uploads privately and delete them according to a clear retention policy.
- Call the 3D-generation provider from the server only.
- Return a job ID and poll `GET /api/jobs/{id}`.
- When complete, return a signed download URL for GLB/OBJ/FBX.
Never put provider API keys in `app.js` or public hosting environment variables.

## File structure
- `index.html` — app interface
- `styles.css` — responsive styling
- `app.js` — upload preview, demo viewer, export UI
- `assets/demo-human.glb` — generated low-detail demo placeholder
