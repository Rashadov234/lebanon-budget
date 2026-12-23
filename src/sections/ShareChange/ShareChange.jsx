import { useId, useMemo, useState } from 'react';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import YearSelect from '../../components/YearSelect.jsx';
import { FIRST_YEAR_INDEX, LATEST_YEAR_INDEX, YEARS } from '../../lib/constants.js';
import { formatNumber } from '../../lib/format.js';
import ShareRow from './ShareRow.jsx';
import { compareShares, VISIBLE_CHANGES } from './shareChanges.js';
import '../../components/controls.css';
import './ShareChange.css';

function describeChanges(changes, fromYear, toYear, { t, f, name }) {
  if (fromYear === toYear) return t('shareChange.sameYears');

  const winner = changes.at(0);
  const loser = changes.at(-1);
  return t('shareChange.finding', {
    from: YEARS[fromYear],
    to: YEARS[toYear],
    winner: name(winner.name),
    gain: f.number(winner.change, 1),
    loser: name(loser.name),
    loss: f.number(-loser.change, 1),
  });
}

export default function ShareChange() {
  const i18n = useI18n();
  const { t, f, name } = i18n;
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
      <SectionIntro title={t('shareChange.title')}>{t('shareChange.intro')}</SectionIntro>

      <div className="card share-change">
        <div className="controls">
          <div className="share-change__years">
            <label htmlFor={fromId}>{t('shareChange.from')}</label>
            <YearSelect id={fromId} value={fromYear} onChange={setFromYear} />
            <label htmlFor={toId}>{t('shareChange.to')}</label>
            <YearSelect id={toId} value={toYear} onChange={setToYear} />
          </div>
          <span className="note">{t('shareChange.unitNote')}</span>
        </div>

        <p className="finding" aria-live="polite">
          {describeChanges(visible, fromYear, toYear, i18n)}
        </p>

        <Axis {...axis} />
        {visible.map((row) => (
          // The years are part of the key so that every dot travels again when they change.
          <ShareRow key={`${fromYear}-${toYear}-${row.name.en}`} row={row} axis={axis} />
        ))}

        <p className="note share-change__note">
          {t('shareChange.hidden', {
            visible: VISIBLE_CHANGES,
            hidden: f.number(hiddenCount),
            max: f.number(largestHiddenChange, 1),
          })}
        </p>
      </div>
    </section>
  );
}

function Axis({ step, stepCount }) {
  const { t } = useI18n();
  return (
    <div className="share-axis">
      <span className="share-axis__spacer" />
      <div className="share-axis__steps ltr">
        {Array.from({ length: stepCount + 1 }, (_, index) => (
          <span key={index} style={{ left: `${(index / stepCount) * 100}%` }}>
            {`${index * step}%`}
          </span>
        ))}
      </div>
      <span className="share-axis__unit">{t('shareChange.axisUnit')}</span>
    </div>
  );
}
