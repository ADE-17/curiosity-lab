# Instructions for AI agents

This is the Curiosity Lab website (Astro, static). Lab members use an agent to update **content**. Follow this file.

## Ground rules

- Change content only (the files listed below). Do not touch layout, styles or components unless the person explicitly asks for a design change.
- Write facts, not copy: no slogans, taglines or marketing language. Keep text short and in the tone already on the site.
- Never invent details (dates, titles, venues, links, bios). If something is missing, ask the person.
- Publish a photo, email address or personal detail only if the person it belongs to provided it for the site.
- `main` deploys to the live site automatically. Work on a branch and open a pull request; push to `main` only if the maintainer told you to.

## Setup and check

```bash
npm install
npm run build   # must finish without errors before you commit
npm run dev     # preview at http://localhost:4321
```

Needs Node 22.23 or newer.

## Where things live

| To change | Edit |
|---|---|
| A person's profile | `src/content/people/<id>.md` |
| A person's photo | `src/assets/people/<id>.jpg` (same `<id>` as the profile) |
| Former members | `src/content/alumni.yaml` |
| News | `src/content/news.yaml` |
| Publications | `src/content/publications.yaml` |
| Photo gallery and home page photos | `src/content/gallery.yaml` + `src/assets/gallery/` |
| Research themes | `src/content/research.yaml` |
| Projects and logos | `src/content/projects.yaml` + `src/assets/projects/` |
| Openings | `src/content/openings.yaml` |
| Lab name, address, contact, footer links | `src/config.ts` |

Each YAML file starts with a comment describing its fields. The exact schemas are in `src/content.config.ts`; the build fails with a clear message if a field is wrong.

## Common tasks

**Add or update a person.** Copy an existing file in `src/content/people/`. `<id>` is the lowercase name with hyphens (`jane-doe.md`). Frontmatter: `name`, `role`, `group` (`pi`, `postdoc`, `phd`, `staff`, `student`), `order` (position within the group), and optionally `pronouns`, `email`, `office`, `since`, `intro` (one sentence), `interests` (list), `collaboration`, `outside`, `links` (`dtu`, `website`, `scholar`, `orcid`, `github`, `linkedin`, `bluesky`). The text below the frontmatter is the bio (80 to 150 words).

**Add a photo of a person.** Save it as `src/assets/people/<id>.jpg`, roughly square, head and shoulders, at most 1400 px on the long side. Without a photo the site shows initials.

**Someone leaves the group.** Delete their profile and photo, and add a line to `alumni.yaml` (`name`, `role`, `period` such as `2023–2026`).

**Add news.** One item in `news.yaml`: `date: "YYYY-MM"` (quoted) and a one-sentence `text`. Links use `[label](https://...)`.

**Add a publication.** One item in `publications.yaml`: `title`, `authors`, `venue`, `year`, optional `url` and `code`. `selected: true` shows it on the home page; keep that list to about five.

**Add a gallery photo.** Put the image in `src/assets/gallery/` (at most 2000 px on the long side) and add `image` (file name without extension) and a short `caption` to `gallery.yaml`. `landing: true` puts it in the photo pile on the home page, which shows the first four.

## Before you finish

1. `npm run build` passes.
2. Only the intended files changed (`git status`).
3. Tell the person exactly what you changed and anything you could not verify.
