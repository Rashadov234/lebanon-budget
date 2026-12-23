import { searchableLines, toCurrency } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, YEARS } from '../../lib/constants.js';

/** Sort column for names. Every other column is identified by its year index. */
export const NAME_COLUMN = 'name';

export const getValue = (node, yearIndex, currency) =>
  toCurrency(node.amounts[yearIndex], yearIndex, currency);

/** Adds up a list of nodes, year by year. */
export function sumByYear(nodes, currency) {
  return YEARS.map((_, yearIndex) =>
    nodes.reduce((sum, node) => sum + getValue(node, yearIndex, currency), 0),
  );
}

/** `name` picks a node's name in the page's language, so names sort in that language. */
export function sortNodes(nodes, { column, isDescending }, currency, name) {
  const compare =
    column === NAME_COLUMN
      ? (a, b) => name(a.name).localeCompare(name(b.name))
      : (a, b) => getValue(a, column, currency) - getValue(b, column, currency);
  const direction = isDescending ? -1 : 1;

  return [...nodes].sort((a, b) => compare(a, b) * direction);
}

/** Change in percent. Counts as 100% when there was nothing before. */
export function getPercentChange(before, after) {
  if (before) return (100 * (after - before)) / before;
  return after ? 100 : 0;
}

/** Lines whose path contains the query, in English or Arabic, largest first. */
export function searchLines(query, currency) {
  return searchableLines
    .filter((line) => line.searchText.includes(query))
    .sort(
      (a, b) =>
        getValue(b.node, LATEST_YEAR_INDEX, currency) -
        getValue(a.node, LATEST_YEAR_INDEX, currency),
    );
}

/** The node itself and everything above it, starting from the whole budget. */
export function getAncestry(node) {
  return node.parent ? [...getAncestry(node.parent), node] : [node];
}
