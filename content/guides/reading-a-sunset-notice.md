---
title: How to read a sunset notice
summary: Deprecated, unmaintained and in maintenance mode are three different things, and each gives you a different amount of time.
date: "2023-06-20"
---
Maintainers choose their words with some care. The wording tells you how long you have.

## Maintenance mode

The project still works and critical fixes still land. [Moment.js](/tools/moment) is the clearest example. Stop reaching for it in new code, and move existing code when you are already in the file.

## Sunset

The authors have stopped, or have named the day they will. [Windi CSS](/tools/windi-css) says it will still ship security fixes. [Stork](/tools/stork) makes no such offer. Read past the headline to find out which one you have.

## Replaced

Some notices are really a change of address. [Netlify CMS](/tools/netlify-cms) became Decap CMS, and [Sapper](/tools/sapper) pointed to SvelteKit. The first is a rename. The second is a rewrite with the same goals, and takes real work.

## What to check

1. Is there a date, and is it for the last release or the last fix?
2. Does the notice name a successor?
3. Is the successor a drop-in, or a different design?
4. Where are the files hosted, and for how long?

The fourth question is easy to miss. A tool that loads from its author's server can stop working even if you change nothing.
