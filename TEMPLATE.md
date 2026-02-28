# Document site template

This repo can be used as a GitHub template for document sites. It includes two built-in patterns; pick one or keep both.

## The two types

**`/docs`** — Documentation-style (product docs, guides, API docs)

- Section nav (Quick Start, Installation, etc.), read time, tags
- Markdown-like content with code blocks
- Key files: `src/pages/Docs.tsx`, `src/pages/DocDetail.tsx`

**`/documents`** — Document-library style (internal docs, reports, archives)

- Category tabs (e.g. Research, Reports, Archives), search
- File metadata: type, size, date, author, classification
- Key files: `src/pages/Documents.tsx`, `src/pages/DocumentDetail.tsx`

## Steps to choose one

1. Run locally (`npm i && npm run dev`) and open `/docs` and `/documents` to compare.
2. **Only docs:** Remove documents routes from `src/App.tsx`, delete `Documents.tsx` and `DocumentDetail.tsx`, remove any nav/links to `/documents`.
3. **Only documents:** Remove docs routes from `src/App.tsx`, delete `Docs.tsx` and `DocDetail.tsx`, remove any nav/links to `/docs`.
4. **Keep both:** Replace the sample data in the four page files with your own.

## Using this repo as a template

- In this repo: **Settings** → **General** → check **Template repository**.
- Others can then create new repos from **Use this template**.

## GitHub Pages (live preview of both patterns)

- **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**.
- Pushes to `main` run the workflow and publish the site to `https://<user>.github.io/<repo>/`. The root page shows both options in the same style; `/docs` and `/documents` work as in development.
