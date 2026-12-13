# Agenium Studio website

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

- Independent Aurora, Graphite and Forest palettes with System/light/dark modes (six resolved appearances), persisted preferences, pre-paint restoration and live OS theme handling.
- Sticky responsive navigation, animated gradients, scroll reveals, and reduced-motion handling.
- React-powered catalog filters, text search, and illustrative deployment previews. No actual local installations.
- Original product content; no unverified download links or inherited updater endpoints.

## Verification

Run npm run build and check themes, filter/search, keyboard focus in the dialog, mobile navigation, FAQ, and reduced motion in a browser. Deployment must be confirmed separately.

## Catalog provenance and updates

The website includes the complete **284-profile, 18-division** discovery index from the canonical repository's `README.md` → Browse the library at commit `2d50bd9f2d23e130eeadbde83deb63a674c8686c`. All 284 distinct links were checked against the actual Markdown paths under the canonical `divisions.json` directories. Names, specialties, use cases, display divisions and game-engine subgroups are taken from the source table. The full private Markdown instructions are not copied to the public website. The source links require repository access. The upstream MIT notice is included in `public/catalog-license.txt`.

To update the snapshot, run `node scripts/sync-catalog.mjs /path/to/authorized/agenium-agents-checkout` from the website root. Review the resulting metadata and license changes before committing: this is an explicit export of the Browse the library table only. No private tokens or instruction file bodies are read by the browser or bundled with the site.

## Specialist mascots

Batch 01 uses ten original, approved Variant 2-style illustrations cropped from the generated concept sheet into 320×300 WebP assets. The mapping in `src/data/mascots.ts` uses canonical source IDs, separate from the generated catalog; no roles are added or renamed. Cards and profile dialogs display matching artwork, with a Mascots filter for browsing illustrated profiles. Unillustrated profiles retain their existing icons. Artwork is served locally under `public/mascots/` and uses the Vite base URL. Future batches should add unique assets and entries to the manifest.

Batch 02 adds ten Engineering mascots, bringing coverage to 20/284. See `docs/mascot-rollout.json` for the remaining queue. Each new batch should validate unique canonical IDs, add 320×300 WebP assets, update the mapping and regenerate the queue, run the build and verify deployment. Do not substitute unrelated role artwork or create duplicate profiles.

Batch 03 adds ten unique Engineering mascots (Rapid Prototyper through WeChat Mini Program Developer), bringing coverage to 30/284. The complete text-free artwork uses full silhouettes and optimized WebP assets. The rollout tracker lists the remaining 254 profiles.


## Mascot rollout progress

- Completed: 40 / 284 specialists (batches 01–04).
- Remaining: 244 specialists.
- Tracking: [mascot rollout](docs/mascot-rollout.json).
