# alvarolj23.github.io

Portfolio of Álvaro María Diz, AI engineer. Live at https://alvarolj23.github.io
(English) and https://alvarolj23.github.io/es/ (Spanish).

Static site built with [Astro](https://astro.build). No backend, no tracking.

## Edit the content

All text lives in two files, one per language:

- `src/data/content.en.yaml`
- `src/data/content.es.yaml`

Keep both in step. Case-study diagrams are drawn from `src/lib/diagrams.ts` (positions
and edges) plus the `diagram` entries in the content files (names and descriptions).
The CV PDFs in `public/cv/` are the public build of the CV, without phone number.

## Run it

```bash
nvm use            # Node 24
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Before publishing

Run the private leak and style check on a fresh build. It looks for confidential
names, contact details and writing-style problems in the source and in `dist/`.

## Custom domain later

Change `site` in `astro.config.mjs`, add `public/CNAME` with the domain, update the URL
in `public/robots.txt` and in `src/lib/og.ts`, then set the domain in the repository's
Pages settings.
