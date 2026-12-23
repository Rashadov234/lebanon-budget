import { LBP_PER_USD, MISSING_YEARS, SOURCE, YEARS } from '../../lib/constants.js';
import { describeRates } from '../../lib/format.js';
import './Footer.css';

/** "The dataset has no 2021 or 2023 budget." Empty when no year is missing. */
function describeMissingYears() {
  if (MISSING_YEARS.length === 0) return '';
  const years =
    MISSING_YEARS.length === 1
      ? MISSING_YEARS[0]
      : `${MISSING_YEARS.slice(0, -1).join(', ')} or ${MISSING_YEARS.at(-1)}`;
  return ` The dataset has no ${years} budget.`;
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Source:{' '}
          <a href={SOURCE.url}>
            {SOURCE.name}, {SOURCE.title}
          </a>
          , compiled from {SOURCE.compiledFrom}. These are amounts voted in the budget laws, not
          money actually spent.
        </p>
        <p>
          Dollar values use the same official rates as {SOURCE.name}:{' '}
          {describeRates(YEARS, LBP_PER_USD)}. Lira values are not adjusted for inflation.
          {describeMissingYears()} On the scale, anything under 1% of the budget is still shown as
          one coin. Nearly all of “Financial expenses” is interest on public debt.
        </p>
      </div>
    </footer>
  );
}
