---
name: Protractor
category: Testing
status: Retired
summary: End-to-end test runner for Angular and AngularJS, built on WebDriver.
packages: [protractor]
registry: npm
firstRelease: "2013-02-23"
lastRelease: "2020-05-13"
lastVersion: 7.0.0
sunset: "2021-04-05"
notice: The Angular team plans to end development of Protractor at the end of 2022 (in conjunction with Angular v15).
source: https://github.com/angular/protractor/issues/5502
successors: [cypress, playwright, puppeteer, selenium, testcafe, webdriverio]
---
Protractor wrapped WebDriver and waited for Angular to settle between steps, which removed most hand-written sleeps from tests.

## Why it ended

It leaned on a control flow that WebDriver itself dropped once JavaScript had `async` and `await`. By 2021 several general-purpose runners did the job without being tied to one framework.

## Moving on

- `selenium-webdriver` is the closest match for the existing API.
- Convert tests to `async`/`await` before switching runner.
- Replace `by.binding` and `by.model` locators first. No other runner has them.
