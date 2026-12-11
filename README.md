# Pdfcanvas

A Next.js canvas app. One page, a drawing surface, a Zustand store for canvas state, and a small drawing library under `src/lib/drawing`.

The package name is `notecanvas`. Despite the repository name, what is implemented is a canvas: there is a single page (`src/app/page.tsx`) and no PDF parsing or rendering code in it.

## Run it

```bash
npm install
npm run dev
```

Static export is configured in `next.config.ts`, and `netlify.toml` is there for deploys.

## The documents in the root

`FEATURES.md`, `COMPARISON.md`, `DEPLOYMENT.md`, `LAUNCH_STRATEGY.md`, `PRODUCT_HUNT.md`, `PROJECT_SUMMARY.md`, `GIT_PUSH_GUIDE.md`, `CONTRIBUTING.md`, `CONTRIBUTORS.md` and `.ai_build_plan.md` were written for a much larger planned product than the code that exists. Read them as a plan, not as a description.

## What it does not do

- No PDF import, annotation or export.
- No accounts, no persistence beyond the page session.
- No tests.
- Prototype from May 2026. [Pdfeditor](https://github.com/Bilal140202/Pdfeditor) is the static PWA version of the same idea.
