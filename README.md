# Анализатор банковских транзакций

Веб-приложение для анализа банковских транзакций из CSV файлов с поддержкой различных банков.

## Цели проекта и их реализация

### 1. Использование Web Workers для тяжелых вычислений

**Реализация:**
- Web Worker: [`src/shared/lib/csv-parser/worker/csvParser.worker.ts`](src/shared/lib/csv-parser/worker/csvParser.worker.ts) - парсинг CSV и расчет статистики в отдельном потоке
- React hook: [`src/shared/lib/csv-parser/hooks/useCsvParser.ts`](src/shared/lib/csv-parser/hooks/useCsvParser.ts) - интерфейс для работы с worker из компонентов
- Использование: [`src/features/file-upload/ui/FileUpload.tsx`](src/features/file-upload/ui/FileUpload.tsx) - вызов парсинга через worker

**Результат:** UI остается отзывчивым во время обработки больших CSV файлов.

### 2. Обработка ошибок и edge-кейсы

**Реализация:**
- Валидация входных данных: [`src/shared/lib/csv-parser/worker/csvParser.worker.ts`](src/shared/lib/csv-parser/worker/csvParser.worker.ts) - проверка пустого CSV и отсутствия данных
- Обработка ошибок парсинга строк: [`src/shared/lib/csv-parser/worker/csvParser.worker.ts`](src/shared/lib/csv-parser/worker/csvParser.worker.ts) - ошибки отдельных строк не прерывают процесс
- Обработка ошибок worker: [`src/shared/lib/csv-parser/hooks/useCsvParser.ts`](src/shared/lib/csv-parser/hooks/useCsvParser.ts) - обработка ошибок в main thread
- Типизированные ошибки: [`src/shared/lib/csv-parser/types/worker.types.ts`](src/shared/lib/csv-parser/types/worker.types.ts) - интерфейс `ParseError`
- Ошибки загрузки файлов: [`src/features/file-upload/ui/FileUpload.tsx`](src/features/file-upload/ui/FileUpload.tsx) - обработка ошибок чтения файлов

**Результат:** Обработка ошибок и корнер-кейсов при парсинге csv

### 3. Сравнение времени с и без воркера

**Реализация:**
- Синхронный парсер: [`src/shared/lib/csv-parser/utils/syncParser.ts`](src/shared/lib/csv-parser/utils/syncParser.ts) - идентичная логика без worker
- Измерение времени: [`src/features/file-upload/ui/FileUpload.tsx`](src/features/file-upload/ui/FileUpload.tsx) (строки 106-121, 146-160) - `performance.now()` для измерения
- Хранение метрик: [`src/features/csv-statistics/model/statisticsSlice.ts`](src/features/csv-statistics/model/statisticsSlice.ts) - `executionTimeWorker`, `executionTimeWorkerComputation`, `executionTimeSync`
- Отображение: [`src/widgets/statistics/ui/Statistics.tsx`](src/widgets/statistics/ui/Statistics.tsx) (строки 29-52) - визуализация результатов

**Результат:** 
Синхронный разбор CSV выполняется быстрее по общему времени, но полностью блокирует UI приложения. Использование web worker делает UI отзывчивым даже с большими файлами — пользовательский интерфейс не подвисает. Однако, суммарное время с учетом передачи данных между потоками немного больше, чем при синхронном исполнении, при этом "чистое" время парсинга и расчетов практически одинаковое.

### 4. Сложная типизация TypeScript

**Реализация:**
- [`src/entities/transaction/model/types.ts`](src/entities/transaction/model/types.ts)  - тип `Transaction` как union типов транзакций разных банков
- [`src/entities/transaction/model/types.ts`](src/entities/transaction/model/types.ts) - `ParserConfig` для конфигурации парсеров
- [`src/shared/lib/csv-parser/worker/strategies/baseParser.ts`](src/shared/lib/csv-parser/worker/strategies/baseParser.ts) - абстрактный класс для создания парсеров разных csv банков `BaseParser<T extends BankType>`
- [`src/entities/transaction/model/guards.ts`](src/entities/transaction/model/guards.ts) - хелперы для проверки банка и отсечения переводов 
- [`src/entities/transaction/model/serializedTypes.ts`](src/entities/transaction/model/serializedTypes.ts) - Сериализация/десериализация данных для помещение в стор, преобразование `Date` в ISO строки для Redux

**Результат:** Для реализации кастомного парсинга CSV под разные банки пришлось создавать отдельные сложные типы для каждого банка. Основная часть всей типизации — это именно типы транзакций под конкретные банки (с разной структурой данных), а также типы для конфигураций парсеров и результатов парсинга.

### 5. Архитектура Feature-Sliced Design

**Реализация:**
- Структура слоев: `app/`, `pages/`, `widgets/`, `features/`, `entities/`, `shared/`
- Entities: [`src/entities/transaction/`](src/entities/transaction/) - бизнес-сущности (типы, guards, сериализация)
- Features: [`src/features/file-upload/`](src/features/file-upload/), [`src/features/parsing-settings/`](src/features/parsing-settings/) - функциональные возможности
- Widgets: [`src/widgets/statistics/`](src/widgets/statistics/), [`src/widgets/csv-upload/`](src/widgets/csv-upload/) - составные блоки UI
- Shared: [`src/shared/lib/csv-parser/`](src/shared/lib/csv-parser/), [`src/shared/ui/`](src/shared/ui/) - переиспользуемый код

