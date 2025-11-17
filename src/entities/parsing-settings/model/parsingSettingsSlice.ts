import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BankType } from '@/entities/transaction';

interface ParsingSettingsState {
  bank: BankType;
  excludeTransfers: boolean;
}

const initialState: ParsingSettingsState = {
  bank: 'tinkoff',
  excludeTransfers: false,
};

const parsingSettingsSlice = createSlice({
  name: 'parsingSettings',
  initialState,
  reducers: {
    setBank: (state, action: PayloadAction<BankType>) => {
      state.bank = action.payload;
    },
    setExcludeTransfers: (state, action: PayloadAction<boolean>) => {
      state.excludeTransfers = action.payload;
    },
  },
});

export const { setBank, setExcludeTransfers } = parsingSettingsSlice.actions;
export default parsingSettingsSlice.reducer;

