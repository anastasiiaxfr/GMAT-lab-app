import { practiceTests } from './content.mjs'

export const languages = ['en', 'ru', 'uk']
export const practiceDocuments = practiceTests.flatMap((test) => languages.map((language) => ({
  _type: 'gmatTest', language, section: test.section,
  slug: { _type: 'slug', current: { quant: 'quantitative-reasoning', verbal: 'verbal-reasoning', data: 'data-insights' }[test.section] },
  title: test.title[language], description: test.description[language],
  questions: test.questions.map((question) => ({
    _type: 'gmatQuestion', _key: question._key,
    prompt: question.prompt[language],
    choices: question.choices.map((choice) => choice[language]),
    correct: question.correct
  }))
})))
