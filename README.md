# Your NicheSpur AI tools site

A site of small AI tools, each with a form and a result, plus guide articles. It is built with [Astro](https://astro.build) and `@nichespur/kit`. NicheSpur created this repository for you and deploys it to your own Cloudflare account.

## What to edit

- `site.config.ts`: site name, address, theme, and the `ai` block (model and daily limit on tool runs).
- `src/content/tools/`: one file per tool. The form fields and the instruction sent to the AI are in the file's top section; the text below it is shown under the form.
- `src/content/articles/`: guides that explain your tools. Other content folders (authors, pages) work as on a content site.

The full content guide, with every field and rule, is in `node_modules/@nichespur/kit/docs/content-guide.md` after `npm install`. If you write with an AI assistant, it will find it through `AGENTS.md`.

## Starter content

The sample tool and the welcome article are samples. Samples are hidden from search engines and the build warns while any are left. Replace or delete them before you launch.

## Working locally (optional)

You need Node.js 22.23.4 or later.

```sh
npm install
npm run build   # checks every content file; fix any error it prints
```

## Publishing

- Every push to `main` is deployed to your live site after NicheSpur checks it.
- Pull requests get no preview address: a Worker that runs AI tools cannot have one. Try a change by merging it, then open the live tool page.
- You do not need to set any Cloudflare secrets: NicheSpur has added them to the repository. The deploy workflow reads NicheSpur's address from the repository variable `NICHESPUR_URL`; do not delete it.
