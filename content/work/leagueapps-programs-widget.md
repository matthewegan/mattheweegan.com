---
title: LeagueApps Programs Widget
category: Web components
position: 6
description: A searchable schedule of sports programs with age and day filters and direct links to registration.
---

# LeagueApps Programs Widget

::project-meta
#role
Built for The St. James
#timeline
September – December 2025
#stack
[Vue 3, TypeScript, Web Components, Shadow DOM, Cloudflare Workers]{#tech-stack}
::

[The widget]{#the-problem} lists sports programs from LeagueApps on The St. James website. [Editors choose]{#marketing-bottleneck} the sports, columns and filters for each page.

## [Program search]{#key-features}

- [Filter by age or day of the week.]{#the-solution} Selecting Monday and Wednesday can show programs that meet on either day or only those that meet on both.
- [Search highlights matching text]{#css-custom-highlight-api-for-search} as you type. [The table updates]{#updating-the-table} while [the cursor stays in the search box.]{#partial-re-renders}
- [Reset]{#filter-state-separation} clears your filters and keeps the sport the editor chose for the page.
- [Registration links]{#history-corruption} open the program in LeagueApps. [Analytics]{#privacy-violation} require opt-in.

## [Page setup]{#design-decisions}

[One web component]{#why-web-components} works in Nuxt, WordPress and static HTML. [The layout]{#facade-pattern-for-complexity-management} switches from a table to cards when space is tight. [Shadow DOM]{#shadow-dom-for-real-isolation} keeps [the widget’s styles]{#site-styles} separate from the page. [Multiple widgets can share a stylesheet.]{#constructable-stylesheets}

[The Vue configurator]{#dual-build-configuration} previews the settings for each page.

## Architecture

### Component architecture

![Program data, filters and table rendering](/images/work/component-architecture.svg)

### Data pipeline

The widget removes duplicate programs, hides programs that have ended and groups sessions under each program.

![How LeagueApps programs become table rows](/images/work/data-pipeline.svg)

### Filter architecture

![Page settings and visitor filters](/images/work/filter-architecture.svg)

## Screenshots

![Development sandbox configurator, declarative attribute controls for site keys, columns, filters, and prefilter values](/images/work/configurator.webp)

![Desktop table view, faceted filter dropdowns with sortable data table and registration links](/images/work/widget-table.webp)

![Mobile responsive view, stacked card layout with collapsible filters and search](/images/work/widget-mobile.webp)

![Real-time search with CSS Custom Highlight API, matching text highlighted without DOM modification](/images/work/search-highlight.webp)
