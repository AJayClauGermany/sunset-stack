---
name: Snowpack
category: Build tools
status: Retired
summary: Frontend build tool that served native ES modules unbundled during development.
packages: [snowpack, "@snowpack/*"]
registry: npm
firstRelease: "2019-11-09"
lastRelease: "2021-08-26"
lastVersion: 3.8.8
sunset: "2022-04-20"
notice: Snowpack is no longer actively maintained and is not recommended for new projects.
source: https://github.com/FredKSchott/snowpack#readme
successors: [vite, esbuild, parcel]
---
Snowpack skipped the bundle. During development it built each file once, cached it, and let the browser's own module loader do the rest. Bundling became an optional step for production.

## Why it ended

Vite arrived with the same unbundled idea and a production build included. SvelteKit began on Snowpack and moved to Vite before its public beta. The Snowpack team turned to Astro, which also builds with Vite.

## Moving on

- `mount` entries become Vite's `root` and `publicDir`.
- `@snowpack/plugin-*` packages have Vite counterparts, often from the framework's own team.
- `import.meta.hot` carries over, though the accept callback signature differs.
- `import.meta.env.SNOWPACK_PUBLIC_*` variables become `VITE_*`.
