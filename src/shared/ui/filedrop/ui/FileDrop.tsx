import { useRef, useState, useCallback, type DragEvent, type ChangeEvent, type ReactNode } from 'react';
import clsx, { type ClassValue } from 'clsx';
import styles from './FileDrop.module.css';

export interface FileWithPreview extends File {
  id?: string;
  preview?: string;
}

interface FileDropProps {
  onFilesSelected?: (files: File[]) => void;
  onFileRemove?: (file: File) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // в байтах
  maxFiles?: number;
  className?: ClassValue;
  disabled?: boolean;
  'aria-label'?: string;
  'aria-describedby'?: string;
  children?: ReactNode;
}

export const FileDrop = ({
  onFilesSelected,
  onFileRemove,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  className,
  disabled = false,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  children,
}: FileDropProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback(
    (file: File): string | null => {
      if (maxSize && file.size > maxSize) {
        return `Файл "${file.name}" превышает максимальный размер ${(maxSize / 1024 / 1024).toFixed(2)} МБ`;
      }
      if (accept) {
        const acceptedTypes = accept.split(',').map((type) => type.trim());
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        const fileType = file.type;

        const isAccepted = acceptedTypes.some((type) => {
          if (type.startsWith('.')) {
            return fileExtension === type.toLowerCase();
          }
          if (type.includes('/*')) {
            const baseType = type.split('/')[0];
            return fileType.startsWith(baseType + '/');
          }
          return fileType === type || fileExtension === type.toLowerCase();
        });

        if (!isAccepted) {
          return `Файл "${file.name}" не соответствует разрешенным типам: ${accept}`;
        }
      }
      return null;
    },
    [accept, maxSize]
  );

  const processFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;

      const fileArray = Array.from(files);
      const newFiles: FileWithPreview[] = [];

      // Проверка максимального количества файлов
      if (maxFiles && selectedFiles.length + fileArray.length > maxFiles) {
        setError(`Можно загрузить максимум ${maxFiles} файлов`);
        return;
      }

      fileArray.forEach((file) => {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          return;
        }

        const fileWithPreview: FileWithPreview = Object.assign(file, {
          id: `${file.name}-${file.size}-${Date.now()}`,
        });

        // Создание preview для изображений
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              fileWithPreview.preview = e.target.result as string;
              setSelectedFiles((prev) => [...prev, fileWithPreview]);
            }
          };
          reader.readAsDataURL(file);
        } else {
          newFiles.push(fileWithPreview);
        }
      });

      if (newFiles.length > 0) {
        setSelectedFiles((prev) => [...prev, ...newFiles]);
      }

      setError(null);
      onFilesSelected?.(fileArray);
    },
    [validateFile, maxFiles, selectedFiles.length, onFilesSelected]
  );

  const handleDragEnter = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  }, [disabled]);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.preventDefault();
    e.stopPropagation();
  }, [disabled]);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      if (disabled) return;
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      processFiles(files);
    },
    [disabled, processFiles]
  );

  const handleFileInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      processFiles(files);
      // Сброс input для возможности повторного выбора того же файла
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    },
    [processFiles]
  );

  const handleClick = useCallback(() => {
    if (disabled) return;
    fileInputRef.current?.click();
  }, [disabled]);

  const handleRemoveFile = useCallback(
    (fileToRemove: FileWithPreview) => {
      setSelectedFiles((prev) => prev.filter((f) => f.id !== fileToRemove.id));
      onFileRemove?.(fileToRemove);
      setError(null);
    },
    [onFileRemove]
  );

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className={clsx(styles.fileDropContainer, className)}>
      <div
        className={clsx(
          styles.fileDrop,
          isDragging && styles.dragging,
          disabled && styles.disabled,
          error && styles.error
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel || 'Загрузка файлов'}
        aria-describedby={ariaDescribedBy}
        aria-disabled={disabled}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInputChange}
          disabled={disabled}
          className={styles.fileInput}
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className={styles.fileDropContent}>
          {children || (
            <>
              <svg
                className={styles.icon}
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p className={styles.text}>
                Перетащите файлы сюда или <span className={styles.link}>выберите файлы</span>
              </p>
              {accept && (
                <p className={styles.hint}>Разрешенные типы: {accept}</p>
              )}
              {maxSize && (
                <p className={styles.hint}>Максимальный размер: {(maxSize / 1024 / 1024).toFixed(2)} МБ</p>
              )}
            </>
          )}
        </div>
      </div>

      {error && (
        <div className={styles.errorMessage} role="alert" aria-live="polite">
          {error}
        </div>
      )}

      {selectedFiles.length > 0 && (
        <div className={styles.fileList}>
          <h3 className={styles.fileListTitle}>Выбранные файлы ({selectedFiles.length})</h3>
          <ul className={styles.fileListItems}>
            {selectedFiles.map((file) => (
              <li key={file.id} className={styles.fileItem}>
                {file.preview ? (
                  <img src={file.preview} alt={file.name} className={styles.filePreview} />
                ) : (
                  <div className={styles.fileIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                )}
                <div className={styles.fileInfo}>
                  <span className={styles.fileName}>{file.name}</span>
                  <span className={styles.fileSize}>{formatFileSize(file.size)}</span>
                </div>
                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile(file);
                  }}
                  aria-label={`Удалить файл ${file.name}`}
                  disabled={disabled}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

