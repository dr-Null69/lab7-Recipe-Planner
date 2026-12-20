# NOURISH — Recipe Planner

Адаптивний SPA-застосунок для пошуку рецептів, збереження улюблених страв та планування меню на тиждень. Виконаний у межах **Лабораторної роботи №7 (Команда №4)** на стеку **Vue 3.5+ (Composition API, `<script setup lang="ts">`)**, **TypeScript (strict)**, **Vite**, **Vue Router**, **Pinia**, **PrimeVue v5**, **VeeValidate + Zod** та **SCSS** за архітектурою **Feature-Sliced Design (FSD)**.

## 1. Склад команди та зони відповідальності

| Учасник | Роль | Слайси FSD | Основні функції |
| --- | --- | --- | --- |
| `@dr-Null69` | Team Lead | `app/`, `shared/`, `widgets/header`, CI/CD | Каркас проєкту, `shared/api` та `shared/ui`, навігація `AppHeader` і `<KeepAlive>` у `AppLayout`, тема PrimeVue, `eslint-plugin-boundaries`, GitHub Actions CI та деплой на GitHub Pages |
| `@pelmaksim1234-design` | Developer | `entities/recipe`, `features/recipe-filters`, `widgets/recipe-list`, `pages/recipes`, `pages/recipe-detail`, `pages/favorites` | Repository з DTO-мапінгом і кешем/prefetch, пошук із debounce, фільтрація за тегами й типом страви, серверне сортування та пагінація, синхронізація з `route.query` |
| `@Arthur-tubus` | Developer | `entities/meal-plan`, `entities/account`, `features/add-to-meal-plan`, `features/favorite-recipe`, `pages/meal-plan`, `pages/account`, `pages/home`, `pages/not-found` | Pinia-стори з persistence, CRUD плану харчування, форми з VeeValidate + Zod (`useForm`/`defineField` із `v-model`), `Toast`-сповіщення, профіль, guard незбереженої форми |

## 2. Предметна область та використане API

