/**
 * Values that texts in src/data/i18n/ can use as {placeholders}, for example
 * "The full table: {lineCount} lines across {budgetCount} budgets".
 */
import site from '../data/site.json' with { type: 'json' };
import { budgetLines } from './budget.js';
import { FIRST_YEAR_INDEX, LATEST_YEAR_INDEX, YEARS } from './constants.js';

/** @param f the language's formatting, from createI18n */
export function getTemplateValues(f) {
  return {
    firstYear: YEARS[FIRST_YEAR_INDEX],
    latestYear: YEARS[LATEST_YEAR_INDEX],
    budgetCount: f.countWord(YEARS.length),
    lineCount: f.number(budgetLines.length),
    biggestLineCount: f.countWord(site.biggestLines.count),
  };
}
