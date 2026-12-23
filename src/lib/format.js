import { LBP } from './constants.js';

/** 1234.5 with 1 decimal -> "1,234.5" */
export function formatNumber(value, decimals = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Short amount for charts: "$1.23B", "$831M", "547.6T". LBP has no symbol. */
export function formatMoney(value, currency) {
  const symbol = currency === LBP ? '' : '$';
  if (!value) return `${symbol}0`;

  // The limits sit just under each unit so that 999.96M shows as 1.00B, not 1,000M.
  if (value >= 999.95e9 && currency === LBP) return `${formatNumber(value / 1e12, 1)}T`;
  if (value >= 999.5e6) {
    return `${symbol}${formatNumber(value / 1e9, currency === LBP ? 1 : 2)}B`;
  }
  if (value >= 999.5e3) return `${symbol}${formatShortNumber(value / 1e6)}M`;
  if (value >= 1e3) return `${symbol}${formatShortNumber(value / 1e3)}K`;
  return `${symbol}${formatNumber(value)}`;
}

/** One decimal below 100, none from 100 up: 87.6, 831. */
function formatShortNumber(value) {
  return formatNumber(value, value < 100 ? 1 : 0);
}

/** Amount for the full table, with the same rounding as Gherbal's own table. */
export function formatTableMoney(value, currency) {
  const symbol = currency === LBP ? '' : '$';
  if (value >= 1e12) return `${symbol}${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `${symbol}${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `${symbol}${(value / 1e6).toFixed(1)}M`;
  if (value >= 1e3) return `${symbol}${(value / 1e3).toFixed(0)}K`;
  return `${symbol}${Math.round(value)}`;
}

/** Fraction as a percentage: 0.267 -> "27%", 0.063 -> "6.3%". */
export function formatShare(fraction) {
  if (fraction >= 0.995 && fraction < 1) return 'over 99%';
  if (fraction >= 0.1) return `${formatNumber(fraction * 100)}%`;
  if (fraction >= 0.001) return `${formatNumber(fraction * 100, 1)}%`;
  return fraction > 0 ? 'under 0.1%' : '0%';
}

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen',
  'nineteen', 'twenty',
];

/** Small counts as words for running text: 8 -> "eight". Larger ones stay digits. */
export function formatCountWord(count) {
  return NUMBER_WORDS[count] ?? formatNumber(count);
}


/** Fills "{name}" placeholders in text from site.json: fillTemplate("{n} lines", { n: 5 }). */
export function fillTemplate(text, values) {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
}
