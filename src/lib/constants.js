/** The budgets in the dataset. There was no 2021 or 2023 budget. */
export const YEARS = [2017, 2018, 2019, 2020, 2022, 2024, 2025, 2026];

/** Official LBP rate per US dollar, in the same order as YEARS. */
export const LBP_PER_USD = [1500, 1500, 1500, 1500, 15000, 89500, 89500, 89500];

/**
 * Amounts are stored as arrays in the same order as YEARS, so the app refers
 * to a year by its position in that array (its "year index").
 */
export const FIRST_YEAR_INDEX = 0;
export const LATEST_YEAR_INDEX = YEARS.length - 1;

export const USD = 'USD';
export const LBP = 'LBP';
export const CURRENCIES = [USD, LBP];

/** The six levels of the budget, from the broadest to the most detailed. */
export const LEVELS = [
  'Administration',
  'Chapter',
  'Position',
  'Item',
  'Paragraph',
  'Detail',
];

export const SOURCE_URL = 'https://elgherbal.org/en/state-budget';
