import { mkdir, writeFile } from 'node:fs/promises'
import { neon } from '@neondatabase/serverless'

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error('DATABASE_URL is not set. Run: node --env-file=.env scripts/export-leads.mjs')
  process.exit(1)
}

const csvCell = (value) => {
  let text =
    value == null
      ? ''
      : typeof value === 'object'
        ? JSON.stringify(value)
        : String(value)
  if (/^[=+\-@]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

const sql = neon(databaseUrl)
const rows = await sql`
  select id, created_at, source, name, email, company, revenue, plan, timeline,
         message, page, status, metadata
  from leads
  order by created_at desc
`

const columns = [
  'id',
  'created_at',
  'source',
  'name',
  'email',
  'company',
  'revenue',
  'plan',
  'timeline',
  'message',
  'page',
  'status',
  'metadata',
]
const csv = [
  columns.join(','),
  ...rows.map((row) => columns.map((column) => csvCell(row[column])).join(',')),
].join('\n')

const date = new Date().toISOString().slice(0, 10)
await mkdir('data', { recursive: true })
const file = `data/leads-${date}.csv`
await writeFile(file, `${csv}\n`, 'utf8')
console.log(`Exported ${rows.length} lead${rows.length === 1 ? '' : 's'} to ${file}`)
