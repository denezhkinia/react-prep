# Не удалять

Пустая папка `pages/` в корне нужна, чтобы Next.js не принял FSD-слой `src/pages` за Pages Router.
Роутинг — в корневом `app/`, страницы — в `src/pages`.
