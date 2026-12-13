# Agenium Studio website

<p align="center">
  <a href="https://github.com/Agenium-Studio">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/brand/agenium-studio-logo-dark.svg">
      <img src="public/brand/agenium-studio-logo-light.svg" alt="Agenium Studio" width="360">
    </picture>
  </a>
</p>


## Agenium Studio ecosystem

| Project | Purpose |
| --- | --- |
| [Agenium Agent Library](https://github.com/Agenium-Studio/agenium-agents) | Canonical profiles, CLI converter and installer (repository access required) |
| [Agenium Agents Desktop](https://github.com/Agenium-Studio/agenium-agents-app) | Local-first desktop deployment and reconciliation (repository access required) |
| [Agenium Studio website](https://github.com/Agenium-Studio/agenium-agents-site) | Public website and documentation source |

[Visit the website](https://agenium-studio.github.io/agenium-agents-site/) · [Documentation](https://agenium-studio.github.io/agenium-agents-site/#docs) · [Installation and downloads](https://agenium-studio.github.io/agenium-agents-site/#downloads)

The product repositories are currently private. Public installers have not been published; authorized collaborators can review [desktop candidate builds](https://github.com/Agenium-Studio/agenium-agents-app/actions/workflows/desktop-candidates.yml). Candidates are unsigned/unnotarized as applicable, temporary, and not production releases.


React 19 + TypeScript + Vite product landing page, with the original Codex-inspired visual direction. Componentized sections, typed agent data, theme and motion hooks, accessible deployment-preview dialog, and the complete searchable agent discovery catalog.

## Development

```sh
npm install
npm run dev
npm run check
npm run build
npm run preview
```

Node.js 22 recommended. The site is built under the GitHub Pages project base /agenium-agents-site/.

## Publish on GitHub Pages

Open Settings → Pages → Build and deployment → Source → GitHub Actions. The included workflow checks TypeScript, builds Vite, uploads dist, and deploys on main pushes or manual dispatch. Pull requests build only. After enabling Pages, run the workflow from Actions if needed.

Expected URL: https://agenium-studio.github.io/agenium-agents-site/

The first successful build should be followed by committing a generated package-lock.json and changing CI to npm ci for fully locked transitive dependencies.

## Design and behavior

- Independent Sweet (default), Graphite and Forest palettes with System/light/dark modes (six resolved appearances), persisted preferences, pre-paint restoration and live OS theme handling. Legacy Aurora preferences fall back to Sweet; Graphite and Forest selections are preserved. Sweet combines exact published colors from [Sweet mobile](https://dribbble.com/shots/9450523-Sweet), [Sweet](https://dribbble.com/shots/5467280-Sweet), [Sugar landing page](https://dribbble.com/shots/4484810-Sugar-Landing-Page), and the supplied Sweet.io.aco file. All three palettes share the transparent header, Candy Orbit 2.0 with six rotating white headlines, Interactive Studio, Mission Studio (guided discovery and specialist workbench), Candy Pipeline, Control Orbit, Ask Agenium, Meet the Team, and Orbit Dock. Palette tokens recolor hero, accents, illustrations, mission controls and footer while preserving individual mascot colors. Layouts and interactions remain mounted when switching palettes; System/light/dark preferences are persisted.
- Sticky responsive navigation, animated gradients, scroll reveals, and reduced-motion handling.
- React-powered catalog filters, text search, and illustrative deployment previews. No actual local installations.
- Original product content; no unverified download links or inherited updater endpoints.

## Verification

Run npm run build and check themes, filter/search, keyboard focus in the dialog, mobile navigation, FAQ, and reduced motion in a browser. Deployment must be confirmed separately.

## Catalog provenance and updates

The website includes the complete **284-profile, 18-division** discovery index from the canonical repository's `README.md` → Browse the library at commit `2d50bd9f2d23e130eeadbde83deb63a674c8686c`. All 284 distinct links were checked against the actual Markdown paths under the canonical `divisions.json` directories. Names, specialties, use cases, display divisions and game-engine subgroups are taken from the source table. The full private Markdown instructions are not copied to the public website. The source links require repository access. The upstream MIT notice is included in `public/catalog-license.txt`.

To update the snapshot, run `node scripts/sync-catalog.mjs /path/to/authorized/agenium-agents-checkout` from the website root. Review the resulting metadata and license changes before committing: this is an explicit export of the Browse the library table only. No private tokens or instruction file bodies are read by the browser or bundled with the site.

## Specialist mascots — Agenium Dots

The old 3D WebP artwork has been removed from the current branch. The new system uses original, transparent, self-contained SVG vector illustrations with a consistent rounded character silhouette, unique body colors and role-specific accessories. All 284 canonical specialists are indexed in `src/data/mascot-registry.json`, with ready or pending status. Only ready entries have a local SVG asset in `public/mascots/`. React uses `src/data/mascots.ts` to resolve images; pending profiles retain existing placeholders.

### Adding a batch

Create up to ten distinct 240×240 viewBox SVGs using the existing artwork as the design reference. Use paths and shapes only; do not embed raster data, scripts, external assets or fonts. Set a unique color and role-specific accessory for each ready registry entry. Update `docs/mascot-rollout.json` in canonical catalog order. Run `npm run check:mascots` and `npm run build` before publishing. CI includes the registry validation in the production build.

Progress: **284 / 284 SVG mascots**, 0 pending. Old raster assets remain recoverable in Git history; no history rewrite is required.

## Agenium Learn and distribution

The public website provides dedicated hash-routed docs (`#docs`, `#docs/cli`, `#docs/integrations`, `#docs/desktop`, etc.) and a homepage download section (`#downloads`). Hash routing works on GitHub Pages without a server rewrite. The public integration snapshot in `src/data/ecosystem.ts` records the source blob SHAs and exports only approved tool metadata, not private instructions. Update from authorized library `tools.json`, app `src-tauri/data/tools.json`, and `src-tauri/src/registry.rs`; verify CLI and desktop support independently. Reconcile the app source version against its package manifest and candidate IDs/expiration against authenticated GitHub Actions. Never embed private credentials or describe expiring candidates as public releases. Review the full route/theme/mobile matrix before deployment.

## Phase 4 — Release and integration synchronization

Public distribution host is this repository's GitHub Releases. Only reviewed preview releases using the `desktop-vX.Y.Z-preview` tag, a v1 release-manifest.json, SHA256SUMS.txt and all eight expected installers are accepted. The Pages workflow rebuilds on public release publication, removal or edit; it verifies canonical URLs, GitHub digests, sizes, target completeness, manifest/checksum agreement and prerelease status. Run `npm run test:release` and `npm run sync:releases` locally. No public release exists until a reviewed draft is published by an authorized maintainer. A failed validation blocks deployment; it does not publish links to invalid assets. If withdrawing a release, ensure its assets are unavailable and rerun Pages.

Run `npm run sync:integrations` with an authorized gh login to refresh CLI/desktop metadata and check cross-repo README URLs. The source revisions are pinned for each export; only allowlisted tool fields, version and blob identifiers are written into public data. Review the diff and submit a PR. `node scripts/sync-integrations.mjs --check` detects drift. For automatic refresh during trusted production builds, optionally configure a fine-grained, read-only `AGENIUM_METADATA_READ_TOKEN` Actions secret scoped to Contents: read on the two private source repos. Never use this credential in PR builds or client code. Without it, the reviewed snapshot is used. A trusted `repository_dispatch` event of type `agenium-metadata-updated` or manual Pages run can refresh the website after source changes; dispatch authorization must be provisioned separately. No recurring private builds are enabled. Do not put tokens into Git or paste them into chat.
