import { createClient } from '@sanity/client'
import { practiceDocuments } from '../../scripts/documents.mjs'

export type Section = 'quant' | 'verbal' | 'data'
export type Language = 'en' | 'ru' | 'uk'
type TestDocument = {
  language: Language
  section: Section
  slug: { current: string }
  title: string
  description: string
  questions: { prompt: string; choices: string[]; correct: string }[]
}
export type Quiz = {
  id: string
  section: Section
  title: string
  description: string
  questions: { prompt: string; choices: string[]; correct: number }[]
}
const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset } = import.meta.env

async function loadTests(): Promise<TestDocument[]> {
  if (!projectId || !dataset) return practiceDocuments as TestDocument[]
  try {
    const client = createClient({
      projectId, dataset, apiVersion: '2025-02-19',
      token: import.meta.env.SANITY_API_READ_TOKEN || undefined,
      useCdn: false, timeout: 4000, maxRetries: 0
    })
    return await client.fetch<TestDocument[]>(
      '*[_type == "gmatTest" && language in ["en","ru","uk"] && section in ["quant","verbal","data"] && defined(slug.current) && count(questions) > 0] | order(title asc){language, section, slug, title, description, questions[]{prompt, choices, correct}}'
    )
  } catch {
    console.warn('Sanity is unavailable. Building with the bundled practice tests.')
    return practiceDocuments as TestDocument[]
  }
}
let pending: Promise<TestDocument[]> | undefined

export async function getQuizzes(locale: Language): Promise<Quiz[]> {
  const documents = await (pending ??= loadTests())
  return documents.filter((doc) => doc.language === locale).flatMap((doc) => {
    const questions = doc.questions.flatMap(({ prompt, choices, correct: key }) => {
      const correct = /^a[0-7]$/.test(key) ? Number(key.slice(1)) : -1
      return prompt && choices?.length >= 2 && choices.every(Boolean) && correct >= 0 && correct < choices.length
        ? [{ prompt, choices, correct }] : []
    })
    return doc.title && questions.length ? [{
      id: doc.slug.current, section: doc.section, title: doc.title, description: doc.description, questions
    }] : []
  }).sort((a, b) => ['quant','verbal','data'].indexOf(a.section) - ['quant','verbal','data'].indexOf(b.section))
}
