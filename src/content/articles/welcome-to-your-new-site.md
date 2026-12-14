---
title: Welcome to your new AI tools site
description: This sample guide explains how your AI tools site is organised and how to replace the starter tool and article with your own.
author: editorial-team
publishedAt: 2026-12-05
category: Getting started
sample: true
---

This is sample content. Because it is marked `sample: true`, it carries `noindex`, it is left out of the sitemap and RSS feed, and it shows a "Sample content" banner. The build also prints a warning while any sample content is left.

## How your site is organised

- `tools/` in `src/content/` holds one file per tool, published at `/tools/<slug>/`. Each file describes the form fields and the instruction sent to the AI.
- `articles/` holds guides that explain your tools and bring in search traffic, published at `/<slug>/`.
- `authors/` and `pages/` hold author profiles and the about, contact and legal pages.

Site-wide settings, including the AI model and the daily limit on tool runs, are in `site.config.ts`.

## Replacing the starter content

1. Open the sample tool in `src/content/tools/` and change its inputs and prompt, or add a new tool file.
2. Write a guide article for each tool and link to it from the article.
3. Delete this article and the sample tool when your own are ready.
4. Read through the about, contact and legal pages and make them yours.

If you write with an AI assistant, point it at `AGENTS.md`. It links to the full content guide, which lists every field and rule.

## Checking your work

Run `npm run build`. If a file has a missing or wrong field, the build stops and names the file and the field to fix.
