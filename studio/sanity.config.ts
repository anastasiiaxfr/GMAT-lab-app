import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { documentInternationalization } from '@sanity/document-internationalization'
import { languages, schemaTypes } from './schemaTypes'
import { sanityEnv } from './sanity.env'

export default defineConfig({
  name: 'gmat-lab',
  title: 'GMAT Lab',
  ...sanityEnv,
  plugins: [
    documentInternationalization({ supportedLanguages: languages, schemaTypes: ['gmatTest'] }),
    structureTool({
      structure: (S) => S.list().title('Tests by language').items(languages.map(({ id, title }) =>
        S.listItem().id(id).title(title).child(
          S.documentList().title(title).schemaType('gmatTest')
            .filter('_type == "gmatTest" && language == $language').params({ language: id })
            .defaultOrdering([{ field: 'title', direction: 'asc' }])
            .initialValueTemplates([S.initialValueTemplateItem('gmatTest-language', { language: id })])
        )
      ))
    })
  ],
  schema: {
    types: schemaTypes,
    templates: (previous) => [...previous.filter((template) => template.id !== 'gmatTest'), {
      id: 'gmatTest-language', title: 'GMAT practice test', schemaType: 'gmatTest',
      parameters: [{ name: 'language', title: 'Language', type: 'string' }],
      value: ({ language }) => ({ language })
    }]
  }
})
