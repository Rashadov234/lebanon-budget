import { useI18n } from '../../components/I18nProvider.jsx';
import { YEARS } from '../../lib/constants.js';
import { getValue, sumByYear } from './tableData.js';

export const MAX_RESULTS = 400;

/** Matching lines with their full path. The total covers all of them, even beyond the limit. */
export default function SearchResults({ results, currency }) {
  const { t, f, name } = useI18n();
  const totals = sumByYear(
    results.map((result) => result.node),
    currency,
  );

  return (
    <table className="data-table data-table--search">
      <thead>
        <tr>
          <th>{t('budgetTable.path')}</th>
          {YEARS.map((year) => (
            <th key={year}>{year}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        <tr className="data-table__total">
          <td>{t('budgetTable.searchTotal', { count: results.length })}</td>
          {totals.map((total, yearIndex) => (
            <td key={yearIndex}>{f.tableMoney(total, currency)}</td>
          ))}
        </tr>

        {results.slice(0, MAX_RESULTS).map(({ node, path, names }) => {
          const shown = names.map(name);
          const separator = ` ${t('common.crumbSeparator')} `;
          return (
            <tr key={path.join('/')}>
              <td>
                {shown.slice(0, -1).map((parent) => `${parent}${separator}`).join('')}
                <span className="data-table__match">{shown.at(-1)}</span>
              </td>
              {YEARS.map((year, yearIndex) => (
                <td key={year}>{f.tableMoney(getValue(node, yearIndex, currency), currency)}</td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
