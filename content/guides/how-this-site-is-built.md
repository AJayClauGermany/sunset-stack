---
title: How this site is built
summary: Four retired tools, one site, and where the seams are.
date: "2023-06-25"
---
The Sunset Almanac runs on the tools it lists. That is on purpose: it is a working example of a stack that needs to move.

## Pages: Sapper

[Sapper](/tools/sapper) owns the routes, server rendering and service worker. It accepts only Rollup or webpack as its bundler, so Rollup builds the pages.

## Islands: Snowpack

Two features exist only in the browser: the search box and the package check. [Snowpack](/tools/snowpack) builds those as plain ES modules, and pages import them when someone asks for them.

## Styling: Windi CSS

[Windi CSS](/tools/windi-css) runs as a Svelte preprocessor in both builds, with one shared configuration.

## Search: Stork

[Stork](/tools/stork) indexes the Markdown in this repository at build time. The browser downloads the index when search first opens.

## The seams

Having two build tools means two copies of the Svelte runtime and a hand-off between them. A single build should make both disappear.
