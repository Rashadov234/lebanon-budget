/**
 * Facts about the dataset, read from src/data/dataset.json. Edit the JSON,
 * not this file: everything here is derived from it.
 */
import dataset from '../data/dataset.json' with { type: 'json' };

/** The budgets in the dataset, oldest first. Some calendar years have no budget. */
export const YEARS = dataset.years.map(({ year }) => year);

/** Official LBP rate per US dollar, in the same order as YEARS. */
export const LBP_PER_USD = dataset.years.map(({ lbpPerUsd }) => lbpPerUsd);

/** Amounts in lines.json are stored in this many LBP (1000 = thousands). */
export const AMOUNT_UNIT_LBP = dataset.amountUnitLbp;

/**
 * Amounts are stored as arrays in the same order as YEARS, so the app refers
 * to a year by its position in that array (its "year index").
 */
export const FIRST_YEAR_INDEX = 0;
export const LATEST_YEAR_INDEX = YEARS.length - 1;

/** "2017–2026" */
export const YEAR_RANGE = `${YEARS[FIRST_YEAR_INDEX]}–${YEARS[LATEST_YEAR_INDEX]}`;

/** Calendar years between the first and latest budget that have no budget. */
export const MISSING_YEARS = Array.from(
  { length: YEARS[LATEST_YEAR_INDEX] - YEARS[FIRST_YEAR_INDEX] + 1 },
  (_, offset) => YEARS[FIRST_YEAR_INDEX] + offset,
).filter((year) => !YEARS.includes(year));

export const USD = 'USD';
export const LBP = 'LBP';
export const CURRENCIES = [USD, LBP];

/** The levels of the budget, from the broadest to the most detailed. */
export const LEVELS = dataset.levels;

/** The level that says what kind of spending a line is (wages, transfers...). */
export const SPENDING_TYPE_LEVEL = LEVELS.indexOf(dataset.spendingTypeLevel);

/** { name, title, url, compiledFrom } */
export const SOURCE = dataset.source;
