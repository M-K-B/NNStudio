import { budgetHost, budgetPages, studioHost } from './site.js'

export default {
  async fetch(request, env) {
    const { hostname, pathname } = new URL(request.url)
    const budget = hostname === budgetHost
    const origin = `https://${budget ? budgetHost : studioHost}`
    const paths = budget ? Object.keys(budgetPages) : ['/']

    if (pathname === '/robots.txt') {
      return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
    }
    if (pathname === '/sitemap.xml') {
      const urls = paths.map(path => `<url><loc>${origin}${path}</loc></url>`).join('\n')
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      })
    }
    if (!paths.includes(pathname)) return new Response('Not found', { status: 404 })

    // Share one HTML shell while giving crawlers the correct metadata before React runs.
    const html = await env.ASSETS.fetch(new URL('/', request.url))
    const output = new HTMLRewriter().on('head', {
      element: el => el.append(`<link rel="canonical" href="${origin}${pathname}">`, { html: true }),
    })
    if (budget) {
      const page = budgetPages[pathname]
      output.on('title', { element: el => el.setInnerContent(`RightBudget | ${page.title}`) })
        .on('meta[name="description"]', { element: el => el.setAttribute('content', page.description) })
        .on('link[rel="icon"]', { element: el => el.setAttribute('href', '/rightbudget.svg') })
    }
    return output.transform(html)
  },
}
