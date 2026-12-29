---
name: AngularJS
category: Frameworks
status: Retired
summary: The original Angular, with two-way binding and dependency injection.
packages: [angular, angular-route, angular-animate, angular-resource, angular-sanitize]
registry: npm
firstRelease: "2012-03-28"
lastRelease: "2022-04-07"
lastVersion: 1.8.3
sunset: "2022-01-01"
notice: AngularJS support has officially ended as of January 2022.
source: https://docs.angularjs.org/misc/version-support-status
successors: [angular]
---
AngularJS brought two-way binding and testable structure to browser applications. Angular 2 replaced it with a different framework under nearly the same name, and the two ran side by side for years.

## Why it ended

Google gave AngularJS a long support window that closed at the end of 2021. One more release followed in April 2022.

## Moving on

- `@angular/upgrade` runs both frameworks on one page, so components can move one at a time.
- Move from controllers to `.component()` first. It maps more closely to Angular.
