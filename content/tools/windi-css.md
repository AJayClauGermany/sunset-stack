---
name: Windi CSS
category: Styling
status: Retired
summary: On-demand, Tailwind-compatible utility CSS with variant groups and attributify mode.
packages: [windicss, svelte-windicss-preprocess, vite-plugin-windicss, rollup-plugin-windicss, windicss-webpack-plugin, nuxt-windicss]
registry: npm
firstRelease: "2020-12-29"
lastRelease: "2022-06-30"
lastVersion: 3.5.6
sunset: "2023-04-15"
notice: We are sunsetting Windi CSS and we recommend new projects to seek for alternatives.
source: https://windicss.org/posts/sunsetting.html
successors: [unocss, tailwind]
---
Windi CSS scanned source files and generated only the utilities it found, at a time when Tailwind generated everything and purged later. It added variant groups, shortcuts and attributify mode along the way.

## Why it ended

The team had moved on to other work and no longer had time to maintain it to the standard they wanted. By then Tailwind had its own on-demand engine, and UnoCSS had taken up many of Windi's ideas.

## Moving on

- UnoCSS keeps variant groups, shortcuts and attributify mode, each as a preset or transformer.
- Tailwind CSS has neither variant groups nor attributify mode, so expand `hover:(underline text-red-500)` first.
- The notice says Windi CSS still gets security fixes, so there is time to plan.
