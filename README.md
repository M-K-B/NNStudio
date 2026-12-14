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

The Worker supplies page metadata, `/robots.txt` and `/sitemap.xml` for each
hostname. Run `npx wrangler dev --local` after the Cloudflare build and use
`curl -H 'Host: rightbudget.nebsnovastudio.com' http://localhost:8787/privacy`
to inspect the response without changing DNS.

## Launch checks

- Compare `/privacy` with the shipping iOS build whenever app storage, exports,
  permissions, analytics or third-party services change. The terms cover only
  the website and calculator.
- Keep Proton Mail's MX records. Verify that `contact@nebsnovastudio.com` is
  an active address or alias in Proton before listing it for app support.
- In Cloudflare Web Analytics, add both proxied hostnames with automatic setup.
  Do not also inject a second tracking script.
- In Google Search Console, verify the `nebsnovastudio.com` domain property
  with Google's DNS TXT record, then submit `https://nebsnovastudio.com/sitemap.xml`
  and `https://rightbudget.nebsnovastudio.com/sitemap.xml`.
