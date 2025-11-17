import { Box, Heading, Paragraph, List, ListItem } from '@/shared/ui';
import { INSTRUCTIONS } from '@/entities/instructions';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';

export const Instructions = () => {
  const headingId = 'instructions-heading';

  return (
    <Box
      as="article"
      direction="column"
      spacing="medium"
      role="region"
      aria-label={ACCESSIBILITY_LABELS.instructions.regionLabel}
    >
      <Heading level={2} size="xl" id={headingId} focusable={false}>
        Как использовать
      </Heading>
      <List variant="ordered">
        {INSTRUCTIONS.map((instruction, index) => (
          <ListItem key={index}>
            <Paragraph focusable={false}>{instruction}</Paragraph>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

