import { useState, useCallback, useEffect } from 'react';
import { Box, FileDrop, Paragraph, VisuallyHidden, Button, Text } from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { FILE_UPLOAD } from '@/entities/file-upload';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import { getRemoveFileAriaLabel } from '@/entities/ui-labels';
import { useCsvParser } from '@/shared/lib/csv-parser/hooks/useCsvParser';
import { parseCsvSync } from '@/shared/lib/csv-parser/utils/syncParser';
import {
  setTransactions,
  setFiltered,
  setCategoryGroups,
  setStatistics,
  setLoading,
  setError,
  setCsvContent,
  setExecutionTimeWorker,
  setExecutionTimeWorkerComputation,
  setExecutionTimeSync,
  reset,
} from '@/features/csv-statistics';
import type { RootState } from '@/shared/config/store';

interface UploadedFile {
  name: string;
  size: number;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / k ** i) * 100) / 100 + ' ' + sizes[i];
};

export const FileUpload = () => {
  const dispatch = useDispatch();
  const { parseFile, isLoading, error } = useCsvParser();
  const bank = useSelector((state: RootState) => state.parsingSettings.bank);
  const excludeTransfers = useSelector(
    (state: RootState) => state.parsingSettings.excludeTransfers
  );
  const csvContent = useSelector(
    (state: RootState) => state.statistics.csvContent
  );
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  useEffect(() => {
    if (!csvContent && uploadedFile) {
      setUploadedFile(null);
    }
  }, [csvContent, uploadedFile]);

  const handleFilesSelected = useCallback(
    async (files: File[]) => {
      if (files.length === 0) {
        return;
      }

      const file = files[0];
      setFileError(null);
      dispatch(setError(null));

      try {
        const csv = await file.text();
        dispatch(setCsvContent(csv));
        setUploadedFile({
          name: file.name,
          size: file.size,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : FILE_UPLOAD.messages.errorReadFile;
        setFileError(errorMessage);
        dispatch(setError(errorMessage));
      }
    },
    [dispatch]
  );

  const handleRemoveFile = useCallback(() => {
    setUploadedFile(null);
    setFileError(null);
    dispatch(reset());
    dispatch(setCsvContent(null));
  }, [dispatch]);

  // Парсинг через worker
  const handleCalculate = useCallback(async () => {
    if (!csvContent) {
      setFileError(FILE_UPLOAD.messages.errorNoFile);
      return;
    }

    setFileError(null);
    dispatch(setError(null));
    dispatch(setLoading(true));

    try {
      const startTime = performance.now();
      
      const result = await parseFile(csvContent, bank, excludeTransfers);
      
      const endTime = performance.now();
      const executionTime = Math.round((endTime - startTime) * 100) / 100;

      // Обновление Redux store
      dispatch(setTransactions(result.transactions));
      dispatch(setFiltered(result.filteredTransactions));
      dispatch(setCategoryGroups(result.categoryGroups));
      dispatch(setStatistics(result.statistics));
      dispatch(setExecutionTimeWorker(executionTime)); // Общее время (с накладными расходами)
      dispatch(setExecutionTimeWorkerComputation(result.executionTime)); // Время вычислений внутри worker
      dispatch(setLoading(false));
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : FILE_UPLOAD.messages.errorProcessFile;
      setFileError(errorMessage);
      dispatch(setError(errorMessage));
      dispatch(setLoading(false));
    }
  }, [csvContent, parseFile, bank, excludeTransfers, dispatch]);

  // Парсинг синхронный, без worker
  const handleCalculateSync = useCallback(async () => {
    if (!csvContent) {
      setFileError(FILE_UPLOAD.messages.errorNoFile);
      return;
    }

    setFileError(null);
    dispatch(setError(null));
    dispatch(setLoading(true));

    try {
      const startTime = performance.now();
      
      const result = await parseCsvSync(csvContent, bank, excludeTransfers);
      
      const endTime = performance.now();
      const executionTime = Math.round((endTime - startTime) * 100) / 100;

      dispatch(setTransactions(result.transactions));
      dispatch(setFiltered(result.filteredTransactions));
      dispatch(setCategoryGroups(result.categoryGroups));
      dispatch(setStatistics(result.statistics));
      dispatch(setExecutionTimeSync(executionTime));
      dispatch(setLoading(false));
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : FILE_UPLOAD.messages.errorProcessFile;
      setFileError(errorMessage);
      dispatch(setError(errorMessage));
      dispatch(setLoading(false));
    }
  }, [csvContent, bank, excludeTransfers, dispatch]);

  const displayError = fileError || error;

  return (
    <Box direction="column" as="section" spacing="small">
      {!uploadedFile ? (
        <>
          <FileDrop
            accept=".csv"
            multiple={false}
            onFilesSelected={handleFilesSelected}
            aria-label={FILE_UPLOAD.fileDrop.ariaLabel}
            aria-describedby="file-drop-description"
            disabled={isLoading}
          />
          <VisuallyHidden id="file-drop-description">
            {FILE_UPLOAD.fileDrop.ariaDescription}
          </VisuallyHidden>
          <Paragraph style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }} focusable={false}>
            {FILE_UPLOAD.fileDrop.visualDescription}
          </Paragraph>
        </>
      ) : (
        <Box
          direction="row"
          spacing="medium"
          style={{
            padding: '1rem',
            border: '1px solid var(--border-color)',
            borderRadius: '0.5rem',
            backgroundColor: 'var(--bg-secondary)',
            alignItems: 'center',
          }}
          role="group"
          aria-label={`${FILE_UPLOAD.fileInfo.uploadedFile}: ${uploadedFile.name}, размер: ${formatFileSize(uploadedFile.size)}`}
          tabIndex={0}
        >
          <Box direction="column" spacing="small" style={{ flex: 1 }}>
            <Text as="div" bold style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }} focusable={false}>
              {uploadedFile.name}
            </Text>
            <Text as="div" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }} focusable={false}>
              {formatFileSize(uploadedFile.size)}
            </Text>
          </Box>
          <Button
            onClick={handleRemoveFile}
            disabled={isLoading}
            type="button"
            variant="secondary"
            aria-label={getRemoveFileAriaLabel(uploadedFile.name)}
          >
            {FILE_UPLOAD.fileInfo.removeFile}
          </Button>
        </Box>
      )}
      {uploadedFile && (
        <Box direction="column" spacing="small">
          <Paragraph style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }} focusable={false}>
            {FILE_UPLOAD.messages.fileLoaded}
          </Paragraph>
          <Button
            onClick={handleCalculate}
            disabled={isLoading}
            type="button"
            aria-describedby={isLoading ? 'loading-status' : undefined}
          >
            {isLoading ? FILE_UPLOAD.messages.processingButton : FILE_UPLOAD.messages.calculateButton}
          </Button>
          <Button
            onClick={handleCalculateSync}
            disabled={isLoading}
            type="button"
            variant="secondary"
            aria-describedby={isLoading ? 'loading-status' : undefined}
          >
            {isLoading ? FILE_UPLOAD.messages.processingButton : FILE_UPLOAD.messages.calculateButtonSync}
          </Button>
        </Box>
      )}
      {isLoading && (
        <Paragraph
          id="loading-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}
        >
          {ACCESSIBILITY_LABELS.csvUpload.loadingStatusLabel}: {FILE_UPLOAD.messages.processingStatus}
        </Paragraph>
      )}
      {displayError && (
        <Paragraph
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          style={{ fontSize: '0.875rem', color: 'var(--filedrop-error-text)' }}
        >
          {ACCESSIBILITY_LABELS.csvUpload.errorAlertLabel}: {displayError}
        </Paragraph>
      )}
    </Box>
  );
};