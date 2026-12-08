# ThetaMind — Agent Guide

## Product and critical path

- Landing experience for ThetaMind, a platform for an in-person spiritual community movement.
- Critical path: a visitor understands the idea, can navigate the landing page, and sees a usable mobile layout.

## Work here

- Application root: `landing/`
- Use Node.js 22.x for local checks and deployment, matching CI and the patched tooling dependencies.
- Install: `cd landing && npm install`
- Run: `cd landing && npm run dev` → `http://localhost:3000`
- Lint: `cd landing && npm run lint`
- Typecheck: `cd landing && npx tsc --noEmit`
- Build: `cd landing && npm run build`
- Smoke tests: `cd landing && npm run test:all` (build first). Happy/critical/affected selections use `test:happy`, `test:critical`, and `test:affected`. Tests start an isolated production server and check landing entry points, built assets and 404s. `SMOKE_BASE_URL=https://... npm run test:all` runs the same read-only HTTP checks against an existing server.
- Dependency security: `cd landing && npm run security:check` (blocks moderate or higher audit findings).

## Architecture and boundaries

- The root `render.yaml` deploys the `landing/` Next.js service with its Dockerfile and package configuration.
- Keep the product message and visual hierarchy coherent. Do not expand the landing page into community accounts or application functionality unless requested.
- Never put secrets in source, screenshots, or deployment YAML.

## Functional verification

- Exercise the complete landing page in a real browser at desktop and 375px width.
- Check links, navigation, overflow, images, console errors, and the production build.

## Documentation and ship

- Update the root README when product scope changes and `landing/README.md` when setup changes.
- Render configuration exists; GitHub CI runs the landing dependency audit, lint, typecheck, production build and HTTP smoke suite on PRs and main. Validate Blueprint changes before an authorized deployment.
