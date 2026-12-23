import { LBP } from './constants.js';

/**
 * 1234.5 with 1 decimal -> "1,234.5". Both languages use Western digits, as is
 * usual for figures in Lebanon.
 */
export function formatNumber(value, decimals = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Fills "{name}" placeholders: fillTemplate("{n} lines", { n: 5 }) -> "5 lines". */
export function fillTemplate(text, values) {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
}

/** One decimal below 100, none from 100 up: 87.6, 831. */
function formatShortNumber(value) {
  return formatNumber(value, value < 100 ? 1 : 0);
}

/** Picks the unit for a short amount: 26.1e12 LBP -> ["26.1", "T"]. */
function shortAmount(value, currency) {
  if (!value) return ['0', ''];
  // The limits sit just under each unit so that 999.96M shows as 1.00B, not 1,000M.
  if (value >= 999.95e9 && currency === LBP) return [formatNumber(value / 1e12, 1), 'T'];
  if (value >= 999.5e6) return [formatNumber(value / 1e9, currency === LBP ? 1 : 2), 'B'];
  if (value >= 999.5e3) return [formatShortNumber(value / 1e6), 'M'];
  if (value >= 1e3) return [formatShortNumber(value / 1e3), 'K'];
  return [formatNumber(value), ''];
}

/**
 * Formatting for one language. `words` is the "format" part of that
 * language's file in src/data/i18n/: unit names, money patterns and the like.
 */
export function createFormat(words) {
  const { units } = words;

  /** "1.24" + "B" in USD -> "$1.24B" in English, "1.24 مليار $" in Arabic. */
  const money = (number, unit, currency) =>
    fillTemplate(words.money[currency], { number: `${number}${unit ? units[unit] : ''}` });

  return {
    number: formatNumber,

    /** Short amount for charts: "$1.23B", "$831M", "547.6T". LBP has no symbol. */
    money: (value, currency) => money(...shortAmount(value, currency), currency),

    /** Billions with one decimal: "$5.1B". */
    billions: (value, currency) => money(formatNumber(value / 1e9, 1), 'B', currency),

    /**
     * The same short amount in two parts, for narrow chart labels that put the
     * unit under the number: { number: "26.1", unit: "تريليون" }. The unit
     * part includes the currency symbol where the language writes one.
     */
    moneyParts(value, currency, billionsOnly = false) {
      const [number, unit] = billionsOnly
        ? [formatNumber(value / 1e9, 1), 'B']
        : shortAmount(value, currency);
      const rest = fillTemplate(words.money[currency], { number: unit ? units[unit] : '' });
      return { number, unit: rest.trim() };
    },

    /** Whether chart labels put the unit on its own line (long unit words, as in Arabic). */
    stacksChartUnits: Boolean(words.stackChartUnits),

    /** Amount for the full table, with the same rounding as Gherbal's own table. */
    tableMoney(value, currency) {
      if (value >= 1e12) return money((value / 1e12).toFixed(2), 'T', currency);
      if (value >= 1e9) return money((value / 1e9).toFixed(2), 'B', currency);
      if (value >= 1e6) return money((value / 1e6).toFixed(1), 'M', currency);
      if (value >= 1e3) return money((value / 1e3).toFixed(0), 'K', currency);
      return money(`${Math.round(value)}`, '', currency);
    },

    /** Fraction as a percentage: 0.267 -> "27%", 0.063 -> "6.3%". */
    share(fraction) {
      if (fraction >= 0.995 && fraction < 1) return words.overShare;
      if (fraction >= 0.1) return `${formatNumber(fraction * 100)}%`;
      if (fraction >= 0.001) return `${formatNumber(fraction * 100, 1)}%`;
      return fraction > 0 ? words.underShare : '0%';
    },

    /** Small counts as words where the language has them: 8 -> "eight". Otherwise digits. */
    countWord: (count) => words.numberWords[count] ?? formatNumber(count),

    /** A name in quotation marks: “Name” or «الاسم». */
    quote: (text) => fillTemplate(words.quote, { text }),
  };
}