**Результат:** Масштабируемая архитектура с четким разделением ответственности.

### 6. Инклюзивный и доступный интерфейс

**Реализация:**
- Visually Hidden: [`src/shared/ui/visually-hidden/ui/VisuallyHidden.tsx`](src/shared/ui/visually-hidden/ui/VisuallyHidden.tsx) - скрытие элементов для скринридеров
- Централизованные лейблы: [`src/entities/accessibility/model/accessibilityLabels.ts`](src/entities/accessibility/model/accessibilityLabels.ts) - единый источник текстов для ARIA-атрибутов
- ARIA-атрибуты для основных элементов:
  - [`src/app/layout/ui/Layout.tsx`](src/app/layout/ui/Layout.tsx) - `aria-label` для Main элемента
  - [`src/shared/ui/button/ui/Button.tsx`](src/shared/ui/button/ui/Button.tsx) - `aria-label`, `aria-describedby`, `aria-busy`
  - [`src/shared/ui/checkbox/ui/Checkbox.tsx`](src/shared/ui/checkbox/ui/Checkbox.tsx) - `aria-label`, `aria-labelledby`, `aria-describedby`
  - [`src/shared/ui/select/ui/Select.tsx`](src/shared/ui/select/ui/Select.tsx) - `aria-label`, `aria-labelledby`, `aria-describedby`
  - [`src/shared/ui/table/ui/Table.tsx`](src/shared/ui/table/ui/Table.tsx) - `aria-label`, `tabIndex` для фокусируемости
  - [`src/shared/ui/heading/ui/Heading.tsx`](src/shared/ui/heading/ui/Heading.tsx) - `aria-label`, `aria-describedby`, `focusable`
  - [`src/shared/ui/text/ui/Text.tsx`](src/shared/ui/text/ui/Text.tsx) - `role="text"`, `tabIndex` для фокусируемости
  - [`src/shared/ui/paragraph/ui/Paragraph.tsx`](src/shared/ui/paragraph/ui/Paragraph.tsx) - `role="text"`, `tabIndex` для фокусируемости
  - [`src/shared/ui/filedrop/ui/FileDrop.tsx`](src/shared/ui/filedrop/ui/FileDrop.tsx) - `role="button"`, `aria-label`, `aria-disabled`, клавиатурная навигация (Enter/Space)
  - [`src/shared/ui/main/ui/Main.tsx`](src/shared/ui/main/ui/Main.tsx) - `aria-label`, `aria-labelledby`
- Оптимизация фокуса: [`src/features/file-upload/ui/FileUpload.tsx`](src/features/file-upload/ui/FileUpload.tsx) - файл с информацией о размере доступен через `aria-label` и `tabIndex`, убран фокус с вспомогательных текстов
- Семантика списков: [`src/features/general-statistics/ui/GeneralStatistics.tsx`](src/features/general-statistics/ui/GeneralStatistics.tsx) - использование компонента `List` вместо `Box as="ul"` для корректной семантики
- Клавиатурная навигация: [`src/features/category-statistics/ui/CategoryStatistics.tsx`](src/features/category-statistics/ui/CategoryStatistics.tsx) - навигация по таблице стрелками и кнопками
- Семантические роли: использование `role="region"`, `role="article"`, `role="status"`, `role="alert"` в компонентах
- Live regions: [`src/features/file-upload/ui/FileUpload.tsx`](src/features/file-upload/ui/FileUpload.tsx) - `aria-live="polite"` для статусов, `aria-live="assertive"` для ошибок
- Логика фокуса: заголовки и вспомогательные тексты не фокусируются (`focusable={false}`), важная информация (статистика) остается фокусируемой для скринридеров

**Результат:** Интерфейс доступен для пользователей скринридеров и управляется с клавиатуры. Все интерактивные элементы имеют описательные ARIA-лейблы, таблицы поддерживают навигацию стрелками, важные изменения состояния объявляются через live regions. Оптимизирована логика переноса фокуса: убраны лишние остановки на заголовках и вспомогательных текстах, при этом важная информация (статистика) остается доступной для навигации.

## Технологический стек

- React 19
- TypeScript 5.9
- Vite 7
- Redux Toolkit
- Web Workers API
- React Router


## Структура проекта

```
src/
├── app/                    # Инициализация приложения
│   ├── layout/            # Компонент макета
│   └── providers/        # Провайдеры (Redux, Router)
│
├── pages/                 # Страницы приложения
│   └── home/             # Главная страница
│
├── widgets/               # Крупные составные блоки
│   ├── statistics/       # Виджет статистики
│   ├── csv-upload/       # Виджет загрузки CSV
│   └── home-info/        # Информационный блок
│
├── features/              # Бизнес-функциональность
│   ├── file-upload/      # Загрузка файлов
│   ├── parsing-settings/ # Настройки парсинга
│   ├── general-statistics/ # Общая статистика
│   └── category-statistics/ # Статистика по категориям
│
├── entities/              # Бизнес-сущности
│   ├── transaction/      # Транзакции (типы, guards, сериализация)
│   ├── parsing-settings/ # Настройки парсинга (Redux slice)
│   └── accessibility/    # Лейблы для доступности
│
└── shared/                # Переиспользуемый код
    ├── lib/              # Библиотеки
    │   └── csv-parser/   # Парсер CSV (worker, утилиты, хуки)
    ├── ui/               # UI компоненты
    └── config/           # Конфигурация (store, router)
```
