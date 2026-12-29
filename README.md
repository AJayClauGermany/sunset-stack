# Sunset Stack

The Sunset Almanac is a directory of retired developer tools and the successors their maintainers named. It is built entirely with retired developer tools, and exists as a **baseline for testing stack migrations**.

| Job | Tool | Final version | Called time | Successors it names |
| --- | --- | --- | --- | --- |
| Packaging | [Snowpack](https://github.com/FredKSchott/snowpack#readme) | 3.8.8 | Apr 2022 | Vite, esbuild, Parcel |
| Framework | [Sapper](https://github.com/sveltejs/sapper#readme) | 0.29.3 | Nov 2020 | SvelteKit |
| Styling | [Windi CSS](https://windicss.org/posts/sunsetting.html) | 3.5.6 | Apr 2023 | UnoCSS, Tailwind CSS |
| Search | [Stork](https://github.com/jameslittle230/stork/discussions/360) | 1.6.0 | Jun 2023 | Pagefind, Tinysearch, Lunr, Fuse.js, MiniSearch |
| Content editing | [Netlify CMS](https://www.netlify.com/blog/netlify-cms-to-become-decap-cms/) | 2.10.192 | Feb 2023 | Decap CMS |
| Svelte linting | [eslint-plugin-svelte3](https://github.com/sveltejs/eslint-plugin-svelte3#readme) | 4.0.0 | Apr 2023 | eslint-plugin-svelte |
| Minifying | [rollup-plugin-terser](https://www.npmjs.com/package/rollup-plugin-terser) | 7.0.2 | Undated | @rollup/plugin-terser |
| Dates | [Moment.js](https://momentjs.com/news/) | 2.29.3 | Sep 2020, maintenance mode | Luxon, Day.js, Temporal |

Moment.js is the exception: it is maintained, but closed to new features.

Do not upgrade dependencies here. `.npmrc` resolves everything as of 1 July 2022. [docs/STACK.md](docs/STACK.md) explains why, and covers how the pieces fit and what bites.

## Run it

You need Node 16 (`nvm install`) and `curl`.

```bash
npm ci
```

```bash
npm run dev
```

The site is on http://localhost:3000. The first run downloads a pinned, checksummed Stork 1.6.0 binary into `.stork/`. There is no Windows build, so use WSL there.

| Command | Does |
| --- | --- |
| `npm run build` then `npm start` | Production build and server |
| `npm test` | Browser tests against the production build (build first) |
| `npm run cms` | Lets the editor at http://localhost:3000/admin/ save into `content/`, with `npm run dev` running alongside |
| `npm run lint` | ESLint over the app, components and islands |
| `npm run check` | Type-checks the island modules |
| `npm run workbench` | Islands alone on port 8080, with `npm run dev` running alongside |

## Judge a migration

The tests in `e2e/` only look at the site from outside, so they can run unchanged against a rebuild:

```bash
BASE_URL=http://localhost:5173 npm test
```

`npx playwright install chromium` fetches the matching browser. To use one you already have, set `CHROMIUM_PATH`.

## Layout

```
content/       Tools and guides in Markdown, successors in JSON
src/           Sapper app: routes, components, server (Rollup build)
islands/       Search palette and package check (Snowpack build)
workbench/     Development page for the islands
scripts/       Finds the Stork binary and builds the search index
static/admin/  Netlify CMS page and configuration
static/stork/  Vendored Stork browser runtime
e2e/           Behaviour tests
```
