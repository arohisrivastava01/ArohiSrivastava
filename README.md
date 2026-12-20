# Arohi Srivastava — Software Developer Portfolio

A full-stack personal portfolio built with React, Vite, Node.js, Express, Gemini, and Nodemailer.

## Portfolio Highlights

- High-contrast blue-and-white responsive interface
- Live public GitHub repository integration
- Gemini-powered portfolio assistant
- Working email contact form

## Folder Structure

```text
/
├── client/   # React + Vite frontend
├── server/   # Express API and integrations
└── README.md
```

## Technology Stack

- Frontend: React, Vite, custom vanilla CSS
- Backend: Node.js, Express, CORS, dotenv
- Integrations: GitHub REST API, Gemini API, Nodemailer

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- A GitHub internet connection
- Optional Gemini and Gmail credentials

## Install

```powershell
npm run install:all
```

## Environment Variables

Copy `server/.env.example` to `server/.env`, then provide the Gemini and Gmail values.

## Run Locally

```powershell
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Production Build

```powershell
npm run build
npm run start --prefix server
```

## API Endpoints

- `GET /api/health`
- `GET /api/github/projects`
- `POST /api/ai/chat`
- `POST /api/contact`

## GitHub Projects

The backend fetches public, non-fork, non-archived repositories with a GitHub `User-Agent`. Set `GITHUB_TOKEN` in `server/.env` to increase the API limit.

Repository results use memory and disk-backed caches for stale-while-revalidate behavior. If both live GitHub and cache data fail, the server serves a curated snapshot and identifies `source: "fallback"` in the API response.

Vite proxies `/api` to `http://localhost:5000` during local development.

## AI Assistant

The chat is grounded in Arohi's profile, education, internship, skills, and live repository summary. It requires `GEMINI_API_KEY`.

## Contact Email

Configure `EMAIL_USER` and `EMAIL_PASS` with a Gmail app password. Messages are delivered to `CONTACT_RECEIVER`.

## Brand Assets

The portfolio uses only the exact attached `brand-logo.png` image across the navbar, footer, hero, and chat widget.

The source image is stored at `client/public/brand-logo.png` and mirrored at `client/src/assets/brand-logo.png`. The favicon, Apple touch icon, PWA manifest, and social metadata reference the cache-busted PNG asset. No SVG or hand-coded monogram logo is used.

## Interface Behavior

The portfolio includes smooth navigation, active section highlighting, reveal animations, responsive breakpoints, skeleton states, and touch-device-safe cursor behavior.

## Accessibility

The interface provides keyboard focus indicators, a skip link, semantic landmarks, active navigation state, reduced-motion support, and polite form announcements.

## Git Workflow

Development is recorded in atomic Conventional Commits. Push the completed `main` branch with:

```powershell
git push -u origin main
```

## Verification

Run `npm run build` before deployment and verify the health endpoint at `http://localhost:5000/api/health`.

With the API running, verify both server endpoints:

```powershell
npm run verify:api
```

The live projects endpoint should return HTTP 200 with the normalized repository list and a `source` field.