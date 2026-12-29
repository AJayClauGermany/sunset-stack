---
name: Sapper
category: Frameworks
status: Retired
summary: Application framework for Svelte with file-based routing and server rendering.
packages: [sapper]
registry: npm
firstRelease: "2017-12-11"
lastRelease: "2021-09-30"
lastVersion: 0.29.3
sunset: "2020-11-05"
notice: Sapper is deprecated in favor of its successor, SvelteKit, which we recommend using instead.
source: https://svelte.dev/blog/whats-the-deal-with-sveltekit
successors: [sveltekit]
---
Sapper gave Svelte routes, server rendering, code splitting and offline support, with the project's file tree as the router. It never reached 1.0. The Svelte team announced a successor instead.

## Why it ended

The November 2020 announcement named two assumptions the team wanted to revisit: that an app must be bundled during development, and that a server-rendered app needs a Node server of its own.

## Moving on

- `preload` in a component's module script becomes `load` in a separate file.
- `src/routes/_layout.svelte` and `_error.svelte` take SvelteKit's names for the same roles.
- `stores()` from `@sapper/app` becomes imports from `$app/stores`.
- `server.js` middleware becomes hooks, and the server itself becomes an adapter.
