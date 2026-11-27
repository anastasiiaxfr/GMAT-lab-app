import type { APIRoute } from 'astro'
import { policyIds } from '../lib/legal'
import { locales, path } from '../lib/locale'
import { getQuizzes, type Language } from '../lib/tests'

const xmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }

export const GET: APIRoute = async ({ site, url }) => {
  const paths = await Promise.all((Object.keys(locales) as Language[]).map(async (language) => {
    const root = path(language)
    const quizzes = await getQuizzes(language)
    return [
      root,
      ...quizzes.map(({ id }) => root + 'practice/' + encodeURIComponent(id) + '/'),
      ...policyIds.map((id) => root + 'legal/' + id + '/')
    ]
  }))
  const locations = paths.flat().map((path) =>
    new URL(path, site ?? url).href.replace(/[&<>"']/g, (character) =>
      xmlEntities[character as keyof typeof xmlEntities]
    )
  )
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations.map((location) => `  <url><loc>${location}</loc></url>`),
    '</urlset>',
    ''
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
