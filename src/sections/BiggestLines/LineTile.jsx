import { getLineName, getLinePath } from '../../lib/budget.js';

/** One budget line. The teal fill rises with its size next to the largest line. */
export default function LineTile({
  line,
  size,
  isOpen,
  fillPercent,
  amount,
  shareText,
  onToggle,
}) {
  const name = getLineName(line);
  const administration = line.levels[0];

  // The whole tile is clickable. The inner buttons make it work from the
  // keyboard too: their clicks bubble up to the tile.
  return (
    <div className={`tile tile--${size}`} data-slide-id={line.id} onClick={onToggle}>
      {!isOpen && <div className="tile__fill" style={{ height: `${fillPercent}%` }} />}

      <h3 className="tile__title">{isOpen ? name.en : <button type="button">{name.en}</button>}</h3>

      {isOpen ? (
        <>
          <button type="button" className="tile__close" aria-label="Close">
            ✕
          </button>
          <div className="tile__details">
            <div className="arabic tile__arabic">{name.ar}</div>
            <div className="tile__big-amount">{amount}</div>
            <p className="note">
              {shareText}
              <br />
              {getLinePath(line).join(' › ')}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="tile__subtitle">{administration.en}</div>
          <span className="tile__amount">{amount}</span>
        </>
      )}
    </div>
  );
}
