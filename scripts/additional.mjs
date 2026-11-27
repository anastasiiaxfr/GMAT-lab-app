const tr = (en, ru, uk) => [en, ru, uk]
const numeric = (prompt, answer, step, index) => {
  const correct = index % 5
  return [prompt, Array.from({ length: 5 }, (_, position) =>
    tr(...Array(3).fill(String(answer + (position - correct) * step)))), correct]
}

const quant = [
  ...[12, 15, 18, 21, 24].map((x, i) => numeric(tr(
    `If 4(2x − 3) = ${8*x-12}, what is x?`,
    `Если 4(2x − 3) = ${8*x-12}, чему равен x?`,
    `Якщо 4(2x − 3) = ${8*x-12}, чому дорівнює x?`), x, 2, i)),
  ...[9, 11, 14, 17].map((x, i) => numeric(tr(
    `The mean of four numbers is ${x + 4}. Three numbers are ${x-2}, ${x+1}, and ${x+5}. What is the fourth?`,
    `Среднее четырёх чисел равно ${x+4}. Три числа — ${x-2}, ${x+1} и ${x+5}. Чему равно четвёртое?`,
    `Середнє чотирьох чисел дорівнює ${x+4}. Три числа — ${x-2}, ${x+1} та ${x+5}. Чому дорівнює четверте?`), x+12, 3, i+2)),
  ...[35, 40, 45, 60].map((x, i) => numeric(tr(
    `Two investments are in the ratio 2:5. Their total is $${x*7}. What is the difference, in dollars?`,
    `Два вклада относятся как 2:5. Их сумма — $${x*7}. Какова разница в долларах?`,
    `Два вклади відносяться як 2:5. Їхня сума — $${x*7}. Яка різниця в доларах?`), x*3, x, i+1)),
  ...[6, 8, 9, 12].map((x, i) => numeric(tr(
    `An integer leaves a remainder of 3 when divided by ${x}. What remainder does twice the integer plus 2 leave when divided by ${x}?`,
    `При делении целого числа на ${x} остаток равен 3. Каков остаток от деления удвоенного числа плюс 2 на ${x}?`,
    `При діленні цілого числа на ${x} остача дорівнює 3. Яка остача від ділення подвоєного числа плюс 2 на ${x}?`), 8 % x, 1, Math.min(8 % x, Math.max(i, 13 - 2*x))))
]

const cases = [
  [tr('A bus operator added weekend service. Monthly ridership rose, but weekday boardings remained flat.','Автоперевозчик добавил рейсы по выходным. Месячный пассажиропоток вырос, а число посадок в будни не изменилось.','Перевізник додав рейси у вихідні. Місячний пасажиропотік зріс, а кількість посадок у будні не змінилася.'), [
    tr('Weekend boardings contributed to the increase.','Посадки по выходным внесли вклад в рост.','Посадки у вихідні сприяли зростанню.'),
    tr('Fares fell on weekdays.','Тарифы в будни снизились.','Тарифи в будні знизилися.'),
    tr('Every route gained riders.','Пассажиров стало больше на каждом маршруте.','Пасажирів побільшало на кожному маршруті.'),
    tr('More people rode on weekdays than weekends.','В будни ездило больше людей, чем по выходным.','У будні їздило більше людей, ніж у вихідні.'),
    tr('Most new riders previously drove.','Большинство новых пассажиров раньше ездили на машине.','Більшість нових пасажирів раніше їздили автомобілем.')]],
  [tr('A bookstore raised prices and sold fewer books in June. Total book revenue stayed the same.','Книжный магазин поднял цены и продал меньше книг в июне. Общая выручка от книг не изменилась.','Книгарня підвищила ціни й продала менше книжок у червні. Загальна виручка від книжок не змінилася.'), [
    tr('Average revenue per book rose.','Средняя выручка с книги выросла.','Середня виручка з книжки зросла.'),
    tr('The store’s profit stayed the same.','Прибыль магазина не изменилась.','Прибуток книгарні не змінився.'),
    tr('Every title sold fewer copies.','Каждое издание продавалось хуже.','Кожне видання продавалося гірше.'),
    tr('Demand will fall again next month.','Спрос вновь упадёт в следующем месяце.','Попит знову впаде наступного місяця.'),
    tr('The store added new titles.','Магазин добавил новые издания.','Книгарня додала нові видання.')]],
  [tr('A company trained half its support staff on a new tool. Only trained staff were allowed to use the tool during the trial.','Компания обучила половину сотрудников поддержки пользоваться новым инструментом. Во время испытания его разрешили использовать только обученным.','Компанія навчила половину працівників підтримки користуватися новим інструментом. Під час випробування ним могли користуватися лише навчені.'), [
    tr('Anyone who used the tool during the trial had been trained.','Каждый, кто использовал инструмент во время испытания, прошёл обучение.','Кожен, хто користувався інструментом під час випробування, пройшов навчання.'),
    tr('All trained staff used the tool.','Все обученные сотрудники использовали инструмент.','Усі навчені працівники користувалися інструментом.'),
    tr('The tool reduced response time.','Инструмент сократил время ответа.','Інструмент скоротив час відповіді.'),
    tr('The trained group was chosen randomly.','Обученную группу выбрали случайно.','Навчену групу обрали випадково.'),
    tr('All staff wanted to participate.','Весь персонал хотел участвовать.','Усі працівники хотіли взяти участь.')]],
  [tr('A museum extended evening hours. The total number of visits increased, while the number of paid tickets fell.','Музей продлил вечерние часы. Число визитов выросло, а количество платных билетов сократилось.','Музей подовжив вечірні години. Кількість відвідувань зросла, а платних квитків поменшало.'), [
    tr('Visits without a paid ticket increased.','Число посещений без платного билета увеличилось.','Кількість відвідувань без платного квитка збільшилася.'),
    tr('Every evening visitor entered free.','Все вечерние посетители вошли бесплатно.','Усі вечірні відвідувачі увійшли безкоштовно.'),
    tr('Ticket revenue rose.','Выручка от билетов выросла.','Виручка від квитків зросла.'),
    tr('The museum eliminated discounts.','Музей отменил скидки.','Музей скасував знижки.'),
    tr('Daytime visits were unchanged.','Дневные посещения не изменились.','Денні відвідування не змінилися.')]]
]

