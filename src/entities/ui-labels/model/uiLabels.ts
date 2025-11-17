export const UI_LABELS = {
  select: {
    defaultAriaLabel: 'Выберите опцию',
  },
  checkbox: {
    defaultAriaLabel: 'Чекбокс',
  },
  fileDrop: {
    defaultAriaLabel: 'Загрузка файлов',
    removeFilePrefix: 'Удалить файл',
  },
} as const;

export const getRemoveFileAriaLabel = (fileName: string): string => {
  return `${UI_LABELS.fileDrop.removeFilePrefix} ${fileName}`;
};

