# Curiosity Lab website

Static site built with [Astro](https://astro.build). Content lives in plain text files; no layout code needs touching to update it.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Update content

| What | Where |
|---|---|
| A person | `src/content/people/<id>.md` (copy an existing file) |
| A person's photo | `src/assets/people/<id>.jpg`, same `<id>` as the profile file |
| Group photos on the home page | `src/assets/group/` (the first four files, by name) |
| News | `src/content/news.yaml` |
| Publications | `src/content/publications.yaml` (`selected: true` shows on the home page) |
| Research themes | `src/content/research.yaml` |
| Projects | `src/content/projects.yaml` |
| Project logos | `src/assets/projects/<logo>.png` or `.svg` |
| Openings | `src/content/openings.yaml` |
| Group name, address, contact, footer links | `src/config.ts` |

A missing photo or logo shows a placeholder. Set `group: alumni` in a profile to take a person off the home page.

## Deploy

Pushing to `main` builds and publishes through `.github/workflows/deploy.yml` (GitHub Pages, source set to "GitHub Actions"). For a custom domain, add `public/CNAME` and set `SITE_URL` and `BASE_PATH` in the workflow.
