import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createClient } from '@sanity/client'
import { practiceDocuments } from './documents.mjs'

const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset } = process.env
if (!projectId || !dataset) throw new Error('Set SANITY_PROJECT_ID and SANITY_DATASET in .env.')

const config = await readFile(join(homedir(), '.config/sanity/config.json'), 'utf8').then(JSON.parse).catch(() => ({}))
const token = process.env.SANITY_API_WRITE_TOKEN || config.authToken
if (!token) throw new Error('Sign in with the Sanity CLI or set SANITY_API_WRITE_TOKEN.')

const client = createClient({
  projectId, dataset, apiVersion: '2025-02-19',
  token, useCdn: false, perspective: 'published', timeout: 15000, maxRetries: 0
})
const existing = await client.fetch('*[_type == "gmatTest"]{_id, language, "slug": slug.current}')
const transaction = client.transaction()
let count = 0
for (const slug of new Set(practiceDocuments.map((doc) => doc.slug.current))) {
  const group = practiceDocuments.filter((doc) => doc.slug.current === slug)
  const missing = group.filter((doc) => !existing.some((item) => item.slug === slug && item.language === doc.language))
  if (missing.length === 0) continue
  if (missing.length !== group.length) throw new Error(`Some translations of ${slug} already exist. Link the remaining translations in Studio.`)
  const translations = group.map((doc) => {
    const id = randomUUID()
    transaction.create({ ...doc, _id: id })
    return { _key: randomUUID(), _type: 'internationalizedArrayReferenceValue', language: doc.language,
      value: { _type: 'reference', _ref: id } }
  })
  transaction.create({ _type: 'translation.metadata', schemaTypes: ['gmatTest'], translations })
  count += group.length
}
if (count) await transaction.commit({ visibility: 'sync' })
console.log(`Created ${count} localized tests. ${practiceDocuments.length - count} already present.`)
