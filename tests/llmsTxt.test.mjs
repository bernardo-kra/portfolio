import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { SEO_ROUTES, canonicalUrl } from '../src/seo/routes.ts'

const llms = readFileSync(
  new URL('../public/llms.txt', import.meta.url),
  'utf8'
)

test('llms.txt starts with the site owner as its title', () => {
  assert.match(llms, /^# Bernardo Kraczkowski\n\n> /)
})

test('llms.txt links every indexable page', () => {
  for (const route of SEO_ROUTES) {
    assert.ok(
      llms.includes(`](${canonicalUrl(route.path)})`),
      `${canonicalUrl(route.path)} is missing from public/llms.txt`
    )
  }
})
