import { Box, Heading, Select, Checkbox, VisuallyHidden } from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { PARSING_SETTINGS, BANK_OPTIONS } from '@/entities/parsing-settings';
import { setBank, setExcludeTransfers } from '@/entities/parsing-settings';
import { ACCESSIBILITY_LABELS } from '@/entities/accessibility';
import type { RootState } from '@/shared/config/store';
import type { BankType } from '@/entities/transaction';

export const ParsingSettings = () => {
  const dispatch = useDispatch();
  const selectedBank = useSelector(
    (state: RootState) => state.parsingSettings.bank
  );
  const excludeTransfers = useSelector(
    (state: RootState) => state.parsingSettings.excludeTransfers
  );

  const headingId = 'parsing-settings-heading';
  const bankSelectDescriptionId = 'bank-select-description';

  const handleBankChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setBank(e.target.value as BankType));
  };

  const handleExcludeTransfersChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    dispatch(setExcludeTransfers(e.target.checked));
  };

  return (
    <Box
      as="section"
      direction="column"
      spacing="medium"
      role="group"
      aria-label={ACCESSIBILITY_LABELS.parsingSettings.groupLabel}
    >
      <Heading level={2} size="xl" id={headingId} focusable={false}>
        {PARSING_SETTINGS.title}
      </Heading>
      <Box direction="column" spacing="medium">
        <Box direction="column" spacing="small">
          <Select
            label={PARSING_SETTINGS.bank.label}
            options={BANK_OPTIONS}
            value={selectedBank}
            onChange={handleBankChange}
            aria-label={PARSING_SETTINGS.bank.ariaLabel}
            aria-describedby={bankSelectDescriptionId}
          />
          <VisuallyHidden id={bankSelectDescriptionId}>
            {PARSING_SETTINGS.bank.ariaDescription}
          </VisuallyHidden>
        </Box>
        <Checkbox
          label={PARSING_SETTINGS.excludeTransfers.label}
          checked={excludeTransfers}
          onChange={handleExcludeTransfersChange}
          aria-label={PARSING_SETTINGS.excludeTransfers.ariaLabel}
        />
      </Box>
    </Box>
  );
};

