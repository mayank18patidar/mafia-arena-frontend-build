import { readFile } from 'node:fs/promises'
import pg from 'pg'

const file = process.argv[2]
const rawUrl = process.env.POSTGRES_URL_NON_POOLING
if (!file || !rawUrl) {
  console.error('Usage: POSTGRES_URL_NON_POOLING=... node scripts/run-migration.mjs <file.sql>')
  process.exit(1)
}

const url = new URL(rawUrl)
url.searchParams.delete('sslmode')
url.searchParams.delete('supa')

const client = new pg.Client({ connectionString: url.toString(), ssl: { rejectUnauthorized: false } })
await client.connect()
try {
  await client.query(await readFile(file, 'utf8'))
  console.log(`Applied ${file}`)
} finally {
  await client.end()
}
