---
title: Migrate one tool at a time
summary: When several parts of a stack retire together, the order you replace them in decides how hard the job is.
date: "2023-06-22"
---
A stack chosen in one season tends to retire in one season. Replacing it all at once means that when something breaks, any of the new parts could be the cause.

## Write down what the site does

Before touching a dependency, record behaviour from the outside: URLs, page titles, what a form returns, what works without JavaScript. Tests that drive a browser survive a rewrite. Tests that import your components do not.

## Start with the leaves

Search and styling hang off the edge of a site. You can swap [Stork](/tools/stork) for another index without the router noticing. Do these first, while everything around them is still familiar.

## Then the trunk

The framework and the build tool usually have to move together, because each expects to be in charge of the other. [Sapper](/tools/sapper) runs its own bundler, and SvelteKit runs Vite. This is the step to schedule, not squeeze in.

## Delete the bridge

Any adapter you wrote to keep old and new running side by side will outlive its purpose unless you book its removal.
