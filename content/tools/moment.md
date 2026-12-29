---
name: Moment.js
category: Dates
summary: Date parsing, manipulation and formatting for JavaScript.
packages: [moment, moment-timezone]
firstRelease: "2011-10-27"
lastRelease: "2022-07-06"
lastVersion: 2.29.4
sunset: "2020-09-14"
notice: We now generally consider Moment to be a legacy project in maintenance mode.
source: https://momentjs.com/docs/#/-project-status/
successors: [luxon, dayjs, temporal]
---
For most of a decade Moment was how JavaScript handled dates. It is finished rather than broken, and critical fixes still land.

## Why it ended

Two design choices could not change without breaking everyone. Moment objects are mutable, and the library's structure resists tree shaking, so every user ships most of it.

## Moving on

- Day.js keeps a Moment-like API and is the smallest step.
- Luxon comes from a Moment maintainer and leans on the browser's `Intl` support.
- For formatting alone, `Intl.DateTimeFormat` may be all you need.
