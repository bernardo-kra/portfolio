import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { SEO_ROUTES, canonicalUrl, type SeoRoute } from '../src/seo/routes'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function setMeta(html: string, attribute: string, key: string, value: string) {
  const pattern = new RegExp(
    `(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*(")`
  )
  return html.replace(pattern, `$1${escapeHtml(value)}$2`)
}

// Readable content for crawlers and for anyone without JavaScript. React
// replaces it as soon as the app mounts (createRoot clears the container).
function staticContent(route: SeoRoute) {
  const links = SEO_ROUTES.filter((item) => item.path !== route.path)
    .map(
      (item) =>
        `<li><a href="${canonicalUrl(item.path)}" style="color:inherit">${escapeHtml(item.heading)}</a></li>`
    )
    .join('')
  return [
    '<main style="max-width:44rem;margin:0 auto;padding:4rem 1.5rem;font-family:system-ui,sans-serif;line-height:1.6;color:#e8e8e8;background:#0b0b0b">',
    `<h1>${escapeHtml(route.heading)}</h1>`,
    `<p>${escapeHtml(route.intro)}</p>`,
    '<p>Bernardo Kraczkowski, programador e desenvolvedor Frontend (React, TypeScript).',
    ' <a href="https://github.com/bernardo-kra" style="color:inherit">GitHub</a> ·',
    ' <a href="https://www.linkedin.com/in/bernardo-chimoka-853709170/" style="color:inherit">LinkedIn</a></p>',
    `<nav aria-label="Páginas do site"><ul>${links}</ul></nav>`,
    '</main>',
  ].join('')
}

export function renderRouteHtml(baseHtml: string, route: SeoRoute) {
  const url = canonicalUrl(route.path)
  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`
  )
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    `$1${url}$2`
  )
  html = setMeta(html, 'name', 'description', route.description)
  html = setMeta(html, 'property', 'og:title', route.title)
  html = setMeta(html, 'property', 'og:description', route.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', route.title)
  html = setMeta(html, 'name', 'twitter:description', route.description)
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${staticContent(route)}</div>`
  )
}

export function sitemapXml(lastmod: string) {
  const urls = SEO_ROUTES.map(
    (route) =>
      `  <url>\n    <loc>${canonicalUrl(route.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${route.priority}</priority>\n  </url>`
  ).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

// Writes one HTML file per indexable page, so every address answers 200
// with its own head and content instead of going through 404.html.
export async function writeSeoPages(outputDirectory: string) {
  const baseHtml = await readFile(
    resolve(outputDirectory, 'index.html'),
    'utf8'
  )
  for (const route of SEO_ROUTES) {
    const directory = resolve(outputDirectory, `.${route.path}`)
    await mkdir(directory, { recursive: true })
    await writeFile(
      resolve(directory, 'index.html'),
      renderRouteHtml(baseHtml, route)
    )
  }
  const today = new Date().toISOString().slice(0, 10)
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemapXml(today))
}

export function googleVerificationTag(html: string, token: string | undefined) {
  if (!token) return html
  return html.replace(
    '<head>',
    `<head>\n    <meta name="google-site-verification" content="${escapeHtml(token)}" />`
  )
}
