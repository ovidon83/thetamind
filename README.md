# thetamind
ThetaMind – Platform for the spiritual community movement

## Release checks

Using Node.js 22.x, from `landing/`, run `npm ci`, `npm run security:check`, `npm run lint`, `npm run typecheck`, `npm run build`, then `npm run test:all`. The Node smoke suite starts a temporary loopback-only production server and checks the landing/join/contact entry points, JavaScript/CSS delivery and unknown-route 404s. `test:happy`, `test:critical` and `test:affected` select the named landing scenarios. To verify an existing deployment without writes, set `SMOKE_BASE_URL` to its origin. These HTTP checks do not execute client JavaScript; inspect desktop/mobile layout, the Tally join modal and contact-form validation in a browser without submitting a message.

GitHub CI applies these checks before an authorized merge to the existing Render service. Next.js stays on the 15.x line. The scoped Next/PostCSS override keeps its nested build dependency patched until upstream lifts its pin. Refresh the lockfile and rerun the full gate before changing that override.
