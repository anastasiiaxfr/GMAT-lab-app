7# GMAT Lab

[English](#english) · [Русский](#русский) · [Open GMAT Lab](https://gmat-lab-i1tvn2s8.wellraven26.chatgpt.site)

> ⭐️ Love this theme? Star it to support my work!

## English

GMAT Lab is a multilingual practice site built with Astro, Tailwind CSS, daisyUI, and Sanity Studio. English is the default language. Russian and Ukrainian are available at `/ru/` and `/uk/`.

![GMAT Lab homepage on desktop](public/screenshots/desktop-home.png)

### Features

| Practice section | Questions | Time |
| --- | ---: | ---: |
| Quantitative Reasoning | 21 | 45 min |
| Verbal Reasoning | 23 | 45 min |
| Data Insights | 20 | 45 min |

Each section is a separate multiple-choice test. Results include an accuracy percentage, a chart, and a practice certificate that can be printed, saved as PDF, or shared by link.

### Getting started

Use Node.js 22.12 or later and run these commands from the repository root.

```bash
npm ci
cp -n .env.example .env
cp -n studio/.env.example studio/.env
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Astro and the seed script use `SANITY_PROJECT_ID` and `SANITY_DATASET` from the root `.env`. Studio and its CLI use `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` from `studio/.env`. Both example files point to the GMAT Lab dataset. The site uses bundled questions when the Astro variables are missing or Sanity is unreachable. Rebuild the site after publishing content changes.

### PWA and Open Graph

GMAT Lab is installable and caches its practice pages for offline use after the initial online load. Run `npm run build` and `npm run preview` to test the production service worker locally. The manifest includes a cover and a homepage screenshot for both mobile and desktop.

![GMAT Lab Open Graph card](public/og-card.jpg)

The site generates `sitemap.xml` and `robots.txt` at build time. When deploying to a different domain, update `site` in `astro.config.mjs` so the sitemap and Open Graph image use that domain.

### Sanity Studio

[Open GMAT Lab in Sanity Studio](https://www.sanity.io/@o7dzmb2vS/studio/d34f20xra4x74ui4rr3s9mi9/gmat-lab/structure/en;be985b35-2de3-4fe3-b508-6e12146fc08d)

![GMAT Lab in Sanity Studio, with language folders and the test editor](public/theme/SanityCMS%20-%20GMAT-app.png)

Choose **EN · English**, **РУ · Русский**, or **УКР · Українська** in Studio. Each language version is a separate document linked through the translation menu. Translations of the same test can share a slug. Edit the question and its answer options, select the correct option by letter, and publish the document.

Run `npm run studio` to open Studio locally. With Sanity write access, `npm exec -w studio -- sanity login` followed by `npm run seed` imports missing bundled test groups and links their translations. Use the server-only `SANITY_API_READ_TOKEN` when building against a private dataset.

### Project structure

| Path | Contents |
| --- | --- |
| `src/` | Astro pages, localized interface, and practice flow |
| `studio/` | Sanity configuration, content schema, and language folders |
| `scripts/` | Bundled tests, Sanity import, and PWA build scripts |
| `public/` | Manifest, icons, previews, and screenshots |

### Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Astro development server. |
| `npm run build` | Build the site into `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run studio` | Run Sanity Studio locally. |
| `npm run studio:build` | Build Sanity Studio into `studio/dist/`. |
| `npm run seed` | Import bundled tests into the configured Sanity dataset. |

### License

The project is available under the [MIT License](LICENSE).

## Русский

GMAT Lab — тренажёр GMAT на Astro, Tailwind CSS, daisyUI и Sanity Studio. Английский открывается по умолчанию. Русская и украинская версии доступны по адресам `/ru/` и `/uk/`.

### Возможности

- Три отдельных теста по 45 минут. Quantitative Reasoning содержит 21 задание, Verbal Reasoning — 23, Data Insights — 20.
- После теста доступны процент правильных ответов, диаграмма и сертификат. Его можно распечатать, сохранить в PDF или отправить ссылкой.
- PWA работает без сети после первой загрузки. Для мобильной и десктопной версий предусмотрены обложка и скриншот главной.
- Карточка Open Graph, `sitemap.xml` и `robots.txt` входят в сборку.

### Запуск

Используйте Node.js 22.12 или новее. Выполните `npm ci`, скопируйте `.env.example` в `.env` и `studio/.env.example` в `studio/.env`. Запустите `npm run dev` из корня проекта, затем откройте [localhost:4321](http://localhost:4321/). Для проверки PWA выполните `npm run build` и `npm run preview`. После публикации изменений в Sanity пересоберите сайт.

### Sanity Studio

[Открыть GMAT Lab в Sanity Studio](https://www.sanity.io/@o7dzmb2vS/studio/d34f20xra4x74ui4rr3s9mi9/gmat-lab/structure/en;be985b35-2de3-4fe3-b508-6e12146fc08d)

![Языковые папки и редактор тестов GMAT Lab в Sanity Studio](public/theme/SanityCMS%20-%20GMAT-app.png)

Выберите папку **EN**, **РУ** или **УКР**. Тесты хранятся отдельными документами по языкам и связаны через меню переводов. Правильный ответ выбирается по букве варианта. Локальная Studio запускается через `npm run studio`.

### Лицензия

Проект распространяется по [лицензии MIT](LICENSE).
