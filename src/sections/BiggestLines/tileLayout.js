/**
 * Tile sizes on the six-column grid (see BiggestLines.css).
 *
 *   tiles 1-2    large    3 columns x 2 rows
 *   tiles 3-5    medium   2 columns x 2 rows
 *   tiles 6-15   small    2 columns x 1 row
 *   remainder    fills the last row
 *
 * An open tile takes a full row, so its neighbours adjust to leave no gaps.
 */
const LARGE_TILES = 2;
const MEDIUM_TILES = 3;

const isLarge = (index) => index >= 0 && index < LARGE_TILES;
const isMedium = (index) => index >= LARGE_TILES && index < LARGE_TILES + MEDIUM_TILES;

/** @param openIndex position of the open tile, or -1 if none is open */
export function getTileSize(index, openIndex) {
  if (index === openIndex) return 'open';
  if (isLarge(index)) return isLarge(openIndex) ? 'large-full-row' : 'large';
  if (isMedium(index)) return 'medium';
  return 'small';
}

/** Size of the last tile, "All the other lines together". */
export function getRemainderSize(openIndex) {
  if (openIndex === -1 || isLarge(openIndex)) return 'remainder';
  return isMedium(openIndex) ? 'remainder-narrow' : 'remainder-full-row';
}
