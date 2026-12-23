import { useId, useLayoutEffect, useRef, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import YearSelect from '../../components/YearSelect.jsx';
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js';
import { budgetTree } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, LBP, USD, YEARS } from '../../lib/constants.js';
import Breadcrumbs from './Breadcrumbs.jsx';
import SearchResults, { MAX_RESULTS } from './SearchResults.jsx';
import TreeTable from './TreeTable.jsx';
import { NAME_COLUMN, searchLines } from './tableData.js';
import { formatCountWord, formatNumber } from '../../lib/format.js';
import './BudgetTable.css';

const DEFAULT_SORT = { column: LATEST_YEAR_INDEX, isDescending: true };

function describeResults(count) {
  if (count === 0) return 'No line matches. Try a shorter word.';
  const limit = count > MAX_RESULTS ? ` (showing ${MAX_RESULTS})` : '';
  return `${formatNumber(count)} matching ${count > 1 ? 'lines' : 'line'}${limit}`;
}

export default function BudgetTable() {
  const [currency, setCurrency] = useState(USD);
  const [searchInput, setSearchInput] = useState('');
  const [shareYear, setShareYear] = useState(LATEST_YEAR_INDEX);
  const [changeFrom, setChangeFrom] = useState(LATEST_YEAR_INDEX - 1);
  const [changeTo, setChangeTo] = useState(LATEST_YEAR_INDEX);
  const [openNode, setOpenNode] = useState(budgetTree);
  const [sort, setSort] = useState(DEFAULT_SORT);
  // Rows slide in when a line is opened, but not when they are sorted.
  const [shouldAnimateRows, setShouldAnimateRows] = useState(false);

  const breadcrumbsRef = useRef(null);
  const tableRef = useRef(null);
  const id = useId();

  const query = useDebouncedValue(searchInput, 200).trim().toLowerCase();
  const results = query ? searchLines(query, currency) : [];

  function openLine(node) {
    setOpenNode(node);
    setSort(DEFAULT_SORT);
    setShouldAnimateRows(true);
  }

  function sortBy(column) {
    setShouldAnimateRows(false);
    setSort((current) => {
      if (current.column === column) return { column, isDescending: !current.isDescending };
      return { column, isDescending: column !== NAME_COLUMN }; // names start from A
    });
  }

  // After opening a line, bring the top of the table back into view.
  useLayoutEffect(() => {
    if (!shouldAnimateRows) return;
    tableRef.current.scrollLeft = 0;
    if (breadcrumbsRef.current?.getBoundingClientRect().top < 0) {
      breadcrumbsRef.current.scrollIntoView({ block: 'start' });
    }
  }, [openNode, shouldAnimateRows]);

  let note = 'Values in US dollars, converted at each year’s official rate.';
  if (currency === LBP) note = 'Values in Lebanese pounds.';
  if (query) note = describeResults(results.length);

  return (
    <section id="find">
      <SectionIntro title="Every line, every year">
        The full budget table, with all {formatCountWord(YEARS.length)} budgets side by side. Click a line to open what is
        inside it, or a year to sort by it. Search works in English and Arabic.
      </SectionIntro>

      <div className="card budget-table">
        <div className="table-controls">
          <div>
            <span className="table-controls__label">Currency</span>
            <CurrencySwitch value={currency} onChange={setCurrency} />
          </div>
          <div className="table-controls__search">
            <label htmlFor={`${id}-search`}>Search all lines</label>
            <input
              id={`${id}-search`}
              type="search"
              placeholder="Line name…"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-share`}>% of year</label>
            <YearSelect id={`${id}-share`} value={shareYear} onChange={setShareYear} />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-from`}>Change from</label>
            <YearSelect id={`${id}-from`} value={changeFrom} onChange={setChangeFrom} />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-to`}>to</label>
            <YearSelect id={`${id}-to`} value={changeTo} onChange={setChangeTo} />
          </div>
        </div>

        {!query && <Breadcrumbs ref={breadcrumbsRef} node={openNode} onOpen={openLine} />}

        <div className="scroll-x" ref={tableRef} tabIndex={0} role="region" aria-label="Budget table">
          {query ? (
            results.length > 0 && <SearchResults results={results} currency={currency} />
          ) : (
            <TreeTable
              node={openNode}
              currency={currency}
              shareYear={shareYear}
              changeFrom={changeFrom}
              changeTo={changeTo}
              sort={sort}
              shouldAnimateRows={shouldAnimateRows}
              onSort={sortBy}
              onOpen={openLine}
            />
          )}
        </div>

        <p className="note budget-table__note" aria-live="polite">
          {note}
        </p>
      </div>
    </section>
  );
}
