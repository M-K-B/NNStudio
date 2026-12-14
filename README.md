# Nebs Nova Studio

Run `npm ci` once, then use two terminals:

- `npm run dev -- --host 127.0.0.1` for the studio at http://127.0.0.1:5173/NNStudio/
- `npm run dev:rightbudget` for RightBudget at http://127.0.0.1:5174/

## Cloudflare Pages

After approving the preview and pushing to GitHub, connect `M-K-B/NNStudio`
to **one** Cloudflare Pages project. Use branch `main`, build command
`npm run build:cloudflare`, output `dist`, and `NODE_VERSION=24`.
Leave the root directory at the repository root. Pages' default SPA fallback
serves the React entry point on direct visits to `/support`, `/demo`, `/privacy`
and `/terms`; do not add a top-level `404.html`.

Under Pages > Custom domains, add `rightbudget.nebsnovastudio.com` and
`nebsnovastudio.com` to that project. Check for conflicting records before
confirming Cloudflare's DNS changes. Do not add a wildcard or change email
records. The React site selects RightBudget only on the exact app hostname.
The apex links to that subdomain; other apps stay on the studio site.

Before launch, review the website-only privacy and terms copy. It does not
document the iOS app's data handling. Verify the live HTTPS home and support
links once both domains are active.

`npm run build` still supports GitHub Pages at `/NNStudio/`. The GitHub
Pages workflow is separate from Cloudflare's Git integration.
