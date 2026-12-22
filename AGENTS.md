# AGENTS.md — working notes for this repository

SahebiWeb — The Digital Experience: a Persian (fa-IR, RTL) immersive portfolio for
Amir Emad Sahebi. React 18 + Vite + TypeScript, react-three-fiber for the gallery,
a tiny dependency-free Node API for contact submissions.

## Run

```bash
docker compose -f docker-compose.base44.yml up -d      # web :3000, api :4000 (internal)
docker compose -f docker-compose.base44.yml logs -f web
docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit   # typecheck
```

`web` runs `vite` from the bind-mounted source (live reload); `node_modules` lives in the
named volume `web_node_modules` and is installed on container start. The API is proxied at
`/api` by Vite, so the browser only ever talks to port 3000 (single origin).

## Non-obvious things

- **Vite host allowlist.** Vite ≥ 5.4.12 rejects requests whose `Host` header is unknown.
  The preview proxy forwards `3000-<BASE44_PUBLIC_HOST_SUFFIX>` as the Host, so
  `vite.config.ts` appends `.${BASE44_PUBLIC_HOST_SUFFIX}` and `.${BASE44_SANDBOX_HOST_DOMAIN}`
  to `server.allowedHosts` **only** when `BASE44_PREVIEW_MODE === '1'`. File watching switches to
  polling and HMR is pinned to port 443 in that mode. With the flag unset nothing changes.
- **Exhibit screens are DOM, not textures.** `sahebiweb.ir` does not send
  `Access-Control-Allow-Origin`, so WebGL textures from those URLs would taint. Instead
  `ScreenProjector` (inside the canvas) projects each slate's world position to screen space and
  `ExhibitOverlays` (plain DOM above the canvas) applies the matching transform every frame.
  Exhibits hang on the side walls (`rotationY = ±π/2`), so the projector fits a
  `matrix3d` homography to the four projected corners instead of a plain scale + offset.
- **Images fall back, they never get replaced.** `AssetImage` tries the owner's original URL,
  then `public/assets/uploads/<name>.webp`, then an explicit designed placeholder. The host is
  reachable from browsers but not from the sandbox, so local runs show placeholders while the
  preview shows the real screenshots.
- **Contact submissions** are appended to `submissions.jsonl` in the `api_data` volume with mode
  `0600`; there is no read endpoint. To check the count without printing personal data:
  `docker compose -f docker-compose.base44.yml exec -T api sh -c 'wc -l /data/submissions.jsonl'`.
  Rate limit: 5 per IP per 10 minutes; a filled `company` honeypot field is silently discarded.
- **Content is data, not markup.** Every project lives in `src/data/projects.ts`
  (`imageUrl` values are the owner's originals — do not edit them), copy in
  `src/data/content.ts`, brand/contact in `src/data/brand.ts`. Contact channels are `null`
  until the owner supplies them and are hidden automatically.

## Routes

`/` immersive gallery · `/about/` · `/portfolio/` (filters via `?type=`) ·
`/portfolio/:slug/` · `/services/` · `/contact/` · anything else → Persian 404.

## Verify a change

1. `npx tsc --noEmit` in the `web` container.
2. Load `/`, scroll into a room, confirm slates line up with their bezels.
3. Hover a slate (screenshot scrolls) and click it (detail dialog, Escape closes).
4. Visit the standard routes; `POST /api/contact` returns `201` with a valid body.
