---
name: Node Sass
category: Styling
status: Retired
summary: Node.js bindings to LibSass, the C++ implementation of Sass.
packages: [node-sass]
registry: npm
firstRelease: "2012-06-12"
lastRelease: "2023-05-20"
lastVersion: 9.0.0
sunset: "2020-10-26"
notice: We no longer recommend LibSass for new Sass projects. Use Dart Sass instead.
source: https://sass-lang.com/blog/libsass-is-deprecated
successors: [dart-sass]
---
Node Sass wrapped LibSass, a C++ port of Sass that was far faster than the Ruby original. It also meant a native binary matched to each Node version, a familiar cause of failed installs.

## Why it ended

LibSass fell behind the language. It never gained the module system, and the Sass team did not have enough C++ contributors to catch it up.

## Moving on

- Install `sass` in place of `node-sass`. Most tools detect either.
- Expect deprecation warnings for `/` used as division.
- Replace `@import` with `@use` when convenient, not on day one.
