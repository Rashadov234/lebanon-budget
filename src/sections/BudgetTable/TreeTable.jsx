import { useI18n } from '../../components/I18nProvider.jsx';
import { LATEST_YEAR_INDEX, YEARS } from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
import ChangeBadge from './ChangeBadge.jsx';
import {
  getAncestry,
  getPercentChange,
  getValue,
  NAME_COLUMN,
  sortNodes,
  sumByYear,
} from './tableData.js';

/** Later rows start sliding in after a short delay, up to this many steps. */
const MAX_DELAY_STEPS = 16;

/** The lines directly inside `node`, with all years side by side. */
export default function TreeTable({
  node,
  currency,
  shareYear,
  changeFrom,
  changeTo,
  sort,
  shouldAnimateRows,
  onSort,
  onOpen,
}) {
  const { t, f, raw, name } = useI18n();
  const rows = sortNodes(node.children, sort, currency, name);
  const totals = sumByYear(node.children, currency);
  const largestLatestValue = Math.max(
    1,
    ...rows.map((row) => getValue(row, LATEST_YEAR_INDEX, currency)),
  );
  const depth = getAncestry(node).length - 1;

  return (
    <table className={`data-table data-table--tree ${shouldAnimateRows ? 'is-entering' : ''}`}>
      <thead>
        <tr>
          <SortableHeader
            label={raw('budgetTable.levels')[depth]}
            column={NAME_COLUMN}
            sort={sort}
            onSort={onSort}
          />
          <th>{`% ${YEARS[shareYear]}`}</th>
          <th>{t('budgetTable.changeHeader', { from: YEARS[changeFrom], to: YEARS[changeTo] })}</th>
          {YEARS.map((year, yearIndex) => (
            <SortableHeader
              key={year}
              label={year}
              column={yearIndex}
              sort={sort}
              onSort={onSort}
            />
          ))}
        </tr>
      </thead>

      <tbody>
        <tr className="data-table__total">
          <td>{t('budgetTable.total')}</td>
          <td>100%</td>
          <td />
          {totals.map((total, yearIndex) => (
            <td key={yearIndex}>{f.tableMoney(total, currency)}</td>
          ))}
        </tr>

        {rows.map((row, index) => {
          const canOpen = row.children.length > 0;
          const latestValue = getValue(row, LATEST_YEAR_INDEX, currency);
          const share = (100 * getValue(row, shareYear, currency)) / (totals[shareYear] || 1);
          const change = getPercentChange(
            getValue(row, changeFrom, currency),
            getValue(row, changeTo, currency),
          );

          return (
            <tr
              // The parent is part of the key so that rows are new, and slide in, on every level.
              key={`${depth}-${node.name.en}-${row.name.en}`}
              className={canOpen ? 'can-open' : ''}
              style={{ '--delay-step': Math.min(index, MAX_DELAY_STEPS) }}
              onClick={canOpen ? () => onOpen(row) : undefined}
            >
              <td>
                <span
                  className="data-table__name-bar"
                  style={{ width: `${((latestValue / largestLatestValue) * 100).toFixed(1)}%` }}
                />
                <span className="data-table__name">
                  {canOpen ? (
                    <>
                      <button type="button">{name(row.name)}</button>
                      <span className="data-table__arrow">{t('common.openArrow')}</span>
                    </>
                  ) : (
                    <span className="data-table__last-level">{name(row.name)}</span>
                  )}
                </span>
              </td>
              <td>{`${formatNumber(share, 1)}%`}</td>
              <td>
                <ChangeBadge percent={change} />
              </td>
              {YEARS.map((year, yearIndex) => (
                <td key={year} className={yearIndex === shareYear ? 'is-highlighted' : ''}>
                  {f.tableMoney(getValue(row, yearIndex, currency), currency)}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function SortableHeader({ label, column, sort, onSort }) {
  const isSorted = sort.column === column;
  const direction = sort.isDescending ? 'descending' : 'ascending';
  const arrow = sort.isDescending ? ' ▾' : ' ▴';

  return (
    <th aria-sort={isSorted ? direction : undefined}>
      <button type="button" onClick={() => onSort(column)}>
        {isSorted ? `${label}${arrow}` : label}
      </button>
    </th>
  );
}
