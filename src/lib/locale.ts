import type { Language } from './tests'

const strings = {
  en: {
    artQuant: 'Quant', artVerbal: 'Verbal', artData: 'Data Insights',
    nav:'Practice tests', format:'Exam format', start:'Start practice', label:'GMAT EXAM PREP',
    headline:'Train for the GMAT.', accent:'Build your confidence.',
    intro:'Practice Quantitative Reasoning, Verbal Reasoning, and Data Insights. See where you stand and share your progress.',
    full:'Start full practice', browse:'Explore sections', types:'Practice sections',
    choose:'Choose a section to start a 45-minute practice test.',
    questions:'Questions', mins:'min', sections:'sections', time:'Time', section:'Section', total:'Total',
    layout:'GMAT exam format', layoutNote:'Graduate Management Admission Test (GMAT)',
    official:'Official exam structure', studio:'Sanity Studio',
    score:'Practice score', cert:'Practice certificate', result:'Results', copy:'Copy link', copied:'Link copied',
    print:'Print / save PDF', back:'Back', next:'Next question', finish:'See results', exit:'Exit practice',
    correct:'correct', invalid:'This certificate link is invalid.', fullTitle:'Full GMAT practice',
    practiceNote:'Independent GMAT practice. Scores are shown as accuracy percentages.', share:'Share certificate',
    name:'Your name (optional)', nameAction:'Update certificate', close:'Close'
  },
  ru: {
    artQuant: 'Математика', artVerbal: 'Вербальный раздел', artData: 'Анализ данных',
    nav:'Тренировочные тесты', format:'Формат экзамена', start:'Начать тест', label:'ПОДГОТОВКА К GMAT',
    headline:'Готовьтесь к GMAT.', accent:'Тренируйтесь уверенно.',
    intro:'Практикуйтесь в математике, вербальном мышлении и анализе данных. Оценивайте свои результаты и делитесь прогрессом.',
    full:'Начать полный тест', browse:'К разделам', types:'Разделы подготовки',
    choose:'Выберите раздел и начните 45-минутный тест.',
    questions:'Задания', mins:'мин', sections:'раздела', time:'Время', section:'Раздел', total:'Всего',
    layout:'Формат экзамена GMAT', layoutNote:'Graduate Management Admission Test (GMAT)',
    official:'Официальная структура экзамена', studio:'Sanity Studio',
    score:'Тренировочный результат', cert:'Сертификат о прохождении теста', result:'Результаты', copy:'Копировать ссылку', copied:'Ссылка скопирована',
    print:'Печать / сохранить PDF', back:'Назад', next:'Следующий вопрос', finish:'Посмотреть результат', exit:'Выйти из теста',
    correct:'верно', invalid:'Ссылка на сертификат недействительна.', fullTitle:'Полный тренировочный тест GMAT',
    practiceNote:'Независимая подготовка к GMAT. Результаты показаны в процентах правильных ответов.', share:'Поделиться сертификатом',
    name:'Ваше имя (необязательно)', nameAction:'Обновить сертификат', close:'Закрыть'
  },
  uk: {
    artQuant: 'Математика', artVerbal: 'Вербальний розділ', artData: 'Аналіз даних',
    nav:'Тренувальні тести', format:'Формат іспиту', start:'Почати тест', label:'ПІДГОТОВКА ДО GMAT',
    headline:'Готуйтеся до GMAT.', accent:'Тренуйтеся впевнено.',
    intro:'Практикуйте математику, вербальне мислення й аналіз даних. Оцінюйте свої результати й діліться прогресом.',
    full:'Почати повний тест', browse:'До розділів', types:'Розділи підготовки',
    choose:'Оберіть розділ і почніть 45-хвилинний тест.',
    questions:'Завдання', mins:'хв', sections:'розділи', time:'Час', section:'Розділ', total:'Усього',
    layout:'Формат іспиту GMAT', layoutNote:'Graduate Management Admission Test (GMAT)',
    official:'Офіційна структура іспиту', studio:'Sanity Studio',
    score:'Тренувальний результат', cert:'Сертифікат про проходження тесту', result:'Результати', copy:'Копіювати посилання', copied:'Посилання скопійовано',
    print:'Друк / зберегти PDF', back:'Назад', next:'Наступне запитання', finish:'Переглянути результат', exit:'Вийти з тесту',
    correct:'правильно', invalid:'Посилання на сертифікат недійсне.', fullTitle:'Повний тренувальний тест GMAT',
    practiceNote:'Незалежна підготовка до GMAT. Результати показано у відсотках правильних відповідей.', share:'Поділитися сертифікатом',
    name:'Ваше ім’я (необов’язково)', nameAction:'Оновити сертифікат', close:'Закрити'
  }
}

export const locales = { en: 'English', ru: 'Русский', uk: 'Українська' }
export const path = (locale: Language) => locale === 'en' ? '/' : '/' + locale + '/'
export const ui = (locale: Language) => strings[locale]
export const exam = [
  { section:'quant', count:21, title:{en:'Quantitative Reasoning',ru:'Quantitative Reasoning — математика',uk:'Quantitative Reasoning — математика'} },
  { section:'verbal', count:23, title:{en:'Verbal Reasoning',ru:'Verbal Reasoning — вербальное мышление',uk:'Verbal Reasoning — вербальне мислення'} },
  { section:'data', count:20, title:{en:'Data Insights',ru:'Data Insights — анализ данных',uk:'Data Insights — аналіз даних'} }
] as const
