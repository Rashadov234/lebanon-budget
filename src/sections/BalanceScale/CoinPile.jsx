import { useState } from 'react';

const PAN_TOP = 189;
const MAX_COIN_SIZE = 22;
const MAX_PILE_WIDTH = 170;

/** One decimal is precise enough for the drawing. */
const round = (value) => Number(value.toFixed(1));

/** Stacks coins in a triangle: a full bottom row, then one coin fewer per row. */
function stackCoins(count) {
  const bottomRowLength = Math.ceil((Math.sqrt(8 * count + 1) - 1) / 2);
  const size = Math.min(MAX_COIN_SIZE, MAX_PILE_WIDTH / Math.max(bottomRowLength, 1));
  const coins = [];

  for (let row = 0; coins.length < count; row += 1) {
    const rowLength = bottomRowLength - row;
    for (let column = 0; column < rowLength && coins.length < count; column += 1) {
      coins.push({
        x: round((column - (rowLength - 1) / 2) * size),
        y: round(PAN_TOP - size * 0.47 - row * size * 0.86),
        radius: round(size * 0.46),
        ringRadius: round(size * 0.3),
        // Lower rows land first, with a little randomness so they don't fall in step.
        delay: Math.floor(row * 50 + Math.random() * 140),
      });
    }
  }
  return coins;
}

export default function CoinPile({ count, color }) {
  // Kept in state so the random delays stay the same until the pile is replaced.
  const [coins] = useState(() => stackCoins(count));

  return coins.map(({ x, y, radius, ringRadius, delay }, index) => (
    <g key={index} className="coin" style={{ animationDelay: `${delay}ms` }}>
      <circle cx={x} cy={y} r={radius} fill={color} />
      <circle cx={x} cy={y} r={ringRadius} fill="none" stroke="#fff" strokeOpacity="0.6" />
    </g>
  ));
}