const topics = [
  [tr('office plants','растения в офисе','рослини в офісі'),tr('employees reported less stress','сотрудники сообщили о снижении стресса','працівники повідомили про зменшення стресу'),tr('workloads decreased at the same time','нагрузка одновременно снизилась','навантаження одночасно зменшилося')],
  [tr('a new checkout page','новую страницу оплаты','нову сторінку оплати'),tr('more shoppers completed purchases','больше покупателей завершили покупки','більше покупців завершили покупки'),tr('the store also began offering free shipping','магазин одновременно ввёл бесплатную доставку','магазин одночасно запровадив безкоштовну доставку')],
  [tr('a reading app','приложение для чтения','застосунок для читання'),tr('students read more books','ученики прочитали больше книг','учні прочитали більше книжок'),tr('the school doubled its reading requirement','школа удвоила обязательный объём чтения','школа подвоїла обов’язковий обсяг читання')],
  [tr('a new packaging design','новый дизайн упаковки','новий дизайн паковання'),tr('orders increased','заказы выросли','замовлень побільшало'),tr('a competing product was withdrawn','конкурирующий товар сняли с продажи','конкурентний товар зняли з продажу')],
  [tr('standing desks','столы для работы стоя','столи для роботи стоя'),tr('absences declined','пропусков стало меньше','пропусків поменшало'),tr('a flu outbreak ended that week','на той неделе закончилась вспышка гриппа','того тижня закінчився спалах грипу')],
  [tr('online booking','онлайн-запись','онлайн-запис'),tr('appointments increased','записей стало больше','записів побільшало'),tr('a nearby clinic closed','соседняя клиника закрылась','сусідня клініка закрилася')],
  [tr('bike racks','велопарковки','велопарковки'),tr('cycling to work increased','сотрудники чаще ездили на работу на велосипеде','працівники частіше їздили на роботу велосипедом'),tr('the city opened a protected bike lane','город открыл защищённую велополосу','місто відкрило захищену велосмугу')]
]

