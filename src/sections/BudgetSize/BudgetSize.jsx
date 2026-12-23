import { useEffect, useRef, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import { toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, LBP, USD, YEARS } from '../../lib/constants.js';
import './BudgetSize.css';

const MAX_BAR_HEIGHT = 220;

/** Every calendar year from the first budget to the latest, including years with no budget. */
const CALENDAR_YEARS = Array.from(
  { length: YEARS.at(-1) - YEARS[0] + 1 },
  (_, offset) => YEARS[0] + offset,
);

const totalsInUsd = yearTotals.map((total, yearIndex) => toCurrency(total, yearIndex, USD));

/** Each year's total and the largest one, in the currency the chart shows. */
const TOTALS = { [LBP]: yearTotals, [USD]: totalsInUsd };
const LARGEST = { [LBP]: Math.max(...yearTotals), [USD]: Math.max(...totalsInUsd) };

export default function BudgetSize() {
  const { t, values } = useI18n();
  const [selectedYear, setSelectedYear] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);
  const scrollRef = useRef(null);

  // Where the chart is wider than the screen, start at the latest year.
  useEffect(() => {
    scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, []);

  return (
    <section id="howmuch">
      <SectionIntro title={t('budgetSize.title')}>{t('budgetSize.intro', values)}</SectionIntro>

      <div className="card budget-size">
        <div className="budget-size__controls">
          <span className={`budget-size__legend legend-${currency.toLowerCase()}`}>
            {t(currency === USD ? 'budgetSize.legendUsd' : 'budgetSize.legendLbp')}
          </span>
          <CurrencySwitch value={currency} onChange={setCurrency} />
        </div>

        <div className="scroll-x ltr" ref={scrollRef}>
          <div className="year-columns">
            {CALENDAR_YEARS.map((year) => {
              const yearIndex = YEARS.indexOf(year);
              if (yearIndex === -1) return <EmptyYearColumn key={year} year={year} />;

              return (
                <YearColumn
                  key={year}
                  yearIndex={yearIndex}
                  currency={currency}
                  isSelected={yearIndex === selectedYear}
                  onSelect={() => setSelectedYear(yearIndex)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** One year: its bar, with the amount on top, standing on the year. */
function YearColumn({ yearIndex, currency, isSelected, onSelect }) {
  const total = TOTALS[currency][yearIndex];

  return (
    <button
      type="button"
      className={`year-column ${isSelected ? 'is-selected' : ''}`}
      onClick={onSelect}
    >
      <span className="year-column__amount">
        <ChartAmount value={total} currency={currency} billionsOnly={currency === USD} />
        <span
          className={`year-column__bar year-column__bar--${currency.toLowerCase()}`}
          style={{ height: (total / LARGEST[currency]) * MAX_BAR_HEIGHT }}
        />
      </span>
      <span className="year-column__year">{YEARS[yearIndex]}</span>
    </button>
  );
}

function EmptyYearColumn({ year }) {
  const { t } = useI18n();
  return (
    <div className="year-column year-column--empty">
      <span />
      <span className="year-column__year">
        {year}
        <small>{t('budgetSize.noData')}</small>
      </span>
    </div>
  );
}

/**
 * An amount over a column. Arabic unit words ("تريليون") are wider than the
 * column, so there the unit goes on its own line under the number.
 */
function ChartAmount({ value, currency, billionsOnly = false }) {
  const { f } = useI18n();

  if (!f.stacksChartUnits) {
    const text = billionsOnly ? f.billions(value, currency) : f.money(value, currency);
    return <span className="year-column__value">{text}</span>;
  }

  const { number, unit } = f.moneyParts(value, currency, billionsOnly);
  return (
    <span className="year-column__value year-column__value--stacked">
      <span dir="ltr">{number}</span>
      {unit && <small dir="rtl">{unit}</small>}
    </span>
  );
}
