import { YEARS } from '../../lib/constants.js';
import { formatNumber, formatTableMoney } from '../../lib/format.js';
import { getValue, sumByYear } from './tableData.js';

export const MAX_RESULTS = 400;

/** Matching lines with their full path. The total covers all of them, even beyond the limit. */
export default function SearchResults({ results, currency }) {
  const totals = sumByYear(
    results.map((result) => result.node),
    currency,
  );

  return (
    <table className="data-table data-table--search">
      <thead>
        <tr>
          <th>Path</th>
          {YEARS.map((year) => (
            <th key={year}>{year}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        <tr className="data-table__total">
          <td>Total of all matching lines ({formatNumber(results.length)})</td>
          {totals.map((total, yearIndex) => (
            <td key={yearIndex}>{formatTableMoney(total, currency)}</td>
          ))}
        </tr>

        {results.slice(0, MAX_RESULTS).map(({ node, path }) => {
          const parents = path.slice(0, -1);
          return (
            <tr key={path.join('/')}>
              <td>
                {parents.map((parent) => `${parent} › `).join('')}
                <span className="data-table__match">{path.at(-1)}</span>
              </td>
              {YEARS.map((year, yearIndex) => (
                <td key={year}>{formatTableMoney(getValue(node, yearIndex, currency), currency)}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
