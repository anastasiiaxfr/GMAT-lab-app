import { defineField, defineType, type SlugValidationContext } from 'sanity'

export const languages = [
  { id: 'en', title: 'EN · English' },
  { id: 'ru', title: 'РУ · Русский' },
  { id: 'uk', title: 'УКР · Українська' }
]

async function isUniqueInLanguage(slug: string, { document, getClient }: SlugValidationContext) {
  if (!document?.language) return true
  return getClient({ apiVersion: '2025-02-19' }).fetch(
    '!defined(*[!sanity::versionOf($id) && _type == $type && slug.current == $slug && language == $language][0]._id)',
    { id: document._id.replace(/^drafts\./, ''), type: document._type, slug, language: document.language }
  )
}

const question = defineType({
  name: 'gmatQuestion', title: 'Question', type: 'object',
  fields: [
    defineField({ name: 'prompt', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({
      name: 'choices', type: 'array', of: [{ type: 'string', validation: (r) => r.required() }],
      validation: (r) => r.required().min(2).max(8).unique()
    }),
    defineField({
      name: 'correct', title: 'Correct option (A–H)', type: 'string',
      options: { list: Array.from('ABCDEFGH', (title, index) => ({ title, value: 'a' + index })) },
      validation: (r) => r.required().custom((value, context) => {
        const choices = (context.parent as { choices?: unknown[] })?.choices
        return Number(value?.slice(1)) < (choices?.length ?? 0) || 'Choose an existing option.'
      })
    })
  ],
  preview: { select: { title: 'prompt' } }
})

const practiceTest = defineType({
  name: 'gmatTest', title: 'GMAT practice test', type: 'document',
  fields: [
    defineField({ name: 'language', type: 'string', readOnly: true, hidden: true, validation: (r) => r.required() }),
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug', type: 'slug', options: { source: 'title', isUnique: isUniqueInLanguage },
      validation: (r) => r.required()
    }),
    defineField({ name: 'description', type: 'text', rows: 2, validation: (r) => r.required() }),
    defineField({
      name: 'section', type: 'string', validation: (r) => r.required(),
      options: { list: [{ title: 'Quantitative Reasoning', value: 'quant' }, { title: 'Verbal Reasoning', value: 'verbal' }, { title: 'Data Insights', value: 'data' }] }
    }),
    defineField({ name: 'questions', type: 'array', of: [{ type: 'gmatQuestion' }], validation: (r) => r.required().min(1) })
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current' } }
})

export const schemaTypes = [question, practiceTest]
