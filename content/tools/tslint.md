---
name: TSLint
category: Linting
status: Retired
summary: The original linter for TypeScript.
packages: [tslint, tslint-config-prettier, tslint-react]
registry: npm
firstRelease: "2013-07-28"
lastRelease: "2020-07-31"
lastVersion: 6.1.3
sunset: "2019-02-23"
notice: TSLint has been deprecated in favor of ESLint.
source: https://github.com/palantir/tslint/issues/4534
successors: [eslint, typescript-eslint]
---
TSLint checked TypeScript when ESLint could not parse it. Once ESLint could, the community was maintaining two ecosystems of rules for one language.

## Why it ended

Palantir chose to put its effort into TypeScript support for ESLint and published a schedule that wound TSLint down through 2020.

## Moving on

- The `tslint-to-eslint-config` command converts an existing configuration.
- Most core rules have an equivalent in ESLint or typescript-eslint.
- Formatting rules are better left to a formatter.
