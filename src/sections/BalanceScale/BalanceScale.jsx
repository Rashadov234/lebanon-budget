import { useState } from 'react';
import SectionIntro from '../../components/SectionIntro.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { spendingTypes, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, YEARS } from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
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

function describeBalance(left, right, yearIndex) {
  const year = YEARS[yearIndex];
  if (left === right) return 'Pick two different kinds of spending.';

  const leftAmount = left.amounts[yearIndex];
  const rightAmount = right.amounts[yearIndex];
  if (leftAmount === rightAmount) return `In ${year}, they weigh the same.`;

  const [heavier, lighter] = leftAmount > rightAmount ? [left, right] : [right, left];
  if (!lighter.amounts[yearIndex]) return `In ${year}, only “${heavier.name}” has money in it.`;

  const ratio = heavier.amounts[yearIndex] / lighter.amounts[yearIndex];
  if (ratio < 1.05) return `In ${year}, the two are almost level.`;

  const ratioText = formatNumber(ratio, ratio >= 10 ? 0 : 1);
  return `In ${year}, “${heavier.name}” outweighs “${lighter.name}” ${ratioText} to 1`;
}

export default function BalanceScale() {
  const [leftName, setLeftName] = useState(PRESETS[0].left);
  const [rightName, setRightName] = useState(PRESETS[0].right);
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);

  const left = findType(leftName);
  const right = findType(rightName);

  function applyPreset(preset) {
    setLeftName(preset.left);
    setRightName(preset.right);
  }

  return (
    <section id="what">
      <SectionIntro title="What does it buy?">
        Set two kinds of spending against each other. Every coin is 1% of that year’s budget. Click a
        year under the scale to tip it.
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
        />

        <p className="balance__verdict" aria-live="polite">
          {describeBalance(left, right, yearIndex)}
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
