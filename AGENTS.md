# ThetaMind — Agent Guide

## Product and critical path

- Landing experience for ThetaMind, a platform for an in-person spiritual community movement.
- Critical path: a visitor understands the idea, can navigate the landing page, and sees a usable mobile layout.

## Work here

- Application root: `landing/`
- Install: `cd landing && npm install`
- Run: `cd landing && npm run dev` → `http://localhost:3000`
- Lint: `cd landing && npm run lint`
- Typecheck: `cd landing && npx tsc --noEmit`
- Build: `cd landing && npm run build`
- Automated tests: not configured.

## Architecture and boundaries

- The root `render.yaml` deploys the `landing/` Next.js service with its Dockerfile and package configuration.
- Keep the product message and visual hierarchy coherent. Do not expand the landing page into community accounts or application functionality unless requested.
- Never put secrets in source, screenshots, or deployment YAML.

## Functional verification

- Exercise the complete landing page in a real browser at desktop and 375px width.
- Check links, navigation, overflow, images, console errors, and the production build.

## Documentation and ship

- Update the root README when product scope changes and `landing/README.md` when setup changes.
- Render configuration exists; GitHub CI is not configured. Validate Blueprint changes before an authorized deployment.
