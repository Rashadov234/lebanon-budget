/**
 * Turns the two compact JSON files into the structures the charts use.
 *
 * names.json  [[englishName, arabicName], ...]
 * lines.json  [[6 name positions, 8 amounts], ...]
 *             - the positions point into names.json, one per level (see LEVELS)
 *             - the amounts are in units of AMOUNT_UNIT_LBP, one per year (see YEARS)
 *
 * Years, rates and levels come from dataset.json, through constants.js.
 */
import names from '../data/names.json' with { type: 'json' };
import lines from '../data/lines.json' with { type: 'json' };
import {
  AMOUNT_UNIT_LBP,
  LBP,
  LATEST_YEAR_INDEX,
  LBP_PER_USD,
  LEVELS,
  SPENDING_TYPE_LEVEL,
  YEARS,
} from './constants.js';

const emptyAmounts = () => YEARS.map(() => 0);

function addAmounts(target, amounts) {
  amounts.forEach((amount, yearIndex) => {
    target[yearIndex] += amount;
  });
}

/** Every budget line: { id, levels: [{ en, ar }, ...], amounts: [LBP per year] } */
export const budgetLines = lines.map((row, id) => ({
  id,
  levels: row.slice(0, LEVELS.length).map((nameIndex) => {
    const [en, ar] = names[nameIndex];
    return { en, ar };
  }),
  amounts: row.slice(LEVELS.length).map((stored) => stored * AMOUNT_UNIT_LBP),
}));

/** Converts an amount in LBP to the chosen currency, at that year's rate. */
export function toCurrency(amountLbp, yearIndex, currency) {
  return currency === LBP ? amountLbp : amountLbp / LBP_PER_USD[yearIndex];
}

/** The most detailed name a line has. Some lines leave their last levels empty. */
export function getLineName(line) {
  return line.levels.findLast((level) => level.en);
}

/** The names above a line's own name, without repeats, in one language ("en" or "ar"). */
export function getLinePath(line, lang = 'en') {
  const parents = line.levels.slice(0, -1).filter((level) => level.en);
  return [...new Set(parents.map((level) => level[lang] || level.en))];
}

function createNode(name, parent) {
  return { name, parent, amounts: emptyAmounts(), children: [] };
}

/** Groups all lines into a tree: administration > chapter > ... > detail. */
function buildTree() {
  const root = createNode({ en: 'All budget', ar: '' }, null);
  const childrenByName = new Map([[root, new Map()]]);

  budgetLines.forEach((line) => {
    let node = root;
    addAmounts(node.amounts, line.amounts);

    line.levels.forEach((name) => {
      if (!name.en) return; // this line skips the level

      const siblings = childrenByName.get(node);
      if (!siblings.has(name.en)) {
        const child = createNode(name, node);
        siblings.set(name.en, child);
        childrenByName.set(child, new Map());
        node.children.push(child);
      }
      node = siblings.get(name.en);
      addAmounts(node.amounts, line.amounts);
    });
  });

  return root;
}

export const budgetTree = buildTree();
export const administrations = budgetTree.children;
export const yearTotals = budgetTree.amounts;

/** Lists the tree's end points with their full path, ready to be searched. */
function listSearchableLines(node, ancestors = []) {
  return node.children.flatMap((child) => {
    const path = [...ancestors, child];
    if (child.children.length > 0) return listSearchableLines(child, path);

    return {
      node: child,
      path: path.map(({ name }) => name.en),
      names: path.map(({ name }) => name),
      searchText: path.map(({ name }) => `${name.en} ${name.ar}`).join(' ').toLowerCase(),
    };
  });
}

export const searchableLines = listSearchableLines(budgetTree);

/**
 * Totals for each kind of spending (wages, transfers...), largest first.
 * `name` is the English name, used as its id; `label` holds both languages.
 */
function listSpendingTypes() {
  const typesByName = new Map();

  budgetLines.forEach((line) => {
    const level = line.levels[SPENDING_TYPE_LEVEL];
    const name = level.en;
    if (!name) return;
    if (!typesByName.has(name)) {
      typesByName.set(name, { name, label: level, amounts: emptyAmounts() });
    }
    addAmounts(typesByName.get(name).amounts, line.amounts);
  });

  return [...typesByName.values()].sort(
    (a, b) => b.amounts[LATEST_YEAR_INDEX] - a.amounts[LATEST_YEAR_INDEX],
  );
}

export const spendingTypes = listSpendingTypes();
