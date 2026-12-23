import { useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import site from '../../data/site.json' with { type: 'json' };
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { spendingTypes, toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, USD, YEARS } from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
import ScaleDrawing from './ScaleDrawing.jsx';
import './BalanceScale.css';

/** The comparison shown first, from site.json. Names are spending types' English names. */
const { defaultLeft: DEFAULT_LEFT, defaultRight: DEFAULT_RIGHT } = site.balanceScale;

const findType = (name) => spendingTypes.find((type) => type.name === name);

/** The sentence under the scale. `formatAmount` turns an amount in LBP into text. */
function describeBalance(left, right, yearIndex, formatAmount, { t, f, name }) {
  const year = YEARS[yearIndex];
  if (left === right) return t('balance.different');

  const leftAmount = left.amounts[yearIndex];
  const rightAmount = right.amounts[yearIndex];
  if (leftAmount === rightAmount) {
    return t('balance.same', { year, amount: formatAmount(leftAmount) });
  }

  const [heavier, lighter] = leftAmount > rightAmount ? [left, right] : [right, left];
  const describe = (type) =>
    t('balance.item', { name: name(type.label), amount: formatAmount(type.amounts[yearIndex]) });
  const texts = { year, heavier: describe(heavier), lighter: describe(lighter) };
  if (!lighter.amounts[yearIndex]) return t('balance.onlyOne', texts);

  const ratio = heavier.amounts[yearIndex] / lighter.amounts[yearIndex];
  if (ratio < 1.05) return t('balance.level', texts);

  return t('balance.outweighs', { ...texts, ratio: f.number(ratio, ratio >= 10 ? 0 : 1) });
}

export default function BalanceScale() {
  const i18n = useI18n();
  const { t, f } = i18n;
  const [leftName, setLeftName] = useState(DEFAULT_LEFT);
  const [rightName, setRightName] = useState(DEFAULT_RIGHT);
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);

  const left = findType(leftName);
  const right = findType(rightName);

  const formatAmount = (amount) => f.money(toCurrency(amount, yearIndex, currency), currency);

  return (
    <section id="what">
      <SectionIntro title={t('balance.title')}>{t('balance.intro')}</SectionIntro>

      <div className="card balance">
        <div className="balance__selects">
          <SpendingSelect label={t('balance.leftPan')} value={leftName} onChange={setLeftName} />
          <SpendingSelect label={t('balance.rightPan')} value={rightName} onChange={setRightName} />
          <CurrencySwitch value={currency} onChange={setCurrency} />
        </div>

        <ScaleDrawing
          // A new key drops the coins again whenever the comparison changes.
          coinsKey={`${leftName}-${rightName}-${yearIndex}`}
          leftShare={left.amounts[yearIndex] / yearTotals[yearIndex]}
          rightShare={right.amounts[yearIndex] / yearTotals[yearIndex]}
          leftAmount={formatAmount(left.amounts[yearIndex])}
          rightAmount={formatAmount(right.amounts[yearIndex])}
        />

        {/* Shown on phones only, where the amounts on the pans are too small to read. */}
        <div className="balance__readout ltr" aria-hidden="true">
          <span className="balance__readout-left">
            {formatAmount(left.amounts[yearIndex])} · {f.share(left.amounts[yearIndex] / yearTotals[yearIndex])}
          </span>
          <span className="balance__readout-right">
            {formatAmount(right.amounts[yearIndex])} · {f.share(right.amounts[yearIndex] / yearTotals[yearIndex])}
          </span>
        </div>

        <p className="balance__verdict" aria-live="polite">
          {describeBalance(left, right, yearIndex, formatAmount, i18n)}
        </p>

        <YearTrack left={left} right={right} selectedYear={yearIndex} onSelect={setYearIndex} />
      </div>
    </section>
  );
}

/** Options show the page's language; their values stay the English names. */
function SpendingSelect({ label, value, onChange }) {
  const { name } = useI18n();

  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {spendingTypes.map((type) => (
          <option key={type.name} value={type.name}>
            {name(type.label)}
          </option>
        ))}
      </select>
    </label>
  );
}

/** One small two-colour bar per year. Clicking it moves the scale to that year. */
function YearTrack({ left, right, selectedYear, onSelect }) {
  const hasRoomForFullYears = useMediaQuery('(min-width: 561px)');

  return (
    // Oldest year first in both languages, and the left colour on the left, like the pans.
    <div className="year-track ltr">
      {YEARS.map((year, yearIndex) => (
        <button
          key={year}
          type="button"
          className={yearIndex === selectedYear ? 'is-selected' : ''}
          aria-label={year}
          onClick={() => onSelect(yearIndex)}
        >
          <span className="year-track__bar">
            {/* A tiny minimum keeps the bar visible when both amounts are zero. */}
            <span className="year-track__left" style={{ flex: left.amounts[yearIndex] || 0.001 }} />
            <span
              className="year-track__right"
              style={{ flex: right.amounts[yearIndex] || 0.001 }}
            />
          </span>
          {hasRoomForFullYears ? year : `’${formatNumber(year % 100)}`}
        </button>
      ))}
    </div>
  );
}
