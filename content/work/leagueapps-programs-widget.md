---
title: LeagueApps Programs Widget
category: Web components
position: 6
description: A searchable schedule of sports programs with age and day filters and direct links to registration.
---

# LeagueApps Programs Widget

Families can search [The St. James sports schedule]{#the-problem} by age, location and day of the week. Each session links straight to [registration in LeagueApps]{#history-corruption}.

::project-screenshots
---
mobileDefault: Mobile
views:
  - label: Table
    file: widget-table.webp
    alt: A schedule with filters above the table and a registration link for each session.
  - label: Mobile
    file: widget-mobile.webp
    alt: Hockey sessions on a phone, each with its own schedule and Register button.
  - label: Search
    file: search-highlight.webp
    alt: Search results with the word hockey highlighted in each matching row.
  - label: Setup
    file: configurator.webp
    alt: Editor controls for choosing columns, filters and the sports a page lists.
---
::

## [Program search]{#key-features}

- [Pick Monday and Wednesday]{#the-solution} and choose whether a program has to meet on both days or just one of them.
- [Search highlights matches]{#css-custom-highlight-api-for-search} as you type. [Only the results and page numbers update]{#updating-the-table}, so [the cursor stays in the search box]{#partial-re-renders}.
- [The table switches to cards]{#facade-pattern-for-complexity-management} when the page gets too narrow.

## [Page setup]{#design-decisions}

[Editors choose]{#marketing-bottleneck} which sports, columns and filters appear on each page. [A preview tool]{#dual-build-configuration} shows how those settings affect the listing.

### [How the filters work]{#filter-architecture}

On a soccer page, the age and season menus only show options available for soccer. [Reset]{#filter-state-separation} clears the visitor’s choices and brings back all the soccer sessions.

::schedule-diagram{name="filter-architecture" alt="The page selects soccer from all sports. A visitor picks age 8 and spring from the available options. Reset returns to the soccer list."}
::

## [How the widget works]{#architecture}

### [From LeagueApps to the schedule]{#data-pipeline}

The widget loads listings from several LeagueApps sites at once. It removes duplicates, groups sessions by program and hides programs that have ended.

::schedule-diagram{name="data-pipeline" alt="After the widget removes duplicates and groups sessions, the same list feeds the filters, search and sorting. Their combined results appear one page at a time."}
::

### [Inside the web component]{#component-architecture}

[The same component]{#why-web-components} runs on Nuxt, WordPress and static sites. WidgetCore combines the page settings with the program data and updates the controls and listings when a visitor makes a selection.

::schedule-diagram{name="component-architecture" alt="Page settings and LeagueApps programs feed WidgetCore, which coordinates search, sorting, filters and the table or card view."}
::

[Shadow DOM]{#shadow-dom-for-real-isolation} keeps [the widget’s styles]{#site-styles} separate from the rest of the site. [Multiple widgets can share a stylesheet.]{#constructable-stylesheets} [Analytics require opt-in.]{#privacy-violation}

::project-meta
#role
Built for The St. James
#timeline
September – December 2025
#stack
[Vue 3, TypeScript, Web Components, Shadow DOM, Cloudflare Workers]{#tech-stack}
::
