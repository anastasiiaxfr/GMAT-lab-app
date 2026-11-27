import { additional } from './additional.mjs'

const localized = ([en, ru, uk]) => ({ _type: 'localizedText', en, ru, uk })
const same = (text) => [text, text, text]
const options = (...values) => values.map(same)
const tests = [
  ['quant', ['Quantitative Reasoning','Количественное мышление','Кількісне мислення'],
    ['Solve problems using arithmetic, algebra, and number properties.','Решайте задачи по арифметике, алгебре и свойствам чисел.','Розв’язуйте задачі з арифметики, алгебри та властивостей чисел.'], [
    [['A jacket costs $120. After a 25% discount, its price increases by 20%. What is its final price?','Куртка стоит $120. После скидки 25% цена повышается на 20%. Какова итоговая цена?','Куртка коштує $120. Після знижки 25% ціна зростає на 20%. Яка кінцева ціна?'], options('$90','$96','$108','$114','$120'), 2],
    [['If 3x + 2y = 22 and x − y = 4, what is x?','Если 3x + 2y = 22 и x − y = 4, чему равен x?','Якщо 3x + 2y = 22 і x − y = 4, чому дорівнює x?'], options('4','5','6','7','8'), 2],
    [['Two machines produce 18 and 24 parts per hour. How many minutes will they take together to produce 63 parts?','Два станка выпускают 18 и 24 детали в час. За сколько минут они вместе изготовят 63 детали?','Два верстати виготовляють 18 і 24 деталі за годину. За скільки хвилин вони разом виготовлять 63 деталі?'], options('60','75','84','90','105'), 3],
    [['What is the remainder when 7³ is divided by 5?','Каков остаток от деления 7³ на 5?','Яка остача від ділення 7³ на 5?'], options('0','1','2','3','4'), 3]
  ]],
  ['verbal', ['Verbal Reasoning','Вербальное мышление','Вербальне мислення'],
    ['Evaluate arguments and understand what a passage actually supports.','Анализируйте аргументы и делайте выводы из текста.','Аналізуйте аргументи й робіть висновки з тексту.'], [
    [['A café extended its hours and its sales rose. The owner concludes that the extra hours caused the increase. Which finding most weakens this conclusion?','Кафе продлило часы работы, и продажи выросли. Владелец считает, что рост вызван продлением графика. Какой факт сильнее всего ослабляет вывод?','Кафе подовжило години роботи, і продажі зросли. Власник вважає, що зростання спричинила зміна графіка. Який факт найбільше послаблює висновок?'], [
      ['The staff schedule changed.','График персонала изменился.','Графік персоналу змінився.'],
      ['Almost all additional sales came during the original hours after a nearby café closed.','Почти весь рост пришёлся на прежние часы после закрытия соседнего кафе.','Майже весь приріст припав на попередні години після закриття сусіднього кафе.'],
      ['The café posted its hours online.','Кафе опубликовало график в интернете.','Кафе опублікувало графік в інтернеті.'],
      ['Some customers ordered takeout.','Некоторые гости заказывали еду навынос.','Деякі гості замовляли їжу із собою.'],
      ['The price of coffee stayed the same.','Цена кофе не изменилась.','Ціна кави не змінилася.']], 1],
    [['All reports approved by Mira were reviewed by Lee. One report was never reviewed by Lee. What follows?','Все отчёты, одобренные Мирой, проверил Ли. Один отчёт Ли не проверял. Что из этого следует?','Усі звіти, схвалені Мірою, перевірив Лі. Один звіт Лі не перевіряв. Що з цього випливає?'], [
      ['Mira approved that report.','Мира одобрила этот отчёт.','Міра схвалила цей звіт.'],
      ['The report contains errors.','В отчёте есть ошибки.','У звіті є помилки.'],
      ['Mira did not approve that report.','Мира не одобрила этот отчёт.','Міра не схвалила цей звіт.'],
      ['Lee reviewed every report.','Ли проверил все отчёты.','Лі перевірив усі звіти.'],
      ['Nobody reviewed the report.','Никто не проверил отчёт.','Ніхто не перевірив звіт.']], 2],
    [['A study found that commuters who cycle arrive earlier on average. What must be checked before recommending cycling as the cause of earlier arrivals?','По данным исследования, велосипедисты в среднем приезжают раньше. Что следует проверить, прежде чем считать велосипед причиной раннего прибытия?','За даними дослідження, велосипедисти в середньому приїжджають раніше. Що слід перевірити, перш ніж вважати велосипед причиною раннього прибуття?'], [
      ['Whether cyclists start their trips earlier.','Выезжают ли велосипедисты раньше.','Чи виїжджають велосипедисти раніше.'],
      ['What color the bicycles are.','Какого цвета велосипеды.','Якого кольору велосипеди.'],
      ['Whether all cyclists own helmets.','У всех ли есть шлемы.','Чи всі мають шоломи.'],
      ['Who published the article.','Кто опубликовал статью.','Хто опублікував статтю.'],
      ['Whether the study used printed forms.','Использовали ли печатные анкеты.','Чи використовували друковані анкети.']], 0],
    [['A library introduced online reservations. Visits declined, but total borrowing rose because more books were picked up per visit. What is supported?','Библиотека ввела онлайн-бронирование. Число визитов упало, но выдача выросла: за визит брали больше книг. Какой вывод подтверждается?','Бібліотека запровадила онлайн-бронювання. Кількість візитів впала, але видача зросла: за візит брали більше книжок. Який висновок підтверджується?'], [
      ['Every visitor used online reservations.','Все посетители бронировали онлайн.','Усі відвідувачі бронювали онлайн.'],
      ['Fewer books were borrowed overall.','В целом книг выдали меньше.','Загалом книжок видали менше.'],
      ['The library reduced its hours.','Библиотека сократила часы работы.','Бібліотека скоротила години роботи.'],
      ['Fewer visits can coexist with increased borrowing.','Выдача книг может расти при меньшем числе визитов.','Видача книжок може зростати за меншої кількості візитів.'],
      ['Each visitor borrowed the same number of books.','Все брали одинаковое число книг.','Усі брали однакову кількість книжок.']], 3]
  ]],
  ['data', ['Data Insights','Анализ данных','Аналіз даних'],
    ['Interpret tables, compare metrics, and judge whether information is sufficient.','Интерпретируйте таблицы, сравнивайте показатели и оценивайте достаточность данных.','Інтерпретуйте таблиці, порівнюйте показники та визначайте достатність даних.'], [
    [['Branch A converted 36 of 120 inquiries. Branch B converted 45 of 180. By how many percentage points did A exceed B?','Филиал A получил 36 заказов из 120 запросов, филиал B — 45 из 180. На сколько процентных пунктов A опередил B?','Філія A отримала 36 замовлень зі 120 запитів, філія B — 45 зі 180. На скільки відсоткових пунктів A випередила B?'], options('3','5','8','12','20'), 1],
    [['A shop sold 60 items in January, 90 in February, and 150 in March. What share of quarterly sales occurred in March?','Магазин продал 60 товаров в январе, 90 в феврале и 150 в марте. Какая доля продаж за квартал пришлась на март?','Магазин продав 60 товарів у січні, 90 у лютому та 150 у березні. Яка частка продажів за квартал припала на березень?'], options('30%','40%','45%','50%','60%'), 3],
    [['Team A resolved 40 tickets in 5 hours; B resolved 54 in 6; C resolved 70 in 10. Which team resolved the most tickets per hour?','Команда A закрыла 40 заявок за 5 часов, B — 54 за 6, C — 70 за 10. У какой команды выше результат за час?','Команда A закрила 40 заявок за 5 годин, B — 54 за 6, C — 70 за 10. У якої команди найвищий результат за годину?'], [same('A'),same('B'),same('C'),['A and B','A и B','A і B'],['All three','Все три','Усі три']], 1],
    [['In a group of 40 learners, 24 study math and 18 study logic. If 8 study both, how many study neither?','Из 40 учащихся 24 изучают математику, 18 — логику, а 8 — оба предмета. Сколько не изучают ни одного?','Із 40 учнів 24 вивчають математику, 18 — логіку, а 8 — обидва предмети. Скільки не вивчають жодного?'], options('2','4','6','8','10'), 2]
  ]]
]

export const practiceTests = tests.map(([section, title, description, questions]) => ({
  _type: 'practiceTest', section, title: localized(title), description: localized(description),
  questions: [...questions, ...additional[section]].map(([prompt, answers, correct], index) => ({
    _type: 'question', _key: 'q' + index, prompt: localized(prompt),
    choices: answers.map((answer, position) => ({
      ...localized(answer), _key: 'a' + position
    })),
    correct: 'a' + correct
  }))
}))
