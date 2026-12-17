# profesorfalken.github.io

Personal site and project pages for the open-source Java libraries
[jSensors](https://github.com/profesorfalken/jSensors),
[jProcesses](https://github.com/profesorfalken/jProcesses),
[jHardware](https://github.com/profesorfalken/jHardware),
[jPowerShell](https://github.com/profesorfalken/jPowerShell) and
[WMI4Java](https://github.com/profesorfalken/WMI4Java), plus the
[jUtilsCenter](https://github.com/profesorfalken/jUtilsCenter) desktop app.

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
unavailable it keeps the committed values and the build continues. Use
`SKIP_SYNC=1 npm run build` to build offline with the committed stats.

> If your home directory is read-only (sandboxed environments), run Astro with
> `ASTRO_TELEMETRY_DISABLED=1` and point the npm cache to a writable folder.

## Content

| Path | Purpose |
|---|---|
| `src/content/projects/*.md` | One Markdown file per library: frontmatter plus the "What it does" section |
| `src/content.config.ts` | Schema for the project collection |
| `src/data/stats.json` | Versions, stars and release dates (updated by the sync script) |
| `src/data/stats.ts` | Typed access to the stats; fails with a clear message if a project is missing |
| `src/data/site.ts` | Name, description and external links |
| `src/pages/index.astro` | Home: hero, libraries, releases, about and contact |
| `src/pages/about.astro` | Full about page |
| `src/pages/projects/[slug].astro` | Project page template |
| `src/pages/apps/jsutilscenter.astro` | jUtilsCenter desktop app page |
| `src/pages/404.astro` | 404 page |
| `src/pages/aboutme/`, `webjhardware/`, `webjprocesses/` | Redirects from the old URLs |
| `src/components/` | Header, footer, cards, release rows, code blocks and icons |
| `src/styles/site.css` | Design tokens and the whole stylesheet |

To change an existing library, edit its Markdown file. To **add** a library, also
add it to `scripts/sync-projects.mjs` and to `src/data/stats.json`: the site
fails with an explicit message if a project has no stats. To update a version by
hand, edit `src/data/stats.json`; the next build tries to refresh it.

## Deployment

1. In the repository, go to **Settings → Pages** and set **Build and deployment
   → Source** to **GitHub Actions**. If it stays on "Deploy from a branch", the
   workflow will build but GitHub Pages will not serve the result.
2. Push to `master`. The workflow in `.github/workflows/deploy.yml` installs
   dependencies, builds the site and deploys `dist/` to GitHub Pages.
3. `workflow_dispatch` only appears after the workflow exists on the default
   branch; run it from `master` if you need to redeploy without a new commit.

The site is a GitHub user site, so it is served from the domain root
(`https://profesorfalken.github.io/`); no `base` path is needed. Pull requests
run `.github/workflows/ci.yml`, which builds with `SKIP_SYNC=1`.

### Custom domain later

Add `public/CNAME` with the domain and change `site` in `astro.config.mjs`.
Canonical URLs, JSON-LD, the sitemap and `robots.txt` derive from `site`, so no
other change is required.

## Removed legacy assets

The old `aboutme/`, `webjhardware/`, `webjprocesses/`, `examples/` and `laparra/`
folders were removed in this rewrite. Old project and about URLs redirect to
their new locations; `/examples/` and `/laparra/` now return 404.

`files/jsensors-gui.png` is kept at the repository root only because the jSensors
README hotlinks it through `raw.githubusercontent.com`. It is not copied to the
site, so `https://profesorfalken.github.io/files/jsensors-gui.png` returns 404.

## License

The libraries are Apache-2.0. The site content is © Javier García Alonso.
