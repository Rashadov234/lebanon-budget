import { useEffect, useRef, useState } from 'react';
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
import { formatCountWord, formatMoney, formatNumber } from '../../lib/format.js';
import './BudgetSize.css';

const MAX_BAR_HEIGHT = 170;

/** Every calendar year from the first budget to the latest, including years with no budget. */
const CALENDAR_YEARS = Array.from(
  { length: YEARS.at(-1) - YEARS[0] + 1 },
  (_, offset) => YEARS[0] + offset,
);

const totalsInUsd = yearTotals.map((total, yearIndex) => toCurrency(total, yearIndex, USD));
const largestLbp = Math.max(...yearTotals);
const largestUsd = Math.max(...totalsInUsd);

/** Example: "2026: 21 times the lira of 2017, but 35% of its dollars. ..." */
function describeYear(yearIndex) {
  if (yearIndex === FIRST_YEAR_INDEX) {
    return (
      `${YEARS[FIRST_YEAR_INDEX]}: the first budget in the data. ` +
      `One dollar was counted as LBP ${formatNumber(LBP_PER_USD[FIRST_YEAR_INDEX])}.`
    );
  }

  const lbpRatio = yearTotals[yearIndex] / yearTotals[FIRST_YEAR_INDEX];
  const usdRatio = totalsInUsd[yearIndex] / totalsInUsd[FIRST_YEAR_INDEX];

  const lira =
    lbpRatio >= 1.95 ? `${formatNumber(lbpRatio)} times` : `${formatNumber(lbpRatio * 100)}% of`;
  const joiningWord = usdRatio > 0.9 ? 'and' : 'but';
  const rate = formatNumber(LBP_PER_USD[yearIndex]);

  return (
    `${YEARS[yearIndex]}: ${lira} the lira of ${YEARS[FIRST_YEAR_INDEX]}, ${joiningWord} ` +
    `${formatNumber(usdRatio * 100)}% of its dollars. One dollar was counted as LBP ${rate}.`
  );
}

export default function BudgetSize() {
  const [selectedYear, setSelectedYear] = useState(LATEST_YEAR_INDEX);
  const scrollRef = useRef(null);

  // Where the chart is wider than the screen, start at the latest year.
  useEffect(() => {
    scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
  }, []);

  return (
    <section id="howmuch">
      <SectionIntro title="How big is the budget? Far more lira, far fewer dollars">
        The same {formatCountWord(YEARS.length)} budgets counted twice. Lira rises above the line, and what it is worth in
        dollars hangs below. Click a year to read it.
      </SectionIntro>

      <div className="card budget-size">
        <div className="budget-size__legend">
          <span className="legend-lbp">In lira</span>
          <span className="legend-usd">In dollars, at that year’s official rate</span>
        </div>

        <div className="scroll-x" ref={scrollRef}>
          <div className="year-columns">
            {CALENDAR_YEARS.map((year) => {
              const yearIndex = YEARS.indexOf(year);
              if (yearIndex === -1) return <EmptyYearColumn key={year} year={year} />;

              return (
                <YearColumn
                  key={year}
                  yearIndex={yearIndex}
                  isSelected={yearIndex === selectedYear}
                  onSelect={() => setSelectedYear(yearIndex)}
                />
              );
            })}
          </div>
        </div>

        <p className="finding budget-size__finding" aria-live="polite">
          {describeYear(selectedYear)}
        </p>
      </div>
    </section>
  );
}

function YearColumn({ yearIndex, isSelected, onSelect }) {
  const lbp = yearTotals[yearIndex];
  const usd = totalsInUsd[yearIndex];

  return (
    <button
      type="button"
      className={`year-column ${isSelected ? 'is-selected' : ''}`}
      onClick={onSelect}
    >
      <span className="year-column__lbp">
        <span className="year-column__value">{formatMoney(lbp, LBP)}</span>
        <span
          className="year-column__bar"
          style={{ height: (lbp / largestLbp) * MAX_BAR_HEIGHT }}
        />
      </span>
      <span className="year-column__year">{YEARS[yearIndex]}</span>
      <span className="year-column__usd">
        <span
          className="year-column__bar"
          style={{ height: (usd / largestUsd) * MAX_BAR_HEIGHT }}
        />
        <span className="year-column__value">{`$${formatNumber(usd / 1e9, 1)}B`}</span>
      </span>
    </button>
  );
}

function EmptyYearColumn({ year }) {
  return (
    <div className="year-column year-column--empty">
      <span />
      <span className="year-column__year">
        {year}
        <small>no data</small>
      </span>
      <span />
    </div>
  );
}