const verbal = [
  ...cases.map(([passage, choices], i) => {
    const question = tr('Which inference is supported?', 'Какой вывод подтверждается?', 'Який висновок підтверджується?')
    return [passage.map((text, j) => text + ' ' + question[j]), [...choices.slice(5-i), ...choices.slice(0, 5-i)], i]
  }),
  ...topics.map(([change, outcome, alternative], i) => {
    const prompt = tr(
      `An organization introduced ${change[0]}. Afterward, ${outcome[0]}. A manager credits the change. Which finding most weakens that conclusion?`,
      `Организация внедрила ${change[1]}. После этого ${outcome[1]}. Руководитель считает причиной нововведение. Какой факт сильнее всего ослабляет вывод?`,
      `Організація запровадила ${change[2]}. Після цього ${outcome[2]}. Керівник вважає причиною нововведення. Який факт найбільше послаблює висновок?`)
    const distractors = [
      tr('The change was announced internally.', 'О нововведении объявили внутри организации.', 'Про нововведення оголосили в організації.'),
      tr('The manager measured the outcome monthly.', 'Руководитель измерял результат ежемесячно.', 'Керівник вимірював результат щомісяця.'),
      tr('The report was published on a Friday.', 'Отчёт опубликовали в пятницу.', 'Звіт опублікували в п’ятницю.'),
      tr('The organization discussed the change for weeks.', 'Организация обсуждала нововведение несколько недель.', 'Організація обговорювала нововведення кілька тижнів.')
    ]
    const correct = (i + 2) % 5
    distractors.splice(correct, 0, alternative)
    return [prompt, distractors, correct]
  }),
  ...[
    tr('approved budgets','утверждённые бюджеты','затверджені бюджети'),
    tr('accepted manuscripts','принятые рукописи','прийняті рукописи'),
    tr('licensed suppliers','лицензированные поставщики','ліцензовані постачальники'),
    tr('completed contracts','завершённые договоры','завершені договори'),
    tr('eligible applications','допущенные заявки','допущені заявки'),
    tr('verified transactions','подтверждённые операции','підтверджені операції'),
    tr('certified laboratories','сертифицированные лаборатории','сертифіковані лабораторії'),
    tr('registered teams','зарегистрированные команды','зареєстровані команди')
  ].map((item, i) => {
    const prompt = tr(
      `The archive contains all ${item[0]}. It also contains records from other categories. One record appears in the archive. What can be concluded about it?`,
      `В архиве есть все ${item[1]}, а также записи других категорий. Одна запись обнаружена в архиве. Какой вывод можно сделать?`,
      `В архіві є всі ${item[2]}, а також записи інших категорій. Один запис виявлено в архіві. Який висновок можна зробити?`)
    const choices = [
      tr('It necessarily belongs to the named category.','Она обязательно относится к названной категории.','Він обов’язково належить до названої категорії.'),
      tr('It belongs to at least two categories.','Она относится минимум к двум категориям.','Він належить щонайменше до двох категорій.'),
      tr('Its category cannot be determined from the information given.','По этим данным определить её категорию нельзя.','За цими даними визначити його категорію неможливо.'),
      tr('It was recently added to the archive.','Она недавно добавлена в архив.','Його нещодавно додано до архіву.'),
      tr('It comes from a different category.','Она относится к другой категории.','Він належить до іншої категорії.')
    ]
    const shift = i % 5
    return [prompt, [...choices.slice(shift), ...choices.slice(0, shift)], (7 - shift) % 5]
  })
]

const data = [
  ...[5, 6, 8, 9, 12, 15].map((x, i) => numeric(tr(
    `A product’s unit sales were ${20*x} in Q1 and ${25*x} in Q2. Q2 returns were ${2*x} units. By how many units did Q2 net sales exceed Q1 gross sales?`,
    `В первом квартале продали ${20*x} единиц товара, во втором — ${25*x}. Во втором квартале вернули ${2*x}. На сколько чистые продажи второго квартала выше валовых продаж первого?`,
    `У першому кварталі продали ${20*x} одиниць товару, у другому — ${25*x}. У другому повернули ${2*x}. На скільки чисті продажі другого кварталу перевищили валові продажі першого?`), 3*x, x/2, i)),
  ...[10, 12, 14, 16, 18].map((x, i) => numeric(tr(
    `A survey collected ${10*x} responses. Group A supplied ${4*x} responses, of which half were positive. Group B supplied all remaining responses, of which one third were positive. What percent of all responses were positive?`,
    `Опрос собрал ${10*x} ответов. Группа A дала ${4*x} ответов, половина положительные. Группа B дала остальные ответы, треть положительные. Какой процент всех ответов был положительным?`,
    `Опитування зібрало ${10*x} відповідей. Група A дала ${4*x} відповідей, половина позитивні. Група B дала решту відповідей, третина позитивні. Який відсоток усіх відповідей був позитивним?`), 40, 5, i+1)),
  ...[16, 20, 24, 28, 32].map((x, i) => numeric(tr(
    `A warehouse logged ${5*x} orders in May. A chart shows that 25% were express. Of the express orders, ${x/4} arrived late. How many express orders arrived on time?`,
    `В мае склад зарегистрировал ${5*x} заказов, из них 25% срочные. Из срочных заказов ${x/4} прибыли с опозданием. Сколько срочных заказов прибыли вовремя?`,
    `У травні склад зареєстрував ${5*x} замовлень, із них 25% термінові. З термінових замовлень ${x/4} прибули із запізненням. Скільки термінових замовлень прибули вчасно?`), x, 3, i+2))
]

export const additional = { quant, verbal, data }
