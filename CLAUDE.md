# freespeech-web

React SPA port of FreeSpeech AAC — replaces the SvelteKit web app ([github.com/merkie/freespeech](https://github.com/merkie/freespeech)). The old app is the UX spec: when in doubt about behavior, layout, or styling, check it and match it. `freespeech-native` ([github.com/merkie/freespeech-native](https://github.com/merkie/freespeech-native)) is the React reference for patterns and shares this app's API surface.

## Stack

- Vite 7 + React 19 + TypeScript + Tailwind CSS 4, react-router v7 (library mode, `BrowserRouter`), zustand for state
- Pure SPA — no SSR, no server. Builds to static files (`npm run build` → `dist/`)
- No backend of its own — talks to the FreeSpeech API at `https://freespeech-api.archers.tools` (`VITE_API_URL` in `.env`). Do not point it at `api.freespeechaac.com`; that domain is a dead Cloudflare origin.
- Media (tile images, thumbnails) served from Cloudflare R2 at `https://media.freespeechaac.com` (`VITE_R2_URL`)

## Layout

- `src/routes/auth/` — login/register (+ email variants), Google OAuth callback (`OAuthGoogle.tsx` handles the native app's `state=app` hand-off to `freespeechaac://auth`)
- `src/routes/app/` — `AppLayout` (auth guard), `dashboard/` (projects list), `board/` (the AAC board at `/app/project/:projectId/:pageId`)
- `src/lib/` — API client (`api/`, mirrors the old app's endpoint modules), `stores.ts` (zustand), `speak.ts` (TTS: ElevenLabs with Web Speech fallback), `types.ts`
- `src/components/` — board components (Tile, TilePage, SentenceBuilder), BottomNavigation, loaders

## Compatibility rules (do not break)

- **Routes must match the old SvelteKit app** (`/login`, `/app/dashboard/projects`, `/app/project/:projectId/:pageId`, `/oauth/google`, ...) — bookmarks and the OAuth redirect URI depend on them.
- **localStorage keys and formats must match the old app** (`token`, `localSettings` JSON, `elevenLabsVoiceId`, `enableThirdPartyVoiceProviders`, `offlineVoiceUri`, `enableSentenceCopyButton`, `enableTileAnimations`) — existing users' sessions and settings must survive the cutover.

## Conventions

- Icons are Bootstrap Icons loaded from CDN in `index.html`, rendered as `<i className="bi bi-..." />` — same set as the old app. Never use emoji for UI glyphs.
- Tailwind class strings are ported verbatim from the Svelte app where possible; keep visual parity over cleverness.
- Svelte transitions map to the CSS keyframe classes in `src/index.css` (`tile-pop`, `fly-in`, `fade-in`).
- Verify with `npx tsc -b` and `npm run build`.

## Port status

Done: auth (email + Google), projects dashboard (list/search), board (tile grid, speak-on-tap, sentence builder, page navigation).
Not yet ported from the Svelte app: tile editing (EditTilePanel, online image search), page/project create-edit-manage modals, OBF/OBZ import, settings pages (voice/behavior), profile page, TOS/privacy static pages, project thumbnail route.

## Running

```bash
npm install
npm run dev
```
