import { Box, Heading, Paragraph } from '@/shared/ui';
import { APP_DESCRIPTION } from '@/entities/app-description';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';

export const AppDescription = () => {
  const headingId = 'app-description-heading';

  return (
    <Box
      as="article"
      direction="column"
      spacing="medium"
      role="article"
      aria-label={ACCESSIBILITY_LABELS.appDescription.articleLabel}
    >
      <Heading level={2} size="xl" id={headingId} focusable={false}>
        {APP_DESCRIPTION.title}
      </Heading>
      <Paragraph focusable={false}>
        {APP_DESCRIPTION.text}
      </Paragraph>
    </Box>
  );
};

