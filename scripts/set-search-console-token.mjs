import fs from 'node:fs'
import path from 'node:path'

const token = process.argv[2]
if (!token) {
  console.error('Usage: node scripts/set-search-console-token.mjs YOUR_VERIFICATION_TOKEN')
  process.exit(1)
}
if (!/^[A-Za-z0-9_-]+$/.test(token)) {
  console.error('Verification token contains unexpected characters.')
  process.exit(1)
}

const file = path.join(process.cwd(), 'index.html')
let html = fs.readFileSync(file, 'utf8')
const tag = `<meta name="google-site-verification" content="${token}" />`
const comment = '<!-- Search Console: add your google-site-verification meta tag here before verifying the domain. -->'

if (/<meta\s+name="google-site-verification"[^>]*>/i.test(html)) {
  html = html.replace(/<meta\s+name="google-site-verification"[^>]*>/i, tag)
} else if (html.includes(comment)) {
  html = html.replace(comment, `${tag}\n    ${comment}`)
} else {
  html = html.replace('</head>', `  ${tag}\n  </head>`)
}

fs.writeFileSync(file, html, 'utf8')
console.log('Google Search Console verification meta tag written to index.html.')
