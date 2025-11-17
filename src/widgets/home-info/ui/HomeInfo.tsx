import { Box } from '@/shared/ui';
import { AppDescription, Instructions } from '@/features';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';

export const HomeInfo = () => {
  return (
    <Box
      direction="row"
      spacing="large"
      as="section"
      role="region"
      aria-label={ACCESSIBILITY_LABELS.homePage.infoSectionLabel}
    >
      <AppDescription />
      <Instructions />
    </Box>
  );
};

