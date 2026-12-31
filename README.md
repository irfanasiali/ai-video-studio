# AI Video Studio — v1.1

A responsive React + Vite workspace for planning AI videos in Chrome.

## Included in v1.1
- Storyboard scene list: add, edit, select, delete scenes
- Prompt editor and per-scene duration
- Visual style and aspect-ratio controls (9:16, 16:9, 1:1)
- Character reference image preview (browser session only)
- Project settings export to JSON
- Provider selector: Kling AI, PixVerse, Google Veo, Runway, Luma, Pika, fal.ai, and Replicate
- Provider-specific integration notes in the UI
- GitHub Pages deployment workflow

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build
```bash
npm run build
```
The production site is generated in `dist/`.

## Deploy to GitHub Pages
1. Create a GitHub repository named `ai-video-studio` and push this project.
2. Open **Settings → Pages → Build and deployment**.
3. Select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on pushes to `main`.

## Important: real video generation
The provider selector is a frontend selection interface; it does not itself connect to provider APIs. Real generation requires a server-side adapter for each provider and valid credentials. Do not put provider API keys in browser code, `.env` files committed to GitHub, or GitHub Pages. Store secrets in a backend host's environment variables. GitHub Pages only hosts static frontend files and cannot run `/api/generate`.

The current Generate button sends a JSON request to `POST /api/generate` (or `VITE_GENERATE_ENDPOINT` if configured). Implement that endpoint on a serverless/backend host and route requests based on the selected `engine`. Provider availability, model names, supported durations, image inputs, and pricing must be checked against each provider's current API documentation before implementing its adapter.

Example request body:
```json
{
  "project": "Project name",
  "engine": "Kling AI",
  "ratio": "9:16",
  "style": "Sinematik realistis",
  "referenceImageName": "optional-file-name.png",
  "scenes": [{"id": 1, "title": "Pembuka", "prompt": "...", "duration": 6}]
}
```

Note: image file bytes are not sent by the current frontend yet; only the selected filename is included. The next backend step must add secure image upload/storage and provider adapters.
