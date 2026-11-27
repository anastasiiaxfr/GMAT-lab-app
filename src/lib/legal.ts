import type { Language } from './tests'

export const policyIds = ['terms', 'privacy', 'cookies'] as const
export type PolicyId = typeof policyIds[number]
type Policy = { title: string; sections: { heading: string; text: string }[] }

export const policies: Record<Language, Record<PolicyId, Policy>> = {
  en: {
    terms: { title: 'Terms & Conditions', sections: [
      { heading: 'Using GMAT Lab', text: 'GMAT Lab provides independently written practice questions for personal study. GMAT is a trademark of the Graduate Management Admission Council (GMAC). GMAC does not sponsor or endorse GMAT Lab.' },
      { heading: 'Practice results', text: 'Your practice score is the percentage of correct answers in a practice section. Certificates record your practice result and may be shared or printed. Official GMAT scores and credentials are issued separately by GMAC.' },
      { heading: 'Sharing responsibly', text: 'Enter only names you have permission to share. Check your certificate before publishing its link. People who have the link and access to the site can view the name and result shown on it.' },
      { heading: 'Availability', text: 'Questions and site features may change. Browser storage limits and your network connection affect access to saved offline content and external sharing services.' }
    ] },
    privacy: { title: 'Privacy Policy', sections: [
      { heading: 'Practice and certificates', text: 'Your answers and timer run in your browser. GMAT Lab does not maintain a separate account or results database. Adding your name to a certificate is optional.' },
      { heading: 'Certificate links', text: 'A certificate link contains the section, score, and the name you enter. Recipients with site access can open it. The URL may also be visible to the hosting service, the social network you choose, and anyone who receives or forwards it. You can leave the name blank or save a PDF to share separately.' },
      { heading: 'Hosting and external services', text: 'The hosting platform may process request information and provide sign-in to restrict site access. Sanity supplies published practice content when the site is built. LinkedIn, Facebook and X receive information when you open their share links. Those services handle data under their own policies.' },
      { heading: 'Storage and removal', text: 'You can clear GMAT Lab site data in your browser to remove offline copies from this device. Copies of a certificate link or PDF already shared are managed by their recipients and the services where they were posted.' }
    ] },
    cookies: { title: 'Cookie Policy', sections: [
      { heading: 'Cookies and sign-in', text: 'The GMAT Lab application does not set advertising or analytics cookies. The hosting platform may use cookies to maintain a signed-in session and control access to the site.' },
      { heading: 'Offline storage', text: 'A service worker stores practice pages and assets in your browser cache so the app can open offline after its first online visit. This cache stores site files. Your answers and timer are kept in memory during the attempt.' },
      { heading: 'Managing storage', text: 'Your browser settings let you view or clear cookies and site data. Clearing site data removes downloaded practice pages, which the app can download again when you next visit online.' }
    ] }
  },
  ru: {
    terms: { title: 'Условия использования', sections: [
      { heading: 'Использование GMAT Lab', text: 'GMAT Lab предоставляет самостоятельно составленные задания для личной подготовки. GMAT — товарный знак Graduate Management Admission Council (GMAC). GMAC не спонсирует и не одобряет GMAT Lab.' },
      { heading: 'Результаты тренировок', text: 'Тренировочный результат — доля правильных ответов в разделе. Сертификат фиксирует этот результат. Им можно поделиться или его можно распечатать. Официальные результаты GMAT выдаёт GMAC.' },
      { heading: 'Публикация сертификата', text: 'Вводите только те имена, которыми имеете право делиться. Проверьте сертификат до публикации ссылки. Имя и результат доступны людям, у которых есть ссылка и доступ к сайту.' },
      { heading: 'Доступность', text: 'Задания и функции сайта могут меняться. Доступность офлайн-материалов и внешних сервисов зависит от настроек браузера и сетевого подключения.' }
    ] },
    privacy: { title: 'Политика конфиденциальности', sections: [
      { heading: 'Тесты и сертификаты', text: 'Ответы и таймер обрабатываются в браузере. У GMAT Lab нет отдельной системы аккаунтов или базы результатов. Имя в сертификате указывать необязательно.' },
      { heading: 'Ссылки на сертификаты', text: 'Ссылка содержит раздел, балл и имя, если вы его указали. Ссылка открывается у получателей с доступом к сайту. URL может быть виден хостингу, выбранной соцсети и людям, которые получают или пересылают ссылку. Можно оставить имя пустым или сохранить PDF и поделиться им отдельно.' },
      { heading: 'Хостинг и внешние сервисы', text: 'Хостинг может обрабатывать данные запросов и использовать вход в аккаунт для ограничения доступа. Sanity передаёт опубликованные задания при сборке сайта. LinkedIn, Facebook и X получают данные при переходе по ссылкам публикации и обрабатывают их по своим правилам.' },
      { heading: 'Хранение и удаление', text: 'Очистка данных сайта в браузере удаляет офлайн-копии с устройства. Уже опубликованные ссылки или PDF хранятся у получателей и в сервисах, где ими поделились.' }
    ] },
    cookies: { title: 'Политика использования файлов cookie', sections: [
      { heading: 'Cookie и вход в аккаунт', text: 'Приложение GMAT Lab не устанавливает рекламные или аналитические cookie. Хостинг может использовать cookie для входа в аккаунт и контроля доступа к сайту.' },
      { heading: 'Офлайн-хранилище', text: 'Сервис-воркер сохраняет страницы тестов и файлы сайта в кэше браузера для работы без интернета после первого посещения. Ответы и таймер хранятся в памяти во время прохождения теста.' },
      { heading: 'Управление хранилищем', text: 'Просмотреть или очистить cookie и данные сайта можно в настройках браузера. Очистка удалит сохранённые тесты. Приложение сможет загрузить их снова при следующем посещении с интернетом.' }
    ] }
  },
  uk: {
    terms: { title: 'Умови використання', sections: [
      { heading: 'Використання GMAT Lab', text: 'GMAT Lab пропонує самостійно створені завдання для особистої підготовки. GMAT — торговельна марка Graduate Management Admission Council (GMAC). GMAC не спонсорує й не схвалює GMAT Lab.' },
      { heading: 'Тренувальні результати', text: 'Тренувальний результат — частка правильних відповідей у розділі. Сертифікат фіксує цей результат. Ним можна поділитися або роздрукувати його. Офіційні результати GMAT видає GMAC.' },
      { heading: 'Публікація сертифіката', text: 'Указуйте лише імена, якими маєте право ділитися. Перевірте сертифікат перед публікацією посилання. Ім’я та результат доступні людям, які мають посилання й доступ до сайту.' },
      { heading: 'Доступність', text: 'Завдання та функції сайту можуть змінюватися. Доступність офлайн-матеріалів і зовнішніх сервісів залежить від налаштувань браузера та інтернет-з’єднання.' }
    ] },
    privacy: { title: 'Політика конфіденційності', sections: [
      { heading: 'Тести й сертифікати', text: 'Відповіді й таймер обробляються у браузері. GMAT Lab не має окремої системи облікових записів або бази результатів. Ім’я в сертифікаті вказувати необов’язково.' },
      { heading: 'Посилання на сертифікати', text: 'Посилання містить розділ, бал та ім’я, якщо ви його вказали. Одержувачам потрібен доступ до сайту. URL може бути видно хостингу, вибраній соцмережі та людям, які отримали або переслали посилання. Можна залишити ім’я порожнім або зберегти PDF і поділитися ним окремо.' },
      { heading: 'Хостинг і зовнішні сервіси', text: 'Хостинг може обробляти дані запитів та використовувати вхід в обліковий запис для обмеження доступу. Sanity передає опубліковані завдання під час збирання сайту. LinkedIn, Facebook і X отримують дані при переході за посиланнями поширення та обробляють їх за власними правилами.' },
      { heading: 'Зберігання та видалення', text: 'Очищення даних сайту в браузері видаляє офлайн-копії з пристрою. Уже поширені посилання чи PDF зберігаються в одержувачів і сервісах, де ними поділилися.' }
    ] },
    cookies: { title: 'Політика використання файлів cookie', sections: [
      { heading: 'Cookie та вхід в обліковий запис', text: 'Застосунок GMAT Lab не встановлює рекламні або аналітичні cookie. Хостинг може використовувати cookie для підтримки сеансу входу й контролю доступу до сайту.' },
      { heading: 'Офлайн-сховище', text: 'Сервіс-воркер зберігає сторінки тестів і файли сайту в кеші браузера для роботи без інтернету після першого відвідування. Відповіді й таймер зберігаються у пам’яті під час тесту.' },
      { heading: 'Керування сховищем', text: 'Переглянути або очистити cookie й дані сайту можна в налаштуваннях браузера. Очищення видалить збережені тести. Застосунок зможе завантажити їх знову під час наступного відвідування з інтернетом.' }
    ] }
  }
}

export const legalNav = { en: 'Legal', ru: 'Правовая информация', uk: 'Правова інформація' }
