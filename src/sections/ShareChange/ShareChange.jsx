import { useId, useMemo, useState } from 'react';
import SectionIntro from '../../components/SectionIntro.jsx';
import YearSelect from '../../components/YearSelect.jsx';
import { FIRST_YEAR_INDEX, LATEST_YEAR_INDEX, YEARS } from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
import ShareRow from './ShareRow.jsx';
import { compareShares } from './shareChanges.js';
import '../../components/controls.css';
import './ShareChange.css';

function describeChanges(changes, fromYear, toYear) {
  if (fromYear === toYear) return 'Pick two different years.';

  const winner = changes.at(0);
  const loser = changes.at(-1);
  return (
    `From ${YEARS[fromYear]} to ${YEARS[toYear]}, ` +
    `“${winner.name.en}” gained the most, ${formatNumber(winner.change, 1)} points, ` +
    `and “${loser.name.en}” lost the most, ${formatNumber(-loser.change, 1)}.`
  );
}

export default function ShareChange() {
  const [fromYear, setFromYear] = useState(FIRST_YEAR_INDEX);
  const [toYear, setToYear] = useState(LATEST_YEAR_INDEX);
  const fromId = useId();
  const toId = useId();

  const { visible, hiddenCount, largestHiddenChange, axis } = useMemo(
    () => compareShares(fromYear, toYear),
    [fromYear, toYear],
  );

  return (
    <section id="shift">
      <SectionIntro title="Whose share grew, and whose shrank?">
        Each dot travels from an administration’s slice of one budget to its slice of another. Pick
        any two years.
      </SectionIntro>

      <div className="card share-change">
        <div className="controls">
          <div className="share-change__years">
            <label htmlFor={fromId}>From</label>
            <YearSelect id={fromId} value={fromYear} onChange={setFromYear} />
            <label htmlFor={toId}>to</label>
            <YearSelect id={toId} value={toYear} onChange={setToYear} />
          </div>
          <span className="note">Share of that year’s whole budget</span>
        </div>

        <p className="finding" aria-live="polite">
          {describeChanges(visible, fromYear, toYear)}
        </p>

        <Axis {...axis} />
        {visible.map((row) => (
          // The years are part of the key so that every dot travels again when they change.
          <ShareRow key={`${fromYear}-${toYear}-${row.name.en}`} row={row} axis={axis} />
        ))}

        <p className="note share-change__note">
          Showing the 12 largest moves. The other {hiddenCount} administrations each moved by{' '}
          {formatNumber(largestHiddenChange, 1)} points or less.
        </p>
      </div>
    </section>
  );
}

function Axis({ step, stepCount }) {
  return (
    <div className="share-axis">
      <span className="share-axis__spacer" />
      <div className="share-axis__steps">
        {Array.from({ length: stepCount + 1 }, (_, index) => (
          <span key={index} style={{ left: `${(index / stepCount) * 100}%` }}>
            {`${index * step}%`}
          </span>
        ))}
      </div>
      <span className="share-axis__unit">points</span>
    </div>
  );
}
