---
name: Stork
category: Search
status: Retired
summary: Full-text search for static sites, built in Rust and run in the browser as WebAssembly.
packages: [stork-search]
registry: crates.io
firstRelease: "2020-05-14"
lastRelease: "2023-01-30"
lastVersion: 1.6.0
sunset: "2023-06-18"
notice: I will be stopping my Stork development and support for the foreseeable future.
source: https://github.com/jameslittle230/stork/discussions/360
successors: [pagefind, tinysearch, lunr, fuse, minisearch]
---
Stork came in two halves. A command-line tool turned documents into a single index file, and a small WebAssembly module searched that file in the browser. No search server was involved.

## Why it ended

Its author, James Little, could no longer give it the time its users deserved. A sharded 2.0 index was in beta when work stopped.

## Moving on

- Pagefind and Tinysearch are the two the author calls most similar in spirit. Both also run as WebAssembly.
- Lunr, Fuse.js and MiniSearch are JavaScript only.
- Pagefind indexes built HTML rather than a config file listing sources, so indexing moves to after the site build.
