# CodeSathi

CodeSathi is a Next.js and TypeScript learning app with course-specific URLs, interactive lesson previews, and a Gemini-powered Jarvis English tutor.

## Run locally

1. Install Node.js 24 or newer and run `npm ci`.
2. Copy `.env.example` to `.env`.
3. Add a Google Gemini API key to `GEMINI_API_KEY` to enable Jarvis.
4. Start the app with `npm run dev`. For OTP login, start the auth service in another terminal with `npm run dev:auth`.

Open `http://localhost:3000`. Selecting a course opens its `/courses/<course>` route. The tutor needs a Gemini API key; microphone access requires permission and a secure context (HTTPS or localhost).

## Run with Docker

Set `GEMINI_API_KEY` in `.env`, then run:

```sh
docker compose up --build
```

The Next.js app is available at `http://localhost:3000`; the auth service and its SQLite data run in a separate container with a persistent Docker volume. MSG91 OTP login stays disabled until its credentials are configured.

## Verify

```sh
npm run typecheck
npm run test:auth
npm run build
```
