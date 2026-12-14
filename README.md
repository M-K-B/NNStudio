# Nebs Nova Studio

Run `npm ci` once, then use two terminals:

- `npm run dev -- --host 127.0.0.1` for the studio at http://127.0.0.1:5173/NNStudio/
- `npm run dev:rightbudget` for RightBudget at http://127.0.0.1:5174/

## Cloudflare Workers

The `nnstudio` Worker uses `M-K-B/NNStudio`, branch `main`, root `/`,
build command `npm run build:cloudflare`, and deploy command `npx wrangler deploy`.
Wrangler serves `dist` as static assets and returns the React entry point
for browser navigations to `/support`, `/demo`, `/privacy` and `/terms`.
To validate locally without publishing, run `npm run build:cloudflare`
followed by `npx wrangler deploy --dry-run`.

Under the Worker's Domains tab, add `rightbudget.nebsnovastudio.com` and
`nebsnovastudio.com` as custom domains. Check for conflicting records before
confirming Cloudflare's DNS changes. Do not add a wildcard or change email
records. The React site selects RightBudget only on the exact app hostname.
The apex links to that subdomain; other apps stay on the studio site.

Before launch, review the website-only privacy and terms copy. It does not
document the iOS app's data handling. Verify the live HTTPS home and support
links once both domains are active.

`npm run build` still supports GitHub Pages at `/NNStudio/`. The GitHub
Pages workflow is separate from Cloudflare's Git integration.
