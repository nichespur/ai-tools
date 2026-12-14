# Instructions for AI assistants

This is an AI tools site built with Astro and `@nichespur/kit`. You edit content and settings, not page code.

- Before writing or editing anything, read `node_modules/@nichespur/kit/docs/content-guide.md` (run `npm install` first if it is missing). It lists every collection, field and rule.
- Tools live in `src/content/tools/` (one file per tool: form fields and the AI prompt), guides in `src/content/articles/`, settings (including the `ai` block) in `site.config.ts`.
- Never put an API key or any credential in a file; NicheSpur stores it separately.
- Before launch, follow the "Before launch" checklist in that guide (read through About, Contact and the legal pages, add a contact address to Contact, and claim hands-on testing only where true).
- After every change, run `npm run build` and fix every error it reports before you finish.
