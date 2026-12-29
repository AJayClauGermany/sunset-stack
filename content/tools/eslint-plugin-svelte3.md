---
name: eslint-plugin-svelte3
category: Linting
status: Retired
summary: The first official ESLint plugin for Svelte components.
packages: [eslint-plugin-svelte3]
registry: npm
firstRelease: "2019-03-28"
lastRelease: "2022-05-05"
lastVersion: 4.0.0
sunset: "2023-04-25"
notice: This ESLint plugin is deprecated.
source: https://github.com/sveltejs/eslint-plugin-svelte3#readme
successors: [eslint-plugin-svelte]
---
This plugin let ESLint read Svelte files. It ran each component through the Svelte compiler, then handed ESLint the scripts and template expressions as separate blocks of JavaScript.

## Why it ended

ESLint never saw the template as a tree, so rules about markup were hard to write and other plugins could not work with it. A community plugin that parses the whole component became the official one.

## Moving on

- The new plugin uses a parser, not a processor, so `processor: 'svelte3/svelte3'` goes away.
- The `svelte3/*` settings have no direct equivalent. TypeScript is set through parser options.
- Expect new reports at first, because the template is now linted too.
