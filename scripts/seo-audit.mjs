import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const publicDir = path.join(root, 'public')
const SITE = 'https://kreateyo.com'

const pages = [
  { file: 'index.html', url: `${SITE}/`, label: 'Home (SPA)', h1: false },
  { file: 'global/index.html', url: `${SITE}/global/`, label: 'Global' },
  { file: 'compare/index.html', url: `${SITE}/compare/`, label: 'Compare hub' },
  { file: 'compare/kynox-ai/index.html', url: `${SITE}/compare/kynox-ai/`, label: 'Compare Kynox AI' },
  { file: 'compare/reply-flow/index.html', url: `${SITE}/compare/reply-flow/`, label: 'Compare ReplyFlow' },
  { file: 'compare/audnix-ai/index.html', url: `${SITE}/compare/audnix-ai/`, label: 'Compare Audnix' },
  { file: 'compare/instantly/index.html', url: `${SITE}/compare/instantly/`, label: 'Compare Instantly' },
  { file: 'best-revenue-recovery-agencies/index.html', url: `${SITE}/best-revenue-recovery-agencies/`, label: 'Best agencies guide' },
  { file: 'agencies/index.html', url: `${SITE}/agencies/`, label: 'Agencies' },
  { file: 'b2b-saas/index.html', url: `${SITE}/b2b-saas/`, label: 'B2B SaaS' },
  { file: 'sales-teams/index.html', url: `${SITE}/sales-teams/`, label: 'Sales teams' },
  { file: 'ai-lead-recovery-agency/index.html', url: `${SITE}/ai-lead-recovery-agency/`, label: 'AI lead recovery' },
  { file: 'services/revenue-recovery/index.html', url: `${SITE}/services/revenue-recovery/`, label: 'Services' },
  { file: 'pricing/index.html', url: `${SITE}/pricing/`, label: 'Pricing' },
  { file: 'faq/index.html', url: `${SITE}/faq/`, label: 'FAQ' },
  { file: 'guides/how-to-choose-a-revenue-recovery-agency/index.html', url: `${SITE}/guides/how-to-choose-a-revenue-recovery-agency/`, label: 'Guide' },
  { file: 'locations/nigeria/index.html', url: `${SITE}/locations/nigeria/`, label: 'Nigeria' },
  { file: 'locations/south-africa/index.html', url: `${SITE}/locations/south-africa/`, label: 'South Africa' },
  { file: 'locations/africa/index.html', url: `${SITE}/locations/africa/`, label: 'Africa' },
  { file: 'about/index.html', url: `${SITE}/about/`, label: 'About' },
]

const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8')
const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8')
const llms = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8')

const get = (html, regex) => {
  const match = html.match(regex)
  return match ? match[1].trim() : ''
}

const issues = []
const rows = []

for (const page of pages) {
  const filePath = path.join(page.file === 'index.html' ? root : publicDir, page.file)
  if (!fs.existsSync(filePath)) {
    issues.push(`${page.label}: missing file ${page.file}`)
    continue
  }
  const html = fs.readFileSync(filePath, 'utf8')
  const title = get(html, /<title>([\s\S]*?)<\/title>/i)
  const description = get(html, /<meta\s+name="description"\s+content="([^"]*)"/i)
  const canonical = get(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i)
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].length
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  let schemaTypes = []
  let schemaOk = false
  try {
    const schema = JSON.parse(jsonLdBlocks[0][1])
    const nodes = schema['@graph'] || [schema]
    schemaTypes = nodes.map((node) => node['@type']).filter(Boolean)
    schemaOk = schemaTypes.includes('Organization')
  } catch (error) {
    issues.push(`${page.label}: invalid JSON-LD (${error.message})`)
  }
  const links = [...html.matchAll(/<a\s+[^>]*href="([^"]+)"/gi)].map((m) => m[1])
  const internal = links.filter((href) => href.startsWith('/')).length

  if (title.length < 15 || title.length > 70) issues.push(`${page.label}: title length ${title.length}`)
  if (description.length < 80 || description.length > 185) issues.push(`${page.label}: description length ${description.length}`)
  if (canonical !== page.url) issues.push(`${page.label}: canonical mismatch (${canonical})`)
  if (page.h1 !== false && h1s !== 1) issues.push(`${page.label}: H1 count ${h1s}`)
  if (!schemaOk) issues.push(`${page.label}: Organization schema missing`)
  if (page.file !== 'index.html' && internal < 4) issues.push(`${page.label}: only ${internal} internal links`)
  if (!sitemap.includes(page.url)) issues.push(`${page.label}: not in sitemap`)
  if (page.file !== 'index.html' && !html.includes('FAQPage')) issues.push(`${page.label}: FAQ schema missing`)

  rows.push({
    page: page.label,
    title: title.length,
    description: description.length,
    h1: page.h1 === false ? 'SPA' : h1s,
    schema: schemaTypes.join(', '),
    internal,
  })
}

if (!robots.includes('Sitemap: https://kreateyo.com/sitemap.xml')) {
  issues.push('robots.txt does not reference the sitemap')
}
if (!llms.includes('https://kreateyo.com/global/')) {
  issues.push('llms.txt does not reference the global page')
}

console.log('\nKreateyo technical SEO audit\n')
console.table(rows)
if (issues.length) {
  console.error('\nIssues found:')
  for (const issue of issues) console.error(`- ${issue}`)
  process.exitCode = 1
} else {
  console.log('\nAll SEO page checks passed.')
}
