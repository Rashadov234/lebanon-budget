/**
 * Values that texts in site.json can use as {placeholders}, for example
 * "The full table: {lineCount} lines across {budgetCount} budgets".
 */
import site from '../data/site.json' with { type: 'json' };
import { budgetLines } from './budget.js';
import { FIRST_YEAR_INDEX, LATEST_YEAR_INDEX, YEARS } from './constants.js';
import { fillTemplate, formatCountWord, formatNumber } from './format.js';

export const TEMPLATE_VALUES = {
  firstYear: YEARS[FIRST_YEAR_INDEX],
  latestYear: YEARS[LATEST_YEAR_INDEX],
  budgetCount: formatCountWord(YEARS.length),
  lineCount: formatNumber(budgetLines.length),
  biggestLineCount: formatCountWord(site.biggestLines.count),
};

/** Fills a site.json text with TEMPLATE_VALUES. */
export const fillSiteText = (text) => fillTemplate(text, TEMPLATE_VALUES);
