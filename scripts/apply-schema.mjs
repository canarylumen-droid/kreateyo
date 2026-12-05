import fs from 'node:fs'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error('DATABASE_URL is not set. Fill .env from .env.example first.')
  process.exit(1)
}

const file = path.join(process.cwd(), 'db', 'schema.sql')
const raw = fs.readFileSync(file, 'utf8')
const statements = raw
  .replace(/--.*$/gm, '')
  .split(/;\s*(?:\r?\n|$)/)
  .map((statement) => statement.trim())
  .filter(Boolean)

const sql = neon(databaseUrl)

for (const statement of statements) {
  await sql.query(statement)
}

console.log(`Applied ${statements.length} schema statement${statements.length === 1 ? '' : 's'}.`)
