# The stack, and what bites

## Era rule

Every npm dependency resolves as of **1 July 2022**, the day after Windi CSS 3.5.6. At that date all three npm tools were at their final versions. Stork 1.6.0 (January 2023) is not installed from npm and is pinned in `scripts/stork.js`. Node is 16, the LTS release of the time.

The site's content is a June 2023 edition, dated by the last of the four notices.

`npm audit` reports many vulnerabilities. That is part of the baseline.

## How it fits together

```
content/*.md ──> Stork CLI ──────> static/search.st ─┐
islands/*    ──> Snowpack ───────> static/islands/* ─┼─> Sapper (Rollup) ──> __sapper__/build
windi.config.js ─> both builds                       ┘
```

**Snowpack does not bundle the pages.** Sapper accepts only Rollup or webpack, so Rollup is an unavoidable fifth tool. Snowpack packages the two browser-only features, search and the package check, as unbundled ES modules. `src/island.js` imports them by URL at run time.

Build order matters: Sapper's service worker lists everything in `static/`, so the index and islands must exist first.

## What a migration has to deal with

| Area | Here | Note |
| --- | --- | --- |
| Data loading | `preload` with `this.fetch` and `this.error` | Every page with data |
| Endpoints | `*.json.js`, `*.xml.js` taking `(req, res)` | Includes a `POST` that reads the raw stream |
| Session | `sapper.middleware({ session })` | Carries the theme cookie |
| Client API | `stores`, `goto`, `rel="prefetch"`, `sapper:noscroll` | From `@sapper/app` or attributes |
| Links | Relative to `<base href="/">` | Resolve differently once the base tag goes |
| Service worker | `@sapper/service-worker` | Precaches the index, so search works offline |
| Islands | Second Svelte runtime, URL imports, `mount()` contract | Should disappear under one build |
| Windi | Variant groups, `shortcuts`, scoped utilities | Tailwind has no variant groups |
| Search | Index built from Markdown before the site | Pagefind indexes built HTML after it |

## Quirks found while building this

- **Windi, called twice.** `svelte-windicss-preprocess` keeps its state in module variables. A second `windi()` call in one process silently loses the theme and shortcuts.
- **Windi and TypeScript.** Svelte runs every markup preprocessor before any script preprocessor. Windi therefore cannot parse a TypeScript component, and unless the file already has a `<style>` tag it drops all utilities silently.
- **Windi and attributes.** It reads every quoted attribute as attributify, even with `attributify: false`. A `<meta content="...">` can produce stray CSS.
- **Snowpack and `baseUrl`.** `build --watch` ignores it inside package files, so islands broke in development only. They are mounted at `/islands` instead.
- **Snowpack `optimize`.** It minifies everything under `buildOptions.out`, not just its own output. Building into `static/` silently rewrote the vendored Stork runtime, so production builds go to `.snowpack/` first.
- **Stork `fields`.** The documented per-file `fields` table is rejected by the 1.6.0 config parser.
- **Stork and stdin.** With a config it rejected, `stork build` was seen to hang when stdin was open. The script closes stdin and sets a timeout.
- **Sapper and `<base>`.** A plain `#main` link points at the home page.

## Hosting risk

The Stork author [promised the CDN](https://github.com/jameslittle230/stork/discussions/360) for at least four years from June 2023. The browser runtime is vendored (see [VENDORED.md](VENDORED.md)), but the command-line binary is still downloaded. If the CDN goes, run `cargo install stork-search --version 1.6.0 --locked`.

Keep the version pinned. A `2.0.0-beta.3` appeared on crates.io on 26 December 2026 without a matching release, tag or announcement on GitHub.

## Sources

| Tool | Notice |
| --- | --- |
| Snowpack | [README, 20 April 2022](https://github.com/FredKSchott/snowpack#readme) |
| Sapper | [Successor announced, 5 November 2020](https://svelte.dev/blog/whats-the-deal-with-sveltekit); deprecation notice in the [README](https://github.com/sveltejs/sapper#readme) |
| Windi CSS | [Blog post](https://windicss.org/posts/sunsetting.html); undated, linked from the README on 15 April 2023 |
| Stork | [Discussion #360, 18 June 2023](https://github.com/jameslittle230/stork/discussions/360) |
