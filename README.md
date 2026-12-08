# Pannor

Frontend demonstration website built with React and Vite.

## Development

Use Node.js 24. Run `npm ci`, then `npm start` (port 3000).
Run `npm run build` to generate the static site in `build/`.
Run `npm run preview` to preview that output and `npm test` for build smoke checks.

Netlify builds with `npm run build` and publishes `build/`.
The SPA fallback is in `public/_redirects`.
Authentication is simulated; this is not a real customer account system.
