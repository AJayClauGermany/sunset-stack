---
name: Netlify CMS
category: Content
status: Retired
summary: Git-based content editor for static sites.
packages: [netlify-cms, netlify-cms-app]
registry: npm
firstRelease: "2016-09-21"
lastRelease: "2022-04-13"
lastVersion: 2.10.192
sunset: "2023-02-23"
notice: Netlify CMS will be rebranded as Decap CMS
source: https://www.netlify.com/blog/netlify-cms-to-become-decap-cms/
successors: [decap]
---
Netlify CMS put an editing screen on top of a Git repository. Every save was a commit, so a static site gained an editor without a database.

## Why it ended

Netlify handed the project to a new maintainer, and the name changed with it. The code carried on, but the old packages did not.

## Moving on

- Swap `netlify-cms-app` for `decap-cms-app`. The configuration format is the same.
- Update the script URL if you load the CMS from a CDN.
