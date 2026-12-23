import { useId, useLayoutEffect, useRef, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import YearSelect from '../../components/YearSelect.jsx';
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js';
import { budgetTree } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, LBP, USD } from '../../lib/constants.js';
import Breadcrumbs from './Breadcrumbs.jsx';
import SearchResults, { MAX_RESULTS } from './SearchResults.jsx';
import TreeTable from './TreeTable.jsx';
import { NAME_COLUMN, searchLines } from './tableData.js';
import './BudgetTable.css';

const DEFAULT_SORT = { column: LATEST_YEAR_INDEX, isDescending: true };

function describeResults(count, t) {
  if (count === 0) return t('budgetTable.noResults');
  const limit = count > MAX_RESULTS ? t('budgetTable.resultsLimit', { max: MAX_RESULTS }) : '';
  return `${t('budgetTable.results', { count })}${limit}`;
}

export default function BudgetTable() {
  const { t, values } = useI18n();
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

  let note = t('budgetTable.noteUsd');
  if (currency === LBP) note = t('budgetTable.noteLbp');
  if (query) note = describeResults(results.length, t);

  return (
    <section id="find">
      <SectionIntro title={t('budgetTable.title')}>{t('budgetTable.intro', values)}</SectionIntro>

      <div className="card budget-table">
        <div className="table-controls">
          <div>
            <span className="table-controls__label">{t('common.currencyLabel')}</span>
            <CurrencySwitch value={currency} onChange={setCurrency} />
          </div>
          <div className="table-controls__search">
            <label htmlFor={`${id}-search`}>{t('budgetTable.searchLabel')}</label>
            <input
              id={`${id}-search`}
              type="search"
              placeholder={t('budgetTable.searchPlaceholder')}
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-share`}>{t('budgetTable.shareYear')}</label>
            <YearSelect id={`${id}-share`} value={shareYear} onChange={setShareYear} />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-from`}>{t('budgetTable.changeFrom')}</label>
            <YearSelect id={`${id}-from`} value={changeFrom} onChange={setChangeFrom} />
          </div>
          <div className="table-controls__year">
            <label htmlFor={`${id}-to`}>{t('budgetTable.changeTo')}</label>
            <YearSelect id={`${id}-to`} value={changeTo} onChange={setChangeTo} />
          </div>
        </div>

        {!query && <Breadcrumbs ref={breadcrumbsRef} node={openNode} onOpen={openLine} />}

        <p className="note budget-table__swipe">{t('budgetTable.swipeHint')}</p>

        <div className="scroll-x" ref={tableRef} tabIndex={0} role="region" aria-label={t('budgetTable.tableLabel')}>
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
