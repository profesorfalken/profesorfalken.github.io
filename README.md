# profesorfalken.github.io

Personal site and project pages for the open-source Java libraries
[jSensors](https://github.com/profesorfalken/jSensors),
[jProcesses](https://github.com/profesorfalken/jProcesses) and
[jHardware](https://github.com/profesorfalken/jHardware).

Built with **Astro** (static output), CSS and self-hosted fonts. No backend,
no database, no client framework. Deployed to GitHub Pages with GitHub Actions.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npm run sync       # refresh versions/stars from GitHub and Maven Central
```

`npm run build` runs `scripts/sync-projects.mjs` first (`prebuild`). The script
reads the latest version from Maven Central and the latest release, stars and
date from GitHub, then updates `src/data/stats.json`. If the network is
unavailable it keeps the committed values and the build continues.

> If your home directory is read-only (sandboxed environments), run Astro with
> `ASTRO_TELEMETRY_DISABLED=1` and point the npm cache to a writable folder.

## Content

| Path | Purpose |
|---|---|
| `src/content/projects/*.md` | One Markdown file per library: frontmatter plus the "What it does" section |
| `src/content.config.ts` | Schema for the project collection |
| `src/data/stats.json` | Versions, stars and release dates (updated by the sync script) |
| `src/data/site.ts` | Name, description and external links |
| `src/pages/index.astro` | Home: hero, libraries, releases, about and contact |
| `src/pages/about.astro` | Full about page |
| `src/pages/projects/[slug].astro` | Project page template |
| `src/pages/404.astro` | 404 page |
| `src/pages/aboutme/`, `webjhardware/`, `webjprocesses/` | Redirects from the old URLs |
| `src/components/` | Header, footer, cards, release rows, code blocks and icons |
| `src/styles/site.css` | Design tokens and the whole stylesheet |

To add or change a library, edit its Markdown file. To update a version by hand,
edit `src/data/stats.json`; the next build will try to refresh it automatically.

## Deployment

1. In the repository, go to **Settings → Pages** and set **Build and deployment
   → Source** to **GitHub Actions**. If it stays on "Deploy from a branch", the
   workflow will build but GitHub Pages will not serve the result.
2. Push to `master` (or run the workflow manually from the Actions tab).
3. The workflow in `.github/workflows/deploy.yml` installs dependencies, builds
   the site and deploys `dist/` to GitHub Pages.

The site is a GitHub user site, so it is served from the domain root
(`https://profesorfalken.github.io/`); no `base` path is needed.

### Custom domain later

Add `public/CNAME` with the domain and change `site` in `astro.config.mjs`.
No other change is required.

## Removed legacy assets

The old `aboutme/`, `webjhardware/`, `webjprocesses/`, `examples/`, `files/` and
`laparra/` folders were removed in this rewrite. Old project and about URLs
redirect to their new locations; `/examples/`, `/files/` and `/laparra/` now
return 404.

The jSensors README links to
`raw.githubusercontent.com/profesorfalken/profesorfalken.github.io/master/files/jsensors-gui.png`.
That image no longer exists in `master` after this change; update the README of
the jSensors repository (or restore the image under `public/files/` if it should
keep working).

## License

The libraries are Apache-2.0. The site content is © Javier García Alonso.
