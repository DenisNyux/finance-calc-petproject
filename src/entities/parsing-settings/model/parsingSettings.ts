import { type SelectOption } from '@/shared/ui';

export const PARSING_SETTINGS = {
  title: 'Настройки парсинга',
  bank: {
    label: 'Банк',
    ariaLabel: 'Выберите банк для импорта данных',
    ariaDescription: 'Выберите банк, из которого будет загружена выписка. Это необходимо для правильного парсинга CSV файла, так как разные банки используют различные форматы выписок.',
  },
  excludeTransfers: {
    label: 'Убрать переводы',
    ariaLabel: 'Исключить внутренние переводы между счетами',
  },
} as const;

export const BANK_OPTIONS: SelectOption[] = [
  { value: 'sberbank', label: 'Сбербанк' },
  { value: 'tinkoff', label: 'Тинькофф' },
  { value: 'alfa', label: 'Альфа-Банк' },
  { value: 'vtb', label: 'ВТБ' },
];

