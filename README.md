# Irfan Creative v1.5 — AI Story Writer

Irfan Creative is a Flow-first AI film pre-production workspace. Version 1.5 adds an AI Story Writer backed by a private Node.js server and the OpenAI Responses API.

## Requirements
- Node.js 20 or newer
- An OpenAI API key with API billing enabled

## Run locally
1. Extract this project.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Put your key in `.env` as `OPENAI_API_KEY=...`. Never commit `.env` to GitHub.
6. Run `npm run dev`.
7. Open `http://localhost:5173/`.

The dev command starts Vite and the private API server together. The API key is read only by `server.js`; it is never sent to the browser.

## Important deployment note
GitHub Pages can host the static frontend only. It cannot run `server.js`. To use AI Story Writer online, deploy the Node server to a trusted backend host (for example Render, Railway, or another Node-compatible host), set `OPENAI_API_KEY` as a server-side secret there, and configure the frontend API URL/proxy for that deployment. Do not put API keys in frontend code, Vite `VITE_` variables, or a public GitHub repository.

OpenAI API usage is billed separately from ChatGPT subscriptions. Check API billing and usage limits before testing.

## Current scope
- AI Story Writer: title options, logline, story bible, character profiles and image prompts, story structure, scene sequence outline, dialogue samples, cinematography, audio direction, continuity guide and production checklist.
- Existing Studio storyboard workspace retained.
- Google Flow remains a handoff destination; this version does not automatically render video inside Flow.
