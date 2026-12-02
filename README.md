# PatrolRaven Portfolio

Статическое портфолио на React, TypeScript и Vite. Для запуска нужны Node.js и npm.

```sh
npm ci
npm run dev
```

Команда `npm run build` собирает сайт в `dist/` и добавляет HTML для прямых ссылок на кейсы. `npm run preview` открывает готовую сборку локально. Для размещения в подпапке задайте базовый путь в `vite.config.ts`, например `/portfolio/`. На хостинг загружается содержимое `dist/`.

Портфолио публикуется на GitHub Pages автоматически при каждом push в `main`. Workflow находится в `.github/workflows/deploy.yml`; готовый сайт собирается и развёртывается через GitHub Actions.

- `src/projects.json` хранит содержание кейсов и ссылки.
- `public/media/` содержит экраны GameHub и Universe Lab из документации и кадры из демонстрационного видео Particle Lab.
- `src/profile.ts` хранит профиль GitHub и почту для связи.
