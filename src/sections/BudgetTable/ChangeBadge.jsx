import { formatNumber } from '../../lib/format.js';

export default function ChangeBadge({ percent }) {
  const direction = percent > 0 ? 'up' : percent < 0 ? 'down' : 'same';
  const arrow = { up: '▲', down: '▼', same: '' }[direction];

  return (
    <span className={`change-badge change-badge--${direction}`} dir="ltr">
      {`${arrow}${formatNumber(Math.abs(percent))}%`}
    </span>
  );
}
