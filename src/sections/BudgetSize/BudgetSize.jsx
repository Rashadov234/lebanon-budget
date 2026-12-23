import { useEffect, useRef, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import { toCurrency, yearTotals } from '../../lib/budget.js';
import {
  FIRST_YEAR_INDEX,
  LATEST_YEAR_INDEX,
  LBP,
  LBP_PER_USD,
  USD,
  YEARS,
} from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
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

/** Example: "2026: 21 times the lira of 2017, but 35% of its dollars. ..." */
function describeYear(yearIndex, t) {
  const year = YEARS[yearIndex];
  const firstYear = YEARS[FIRST_YEAR_INDEX];
  const rate = formatNumber(LBP_PER_USD[yearIndex]);
  if (yearIndex === FIRST_YEAR_INDEX) return t('budgetSize.first', { year, rate });

  const lbpRatio = yearTotals[yearIndex] / yearTotals[FIRST_YEAR_INDEX];
  const usdRatio = totalsInUsd[yearIndex] / totalsInUsd[FIRST_YEAR_INDEX];

  // "21 times the lira" from about double, "85% of the lira" below that.
  const isTimes = lbpRatio >= 1.95;
  const isAnd = usdRatio > 0.9;
  const key = `budgetSize.${isTimes ? 'times' : 'percent'}${isAnd ? 'And' : 'But'}`;

  return t(key, {
    year,
    firstYear,
    rate,
    times: t('budgetSize.times', { count: Math.round(lbpRatio) }),
    lbp: formatNumber(lbpRatio * 100),
    usd: formatNumber(usdRatio * 100),
  });
}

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

        <p className="finding budget-size__finding" aria-live="polite">
          {describeYear(selectedYear, t)}
        </p>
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
