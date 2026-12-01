import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = (process.env.SITE_URL || 'https://kreateyo.com').replace(/\/$/, '')
const HOST = process.env.INDEXNOW_HOST || new URL(SITE_URL).host
const KEY = process.env.INDEXNOW_KEY || '0cadd07d942b1958977caccec60eb417'
const ATTEMPTS = Number(process.env.INDEXNOW_WAIT_ATTEMPTS || 24)
const DELAY_MS = Number(process.env.INDEXNOW_DELAY_MS || 10000)
const STRICT = process.env.INDEXNOW_STRICT === '1'
const DRY_RUN = process.env.INDEXNOW_DRY_RUN === '1'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function getSitemap() {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(`${SITE_URL}/sitemap.xml`, {
        headers: { 'User-Agent': 'Kreateyo-IndexNow/1.0' },
        signal: AbortSignal.timeout(15000),
      })
      if (response.ok) {
        const xml = await response.text()
        const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
        if (urls.length) {
          console.log(`Live sitemap found with ${urls.length} URLs.`)
          return urls
        }
      }
      console.log(`Sitemap not ready (attempt ${attempt}/${ATTEMPTS}, status ${response.status}).`)
    } catch (error) {
      console.log(`Sitemap not reachable (attempt ${attempt}/${ATTEMPTS}): ${error.message}`)
    }
    if (attempt < ATTEMPTS) await sleep(DELAY_MS)
  }
  return []
}

const urls = await getSitemap()
if (!urls.length) {
  console.log(`No live sitemap at ${SITE_URL}. Skipping IndexNow until the deployment is reachable.`)
  if (STRICT) process.exit(1)
  process.exit(0)
}

if (DRY_RUN) {
  console.log(`DRY RUN: would submit ${urls.length} URLs to IndexNow for ${HOST}.`)
  for (const url of urls) console.log(`- ${url}`)
  process.exit(0)
}

const keyFile = path.join(process.cwd(), 'public', `${KEY}.txt`)
if (fs.existsSync(keyFile)) {
  const fileKey = fs.readFileSync(keyFile, 'utf8').trim()
  if (fileKey !== KEY) {
    console.error('IndexNow key file does not match INDEXNOW_KEY.')
    if (STRICT) process.exit(1)
  }
} else {
  console.error(`IndexNow key file public/${KEY}.txt is missing from the build.`)
  if (STRICT) process.exit(1)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `${SITE_URL}/${KEY}.txt`,
  urlList: urls,
}

try {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  })
  console.log(`IndexNow responded: ${response.status} ${response.statusText}`)
  if (!response.ok) {
    const body = await response.text()
    console.error(body.slice(0, 500))
    if (STRICT) process.exit(1)
  }
} catch (error) {
  console.error(`IndexNow request failed: ${error.message}`)
  if (STRICT) process.exit(1)
}

console.log(`Submitted ${urls.length} URLs to IndexNow for ${HOST}.`)
