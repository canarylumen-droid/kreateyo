import fs from 'node:fs'
import path from 'node:path'

const KEY = '0cadd07d942b1958977caccec60eb417'
const HOST = 'kreateyo.com'
const SITEMAP = path.join(process.cwd(), 'public', 'sitemap.xml')

const xml = fs.readFileSync(SITEMAP, 'utf8')
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])

if (!urls.length) {
  console.error('No URLs found in sitemap.xml')
  process.exit(1)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: urls,
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})

console.log(`Submitted ${urls.length} URLs to IndexNow.`)
console.log(`Status: ${response.status} ${response.statusText}`)
if (!response.ok) {
  console.error(await response.text())
  process.exit(1)
}
