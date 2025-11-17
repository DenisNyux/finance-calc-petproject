import { Box } from '@/shared/ui';
import { ParsingSettings } from '@/features/parsing-settings';
import { FileUpload } from '@/features/file-upload';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import { useCsvParser } from '@/shared/lib/csv-parser/hooks/useCsvParser';

export const CsvUpload = () => {
  const { isLoading } = useCsvParser();
  const regionId = 'csv-upload-region';

  return (
    <Box
      as="section"
      direction="column"
      spacing="large"
      role="region"
      id={regionId}
      aria-label={ACCESSIBILITY_LABELS.homePage.uploadSectionLabel}
      aria-busy={isLoading}
    >
      <ParsingSettings />
      <FileUpload />
    </Box>
  );
};

