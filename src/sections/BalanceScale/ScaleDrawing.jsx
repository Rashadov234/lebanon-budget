import { useRef } from 'react';
import { useI18n } from '../../components/I18nProvider.jsx';
import CoinPile from './CoinPile.jsx';
import { useBalanceMotion } from './useBalanceMotion.js';

const MAX_TILT = 17; // degrees

/** Negative tilts to the left, positive to the right. */
function getTilt(leftShare, rightShare) {
  if (leftShare === rightShare) return 0;
  if (leftShare === 0) return MAX_TILT;
  if (rightShare === 0) return -MAX_TILT;
  // tanh keeps the beam within MAX_TILT however large the difference is.
  return -MAX_TILT * Math.tanh(1.1 * Math.log(leftShare / rightShare));
}

/** `leftAmount` and `rightAmount` are ready-formatted text, such as "$1.24B". */
export default function ScaleDrawing({ leftShare, rightShare, leftAmount, rightAmount, coinsKey }) {
  const { t } = useI18n();
  const beamRef = useRef(null);
  const leftPanRef = useRef(null);
  const rightPanRef = useRef(null);

  useBalanceMotion(getTilt(leftShare, rightShare), { beamRef, leftPanRef, rightPanRef });

  return (
    <svg className="scale-drawing" viewBox="0 -22 900 422" role="img" aria-label={t('balance.scaleLabel')}>
      {/* Shadow, post and foot */}
      <ellipse cx="450" cy="386" rx="120" ry="8" fill="#e8f4f8" />
      <path d="M442 78 L458 78 L466 372 L434 372Z" fill="#1e3a5f" />
      <rect x="370" y="368" width="160" height="14" rx="7" fill="#1e3a5f" />

      <g ref={beamRef} fill="#1e3a5f">
        <rect x="170" y="66" width="560" height="9" rx="4.5" />
        <circle cx="170" cy="70" r="7" />
        <circle cx="730" cy="70" r="7" />
      </g>
      <circle cx="450" cy="70" r="15" fill="#0c9fc1" stroke="#fff" strokeWidth="4" />

      <Pan
        ref={leftPanRef}
        share={leftShare}
        amount={leftAmount}
        coinsKey={coinsKey}
        panColor="#0a7f9c"
        coinColor="#0c9fc1"
      />
      <Pan
        ref={rightPanRef}
        share={rightShare}
        amount={rightAmount}
        coinsKey={coinsKey}
        panColor="#c25b5b"
        coinColor="#df8080"
      />
    </svg>
  );
}

/** Drawn around its hanging point (0, 0). useBalanceMotion moves it into place. */
function Pan({ ref, share, amount, coinsKey, panColor, coinColor }) {
  const { f } = useI18n();
  // One coin per 1% of the budget, and at least one if there is any money.
  const coinCount = share > 0 ? Math.max(1, Math.round(share * 100)) : 0;

  return (
    <g ref={ref}>
      <path d="M0 0L-112 190M0 0L112 190" stroke="#94a3b8" strokeWidth="2" fill="none" />
      <CoinPile key={coinsKey} count={coinCount} color={coinColor} />
      <path d="M-124 190H124C112 222 60 232 0 232S-112 222-124 190Z" fill={panColor} />
      <text
        y="218"
        textAnchor="middle"
        fontFamily="Cairo, sans-serif"
        fontWeight="800"
        fontSize="22"
        fill="#fff"
      >
        {amount} · {f.share(share)}
      </text>
    </g>
  );
}
