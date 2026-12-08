# Pannor

Frontend demonstration website built with React and Vite.

## Development

Use Node.js 24. Run `npm ci`, then `npm start` (port 3000).
Run `npm run build` to generate the static site in `build/`.
Run `npm run preview` to preview that output and `npm test` for build smoke checks.

Netlify builds with `npm run build` and publishes `build/`.
The SPA fallback is in `public/_redirects`.
Authentication is simulated; this is not a real customer account system.

## Project structure

Pages compose sections and shared components rather than owning their markup and styling. Keep page-specific sections in a folder named for the page, shared layout and controls in `src/components/reusable`, and illustrations in `src/components/illustrations`. Keep static images with related assets in `src/img`. Prefer scoped CSS modules for new components, and reuse the existing typography and brand colors. Add abstractions when there is a clear shared purpose; avoid duplicating UI or introducing dependencies for simple presentation.

## Visual direction

Use typography, composition, photography and whitespace for hierarchy. Avoid decorative eyebrows, short lines before headings, gratuitous badges and generic interface illustrations. Use the editorial illustration collection for large visual placements; keep functional icons distinct. The editorial artwork uses optimized WebP images to preserve its shading and detail. The dark illustrations have an intentional background and should be placed on a matching dark surface.
