/**
 * Парсинг CSV строки в двумерный массив
 * Правильно обрабатывает кавычки, разделители и переносы строк
 */
export function parseCsvString(
  csv: string,
  delimiter: string = ';'
): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let insideQuotes = false;
  let i = 0;

  while (i < csv.length) {
    const char = csv[i];
    const nextChar = csv[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        // Экранированная кавычка внутри кавычек
        currentCell += '"';
        i += 2;
        continue;
      } else if (insideQuotes && nextChar === delimiter) {
        // Конец кавычек перед разделителем
        insideQuotes = false;
        i += 2;
        // Сохраняем ячейку и начинаем новую
        currentRow.push(currentCell);
        currentCell = '';
        continue;
      } else if (insideQuotes && (nextChar === '\n' || nextChar === '\r')) {
        // Конец кавычек перед переносом строки
        insideQuotes = false;
        // Сохраняем ячейку
        currentRow.push(currentCell);
        currentCell = '';
        // Пропускаем перенос строки
        if (nextChar === '\r' && csv[i + 2] === '\n') {
          i += 3;
        } else {
          i += 2;
        }
        // Сохраняем строку и начинаем новую
        if (currentRow.length > 0) {
          rows.push(currentRow);
        }
        currentRow = [];
        continue;
      } else {
        // Начало или конец кавычек
        insideQuotes = !insideQuotes;
        i++;
        continue;
      }
    }

    if (char === delimiter && !insideQuotes) {
      // Разделитель вне кавычек
      currentRow.push(currentCell);
      currentCell = '';
      i++;
      continue;
    }

    if ((char === '\n' || char === '\r') && !insideQuotes) {
      // Перенос строки вне кавычек
      currentRow.push(currentCell);
      currentCell = '';
      // Пропускаем \r\n
      if (char === '\r' && nextChar === '\n') {
        i += 2;
      } else {
        i++;
      }
      // Сохраняем строку и начинаем новую
      if (currentRow.length > 0) {
        rows.push(currentRow);
      }
      currentRow = [];
      continue;
    }

    // Обычный символ
    currentCell += char;
    i++;
  }

  // Добавляем последнюю ячейку и строку
  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
  }
  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  // Удаляем кавычки из всех значений и фильтруем пустые строки
  return rows
    .map((row) =>
      row
        .map((cell) => {
          // Удаляем кавычки в начале и конце, если они есть
          return cell.trim().replace(/^["']|["']$/g, '');
        })
        .filter((cell) => cell.length > 0 || row.some((c) => c.length > 0))
    )
    .filter((row) => row.length > 0 && row.some((cell) => cell.length > 0));
}

/**
 * Парсинг числа из строки (замена запятой на точку)
 * Пример: "-272,80" -> -272.8
 */
export function parseNumber(value: string): number {
  if (!value || value.trim() === '') {
    return 0;
  }

  // Удаляем все пробелы и заменяем запятую на точку
  const normalized = value.trim().replace(/\s/g, '').replace(',', '.');
  const parsed = parseFloat(normalized);

  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Парсинг даты из строки
 * Поддерживает форматы: "DD.MM.YYYY HH:mm:ss" и "DD.MM.YYYY"
 */
export function parseDate(value: string): Date | null {
  if (!value || value.trim() === '') {
    return null;
  }

  const trimmed = value.trim();

  // Формат "DD.MM.YYYY HH:mm:ss"
  const fullFormatMatch = trimmed.match(
    /^(\d{2})\.(\d{2})\.(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/
  );
  if (fullFormatMatch) {
    const [, day, month, year, hour, minute, second] = fullFormatMatch;
    return new Date(
      parseInt(year, 10),
      parseInt(month, 10) - 1,
      parseInt(day, 10),
      parseInt(hour, 10),
      parseInt(minute, 10),
      parseInt(second, 10)
    );
  }

  // Формат "DD.MM.YYYY"
  const dateFormatMatch = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (dateFormatMatch) {
    const [, day, month, year] = dateFormatMatch;
    return new Date(
      parseInt(year, 10),
      parseInt(month, 10) - 1,
      parseInt(day, 10)
    );
  }

  // Попытка стандартного парсинга
  const date = new Date(trimmed);
  return isNaN(date.getTime()) ? null : date;
}

