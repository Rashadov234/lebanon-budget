import { useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../../components/I18nProvider.jsx';
import { formatNumber } from '../../lib/format.js';

function formatChange(change) {
  const sign = change > 0 ? '+' : change < 0 ? '−' : '';
  return `${sign}${formatNumber(Math.abs(change), 1)}`;
}

/** Decides where the "10.0% → 18.5%" label fits without covering the line. */
function placeLabel({ from, to, change }, axisMax) {
  const startsFarRight = change < 0 && from / axisMax > 0.7;
  const endsFarRight = to / axisMax > 0.8;

  return {
    position: change < 0 && !startsFarRight ? from : to,
    isOnLeft: startsFarRight || endsFarRight,
  };
}

/** One administration: a hollow dot at the old share and a solid dot that travels to the new one. */
export default function ShareRow({ row, axis }) {
  const { name, from, to, change } = row;
  const i18n = useI18n();
  const trackRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  // First draw the dot at its old share, then move it. Reading the layout in
  // between makes the browser register the start, so the CSS transition runs.
  useLayoutEffect(() => {
    trackRef.current.getBoundingClientRect();
    setHasStarted(true);
  }, []);

  const toPercent = (share) => `${(share / axis.max) * 100}%`;
  const current = hasStarted ? to : from;
  const label = placeLabel(row, axis.max);

  return (
    <div className={`share-row ${change >= 0 ? 'share-row--gain' : 'share-row--loss'}`}>
      <div>
        <span className="share-row__name">{i18n.name(name)}</span>
        <span className="other-language" lang={i18n.otherLang} dir="auto">
          {i18n.otherName(name)}
        </span>
      </div>

      <div className="share-track ltr" style={{ '--steps': axis.stepCount }} ref={trackRef}>
        <span
          className="share-track__line"
          style={{
            left: toPercent(Math.min(from, current)),
            width: toPercent(Math.abs(current - from)),
          }}
        />
        <span className="share-track__start" style={{ left: toPercent(from) }} />
        <span className="share-track__end" style={{ left: toPercent(current) }} />
        <span
          className={`share-track__label ${label.isOnLeft ? 'is-on-left' : ''}`}
          style={{ left: toPercent(hasStarted ? label.position : from) }}
        >
          {`${formatNumber(from, 1)}% → ${formatNumber(to, 1)}%`}
        </span>
      </div>

      <span className="share-row__change">
        <bdi dir="ltr">{formatChange(change)}</bdi>
      </span>
    </div>
  );
}
