import { useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { spendingTypes, toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, USD, YEARS } from '../../lib/constants.js';
import { formatMoney, formatNumber } from '../../lib/format.js';
import ScaleDrawing from './ScaleDrawing.jsx';
import './BalanceScale.css';

/** Ready-made comparisons. `left` and `right` are item names from the budget. */
const PRESETS = [
  { label: 'Debt or social benefits', left: 'Financial expenses', right: 'Social benefits' },
  {
    label: 'Wages or construction',
    left: 'Allowances, salaries, wages, and their supplements',
    right: 'Constructions under implementation',
  },
  { label: 'Supplies or equipment', left: 'Consumer goods', right: 'Equipment' },
  { label: 'Transfers or maintenance', left: 'Transfers', right: 'Maintenance' },
];

const findType = (name) => spendingTypes.find((type) => type.name === name);

/** `formatAmount` turns an amount in LBP into text in the chosen currency. */
function describeBalance(left, right, yearIndex, formatAmount) {
  const year = YEARS[yearIndex];
  if (left === right) return 'Pick two different kinds of spending.';

  const leftAmount = left.amounts[yearIndex];
  const rightAmount = right.amounts[yearIndex];
  if (leftAmount === rightAmount) return `In ${year}, they weigh the same: ${formatAmount(leftAmount)} each.`;

  const [heavier, lighter] = leftAmount > rightAmount ? [left, right] : [right, left];
  const heavierText = `“${heavier.name}” (${formatAmount(heavier.amounts[yearIndex])})`;
  const lighterText = `“${lighter.name}” (${formatAmount(lighter.amounts[yearIndex])})`;
  if (!lighter.amounts[yearIndex]) return `In ${year}, only ${heavierText} has money in it.`;

  const ratio = heavier.amounts[yearIndex] / lighter.amounts[yearIndex];
  if (ratio < 1.05) return `In ${year}, the two are almost level: ${heavierText} and ${lighterText}.`;

  const ratioText = formatNumber(ratio, ratio >= 10 ? 0 : 1);
  return `In ${year}, ${heavierText} outweighs ${lighterText} ${ratioText} to 1`;
}

export default function BalanceScale() {
  const [leftName, setLeftName] = useState(PRESETS[0].left);
  const [rightName, setRightName] = useState(PRESETS[0].right);
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);

  const left = findType(leftName);
  const right = findType(rightName);

  const formatAmount = (amount) =>
    formatMoney(toCurrency(amount, yearIndex, currency), currency);

  function applyPreset(preset) {
    setLeftName(preset.left);
    setRightName(preset.right);
  }

  return (
    <section id="what">
      <SectionIntro title="What does it buy?">
        Set two kinds of spending against each other. Each pan shows the amount and its share of that
        year’s budget, and every coin is 1% of it. Click a year under the scale to tip it.
      </SectionIntro>

      <div className="card balance">
        <div className="balance__presets">
          {PRESETS.map((preset) => {
            const isSelected = preset.left === leftName && preset.right === rightName;
            return (
              <button
                key={preset.label}
                type="button"
                className={`pill ${isSelected ? 'is-selected' : ''}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
          <CurrencySwitch value={currency} onChange={setCurrency} />
        </div>

        <div className="balance__selects">
          <SpendingSelect label="Left pan" value={leftName} onChange={setLeftName} />
          <SpendingSelect label="Right pan" value={rightName} onChange={setRightName} />
        </div>

        <ScaleDrawing
          // A new key drops the coins again whenever the comparison changes.
          coinsKey={`${leftName}-${rightName}-${yearIndex}`}
          leftShare={left.amounts[yearIndex] / yearTotals[yearIndex]}
          rightShare={right.amounts[yearIndex] / yearTotals[yearIndex]}
          leftAmount={formatAmount(left.amounts[yearIndex])}
          rightAmount={formatAmount(right.amounts[yearIndex])}
        />

        <p className="balance__verdict" aria-live="polite">
          {describeBalance(left, right, yearIndex, formatAmount)}
        </p>

        <YearTrack left={left} right={right} selectedYear={yearIndex} onSelect={setYearIndex} />
      </div>
    </section>
  );
}

function SpendingSelect({ label, value, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {spendingTypes.map(({ name }) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </label>
  );
}

/** One small two-colour bar per year. Clicking it moves the scale to that year. */
function YearTrack({ left, right, selectedYear, onSelect }) {
  const hasRoomForFullYears = useMediaQuery('(min-width: 561px)');

  return (
    <div className="year-track">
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
          {hasRoomForFullYears ? year : `’${year % 100}`}
        </button>
      ))}
    </div>
  );
}