- **Тема:** Команда №4 — **Recipe Planner**
- **Пов’язані server-side сутності:** рецепти ↔ теги та типи страв
- **Джерело даних:** [DummyJSON — Recipes API](https://dummyjson.com/docs/recipes) (базовий URL: `https://dummyjson.com`, без API-ключа)
- **Використані ендпоїнти:**
  - `GET /recipes?limit=&skip=&sortBy=&order=` — каталог із серверною пагінацією та сортуванням
  - `GET /recipes/search?q=&limit=&skip=&sortBy=&order=` — пошук за назвою
  - `GET /recipes/:id` — детальна сторінка рецепта та улюблені рецепти
  - `GET /recipes/tags` — список тегів (друга server-side сутність)
  - `GET /recipes/tag/:tag?limit=&skip=&sortBy=&order=` — фільтрація за тегом
  - `GET /recipes/meal-type/:type?limit=&skip=&sortBy=&order=` — фільтрація за типом страви

## 3. Інструкція запуску

Потрібен **Node.js 22.22 або новішої версії** (також сумісний із Node.js 24).

```bash
# Встановлення залежностей
npm ci

# Запуск локального dev-сервера
npm run dev

# Перевірка ESLint + архітектурних меж FSD
npm run lint

# Перевірка типів TypeScript (vue-tsc)
npm run type-check
# або явно за конфігом застосунку:
npx vue-tsc -p tsconfig.app.json --noEmit

# Production-збірка в директорію dist/
npm run build

# Локальний перегляд зібраного застосунку
npm run preview
```

### Змінні оточення (необов’язкові)

| Змінна | За замовчуванням | Призначення |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `https://dummyjson.com` | Базовий URL для запитів до API рецептів |
| `VITE_BASE_URL` | `./` | Публічний префікс `base` для Vite-збірки (під час деплою на GitHub Pages передається `/lab7-Recipe-Planner/`) |

### Git-процес, Husky та CI

1. У репозиторії налаштовано **GitHub Flow** із захистом гілки `main` (заборона прямого push, PR + щонайменше 1 approve, обов’язковий CI check `verify`, merge commit без Squash).
2. Для локальної перевірки перед комітом підключається хук [`.husky/pre-commit`](./.husky/pre-commit) командою `git config core.hooksPath .husky`.
3. Workflow [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) автоматично запускає `npm run lint`, `npx vue-tsc -p tsconfig.app.json --noEmit` та `npm run build` на `push` і `pull_request` до `main`.

## 4. Deployed version

- **Live URL:** [https://dr-null69.github.io/lab7-Recipe-Planner/](https://dr-null69.github.io/lab7-Recipe-Planner/)

### Деплой на GitHub Pages

- Автоматичний деплой налаштовано через [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) (запускається на кожен `push` у `main` або вручну через `workflow_dispatch`).
- Під час збірки передається `VITE_BASE_URL=/lab7-Recipe-Planner/`, а в роутері використовується `createWebHashHistory(import.meta.env.BASE_URL)`, тому пряме відкриття та перезавантаження будь-яких вкладених маршрутів не дають 404.

## 5. Архітектура Feature-Sliced Design (FSD)

```text
src/
├── app/                      # Ініціалізація застосунку, PrimeVue preset/Toast, Pinia, Router, i18n, layout, SCSS
│   ├── layouts/              # AppLayout із <KeepAlive include="RecipesPage">
│   ├── providers/            # Словник EN/UK та фабрика createAppI18n
│   ├── router/               # Lazy routes, RouteMeta, beforeEach/afterEach guards
│   ├── styles/               # main.scss (змінні теми, адаптивні breakpoints, TransitionGroup)
│   ├── App.vue               # Провайдер i18n + глобальний PrimeVue <Toast />
│   └── main.ts               # Точка входу
├── pages/                    # Сторінки маршрутів
│   ├── home/                 # Головна зі статистикою та швидкими чіпами типів страв
│   ├── recipes/              # Каталог рецептів (кешується через <KeepAlive>)
│   ├── recipe-detail/        # Детальна сторінка (/recipes/:id) + форма додавання в план
│   ├── favorites/            # Колекція улюблених рецептів
│   ├── meal-plan/            # CRUD-план харчування на тиждень
│   ├── account/              # Профіль користувача та огляд тижневого плану
│   └── not-found/            # Сторінка 404
├── widgets/                  # Самостійні великі блоки сторінок
│   ├── header/               # Навігація, бейджі лічильників, перемикачі мови та теми
│   └── recipe-list/          # Сітка карток з TransitionGroup, StatusPanel і AppPagination
├── features/                 # Користувацькі сценарії та дії
│   ├── favorite-recipe/      # Кнопка додавання/видалення з улюблених
│   ├── recipe-filters/       # Пошук, фільтри за тегом/типом страви, сортування, скидання
│   └── add-to-meal-plan/     # Форма додавання рецепта до тижневого меню (VeeValidate + Zod)
├── entities/                 # Предметні сутності
│   ├── recipe/               # Repository (DTO → model, кеш, prefetch), composables, store улюблених, RecipeCard
│   ├── meal-plan/            # Pinia CRUD-стор плану харчування з унікальними ID і persistence
│   └── account/              # Pinia-стор профілю користувача з persistence
└── shared/                   # Код без прив’язки до предметної області
    ├── api/                  # HTTP-клієнт (httpGet, HttpError, API_BASE_URL)
    ├── config/               # Pinia-стор налаштувань застосунку (тема, мова) з persistence
    ├── lib/                  # Абстрактний i18n-провайдер (provideI18n / useI18n)
    └── ui/                   # Базові UI-компоненти на PrimeVue (PageHeader, StatusPanel, AppPagination, AppTag)
```

### Контроль архітектури

У [`eslint.config.ts`](./eslint.config.ts) налаштовано `eslint-plugin-boundaries` v7 із кастомним резолвером [`eslint-alias-resolver.cjs`](./eslint-alias-resolver.cjs) для аліасу `@/*`:
- правило `boundaries/dependencies` забороняє імпорти «вгору» та крос-слайсові імпорти всередині одного шару (`entities/recipe` не може імпортувати `entities/account`, а `shared` — нічого вище за `shared`);
- селектор `fileInternalPath: 'index.ts'` гарантує, що зовнішній код імпортує слайси `pages`, `widgets`, `features` та `entities` виключно через їхній публічний API (`index.ts`).

## 6. Розподіл Server State та Client/UI State

- **Server state** (`entities/recipe/api/recipe.repository.ts`, `useRecipes`, `useRecipeDetails`, `useFavoriteRecipes`):
  - дані отримуються через `recipeRepository` (єдина точка доступу до DummyJSON API);
  - перетворення `RecipeDto → Recipe` ізольоване всередині Repository (`description`, `totalTimeMinutes`), типи DTO не виходять у компоненти;
  - стани `loading`, `error`, `empty`, `retry`, скасування застарілих запитів (`AbortController` + `requestId`), кешування деталей і дедуплікація запитів реалізовані у Repository та composables.
- **Client / UI state** (Pinia setup stores із `pinia-plugin-persistedstate` → `localStorage`):
  - `usePreferencesStore` (`shared/config`) — активна тема (`light`/`dark`) та мова (`en`/`uk`);
  - `useRecipeClientStore` (`entities/recipe`) — ID улюблених рецептів;
  - `useMealPlanStore` (`entities/meal-plan`) — повний CRUD тижневого плану харчування з унікальними ID;
  - `useAccountStore` (`entities/account`) — ім’я, email і кулінарна мета користувача.

## 7. Реалізовані розширення

1. **Валідація форм через VeeValidate + Zod** — `useForm` / `defineField` (`v-model`) із локалізованими Zod-схемами (`AddToMealPlanForm`, `MealPlanPage`, `AccountPage`).
2. **Lazy routes** — динамічні `import()` для всіх сторінок та `AppLayout`.
3. **Navigation guards із `route.meta`** — валідація числового `:id` (`meta.validateNumericId` у `router.beforeEach` із редиректом на 404), оновлення `document.title` (`meta.titleKey`), попередження про незбережені зміни форм (`meta.confirmUnsaved` через `onBeforeRouteLeave`).
4. **Prefetch даних** — попереднє завантаження деталей рецепта при наведенні або фокусі на картці (`@mouseenter` / `@focusin` → `recipeRepository.prefetchById`).
5. **Анімації переходів через `<TransitionGroup>`** — плавна анімація карток рецептів і списку запланованих страв.
6. **`<KeepAlive>`** — збереження стану каталогу `RecipesPage` при переході на сторінку деталей і поверненні назад.
7. **Темна тема з persistence** — CSS-змінні + PrimeVue Aura preset (`NourishPreset`) із перемиканням `[data-theme="dark"]` і збереженням у `localStorage`.
8. **Двомовність (EN / UK)** — повна локалізація інтерфейсу, назв днів тижня, типів страв, повідомлень валідації, Toast-сповіщень і заголовків сторінок через `provideI18n` / `useI18n` зі збереженням вибору мови.
