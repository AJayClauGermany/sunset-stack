---
name: Bower
category: Package managers
status: Maintenance mode
summary: Package manager for browser libraries, with a flat dependency tree.
packages: [bower]
registry: npm
firstRelease: "2012-09-04"
lastRelease: "2022-03-14"
lastVersion: 1.8.14
sunset: "2017-10-02"
notice: While Bower is maintained, we recommend yarn and webpack or parcel for new front-end projects!
source: https://bower.io/blog/2017/how-to-migrate-away-from-bower/
successors: [yarn, webpack, parcel]
---
Bower managed front-end packages when npm was mostly for servers. Its flat tree guaranteed one copy of each library in the browser.

## Why it stopped growing

Bundlers made npm packages usable in browsers, and authors tired of publishing to two registries.

## Moving on

- The maintainers wrote `bower-away`, which turns a `bower.json` into a `package.json`.
- Components without an npm release can be installed straight from their Git repository.
- Globals and AMD modules can move to ES modules gradually.
