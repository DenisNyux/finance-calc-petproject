export const FILE_UPLOAD = {
  fileDrop: {
    ariaLabel: 'Загрузите CSV файл с выпиской из банка',
    ariaDescription: 'Перетащите CSV файл сюда или нажмите для выбора файла. Поддерживаются файлы выписок из банков.',
    visualDescription: 'Перетащите CSV файл сюда или нажмите для выбора файла. Поддерживаются файлы выписок из банков.',
  },
  messages: {
    fileLoaded: 'Файл загружен. Нажмите кнопку для расчета статистики.',
    calculateButton: 'Рассчитать статистику',
    calculateButtonSync: 'Рассчитать статистику (без web worker)',
    processingButton: 'Обработка...',
    processingStatus: 'Обработка файла...',
    errorReadFile: 'Ошибка при чтении файла',
    errorProcessFile: 'Ошибка при обработке файла',
    errorNoFile: 'Сначала загрузите CSV файл',
  },
  fileInfo: {
    uploadedFile: 'Загруженный файл',
    removeFile: 'Удалить файл',
  },
} as const;

