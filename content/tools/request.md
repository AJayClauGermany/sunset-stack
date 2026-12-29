---
name: Request
category: HTTP
status: Retired
summary: Simplified HTTP client for Node.js with a callback API.
packages: [request, request-promise, request-promise-native]
registry: npm
firstRelease: "2011-01-22"
lastRelease: "2020-02-11"
lastVersion: 2.88.2
sunset: "2020-02-11"
notice: As of Feb 11th 2020, request is fully deprecated. No new changes are expected to land.
source: https://github.com/request/request/issues/3142
successors: [node-fetch, got, axios, superagent, needle]
---
Request was one of the earliest modules on npm and one of the most depended upon. Its callback style predates promises in the language.

## Why it ended

Its maintainer argued that the most useful thing Request could do was step aside. New projects kept choosing it by habit, which left newer clients with better designs struggling for attention.

## Moving on

- The successors here come from the list collected on the project's own issue tracker.
- `node-fetch` suits code that may later run on a built-in `fetch`.
- Got and Axios cover retries, hooks and interceptors.
