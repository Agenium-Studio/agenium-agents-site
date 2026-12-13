# Agenium Studio website

React 19 + TypeScript + Vite product landing page, with the original Codex-inspired visual direction. Componentized sections, typed agent data, theme and motion hooks, accessible deployment-preview dialog, and searchable catalog samples.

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
