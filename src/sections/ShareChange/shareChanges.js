import { administrations, yearTotals } from '../../lib/budget.js';

/** How many administrations the chart shows: the ones whose share moved most. */
export const VISIBLE_CHANGES = 12;

/** An administration's percentage of the whole budget in one year. */
function getShare(administration, yearIndex) {
  return (administration.amounts[yearIndex] / yearTotals[yearIndex]) * 100;
}

const bySizeOfChange = (a, b) => Math.abs(b.change) - Math.abs(a.change);
const fromGainToLoss = (a, b) => b.change - a.change;

/** Compares every administration's share of the budget between two years. */
export function compareShares(fromYear, toYear) {
  const all = administrations.map((administration) => {
    const from = getShare(administration, fromYear);
    const to = getShare(administration, toYear);
    return { name: administration.name, from, to, change: to - from };
  });

  const sorted = [...all].sort(bySizeOfChange);
  const hidden = sorted.slice(VISIBLE_CHANGES);

  return {
    visible: sorted.slice(0, VISIBLE_CHANGES).sort(fromGainToLoss),
    hiddenCount: hidden.length,
    largestHiddenChange: Math.abs(hidden[0].change),
    axis: createAxis(Math.max(...all.flatMap(({ from, to }) => [from, to]))),
  };
}

/** Picks round steps for the axis, with some room after the largest share. */
function createAxis(largestShare) {
  const step = largestShare > 25 ? 10 : 5;
  const stepCount = Math.ceil(largestShare / step + 0.15);
  return { step, stepCount, max: step * stepCount };
}
