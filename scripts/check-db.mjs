import { neon } from '@neondatabase/serverless'

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error('DATABASE_URL is not set. Fill .env from .env.example first.')
  process.exit(1)
}

const sql = neon(databaseUrl)

try {
  await sql`select 1 as ok`
  console.log('Neon connection: OK')
} catch (error) {
  console.error('Neon connection failed:', error?.message || error)
  process.exit(1)
}

try {
  const rows = await sql`select count(*)::int as count from leads`
  console.log(`leads table: OK (${rows[0]?.count ?? 0} rows)`)
} catch (error) {
  console.error('leads table check failed. Run db/schema.sql in Neon:', error?.message || error)
  process.exit(1)
}
