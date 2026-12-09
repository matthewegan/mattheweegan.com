---
title: Contentstack Block Finder
category: Content tools
position: 5
description: Finds published pages that use a Contentstack block, down to the field and language.
---

# Contentstack Block Finder

::project-meta
#role
Internal tool at The St. James
#timeline
March 2026
#stack
[Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Contentstack Management & Delivery SDKs]{#tech-stack}
::

[Block Finder]{#the-problem} shows [which page types allow a block]{#the-solution} and which published pages use it.

## [Search results]{#how-it-works}

- [Browse the content model]{#schema-analysis}, including blocks nested inside groups, shared fields and other blocks.
- [Search published entries]{#entry-search} by block. [Each match]{#the-search-interface} includes the page title, language and every field path where the block appears.
- [Copy the results]{#shadcnui-for-rapid-development} as CSV or JSON, or [save a connection]{#saved-connections} to reuse later.

## [Content models and published entries]{#two-sdks-two-purposes}

[The Management SDK]{#design-decisions} reads the [content model]{#content-models-and-published-entries}, including unpublished edits. [The Delivery SDK]{#server-side-sdk-calls} searches published entries. [Next.js]{#why-nextjs} handles both requests on the server.

## Screenshots

![Schema overview, 14 content types with modular blocks, showing block counts per content type](/images/work/contentstack-block-finder/schema-overview.png)

![Expanded content type, Location page showing all 16 blocks with field paths and UIDs](/images/work/contentstack-block-finder/schema-expanded.png)

![Block search results, searching for tab_block usage across Membership Page and Generic Page, showing 13 entries with titles, UIDs, locales, and field paths](/images/work/contentstack-block-finder/search-results.png)
