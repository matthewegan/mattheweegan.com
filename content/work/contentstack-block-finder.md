---
title: Contentstack Block Finder
category: Content tools
position: 5
description: Finds published pages that use a Contentstack block, down to the field and language.
---

# Contentstack Block Finder

[Block Finder]{#the-problem} shows [which page types allow a block]{#the-solution} and which published pages use it.

::project-screenshots
---
views:
  - label: Overview
    file: contentstack-block-finder/schema-overview.png
    alt: The block count for each of 14 content types.
  - label: Fields
    file: contentstack-block-finder/schema-expanded.png
    alt: All 16 blocks on the Location page type with their field paths and IDs.
  - label: Results
    file: contentstack-block-finder/search-results.png
    detail: true
    alt: A search for tab_block returns 13 entries with page titles, languages and field paths.
---
::

## [Search results]{#how-it-works}

- [Browse the content model]{#schema-analysis}, including blocks nested inside groups, shared fields and other blocks.
- [Search published entries]{#entry-search} by block. [Each match]{#the-search-interface} includes the page title, language and every field path where the block appears.
- [Copy the results]{#shadcnui-for-rapid-development} as CSV or JSON, or [save a connection]{#saved-connections} to reuse later.

## [Content models and published entries]{#two-sdks-two-purposes}

[The Management SDK]{#design-decisions} reads the content model, including unpublished edits. [The Delivery SDK]{#server-side-sdk-calls} searches published entries. [Next.js]{#why-nextjs} handles both requests on the server.

::project-diagram{name="block-search" alt="For a selected block, the Management SDK lists the page types that allow it. The Delivery SDK finds published pages where an editor has used it."}
::

::project-meta
#role
Internal tool at The St. James
#timeline
March 2026
#stack
[Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Contentstack Management & Delivery SDKs]{#tech-stack}
::
