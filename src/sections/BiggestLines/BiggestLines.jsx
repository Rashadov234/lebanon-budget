import { useMemo, useRef, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import YearPicker from '../../components/YearPicker.jsx';
import { useSlideAnimation } from '../../hooks/useSlideAnimation.js';
import { budgetLines, toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, USD, YEARS } from '../../lib/constants.js';
import { formatMoney, formatNumber, formatShare } from '../../lib/format.js';
import LineTile from './LineTile.jsx';
import { getRemainderSize, getTileSize } from './tileLayout.js';
import '../../components/controls.css';
import './BiggestLines.css';

const TILE_COUNT = 15;

function getBiggestLines(yearIndex) {
  return [...budgetLines]
    .sort((a, b) => b.amounts[yearIndex] - a.amounts[yearIndex])
    .slice(0, TILE_COUNT);
}

const countFundedLines = (yearIndex) =>
  budgetLines.filter((line) => line.amounts[yearIndex] > 0).length;

export default function BiggestLines() {
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);
  const [openLineId, setOpenLineId] = useState(null);

  const mosaicRef = useRef(null);
  const rememberPositions = useSlideAnimation(mosaicRef);

  const biggestLines = useMemo(() => getBiggestLines(yearIndex), [yearIndex]);
  const openIndex = biggestLines.findIndex((line) => line.id === openLineId);

  const yearTotal = yearTotals[yearIndex];
  const tilesTotal = biggestLines.reduce((sum, line) => sum + line.amounts[yearIndex], 0);
  const largestAmount = biggestLines[0].amounts[yearIndex];

  const formatAmount = (amount) =>
    formatMoney(toCurrency(amount, yearIndex, currency), currency);

  function changeYear(nextYearIndex) {
    rememberPositions();
    setYearIndex(nextYearIndex);
  }

  function toggleLine(lineId) {
    rememberPositions();
    setOpenLineId(lineId === openLineId ? null : lineId);
  }

  return (
    <section id="lines">
      <SectionIntro title="Which single lines are the biggest?">
        The fifteen largest lines take {formatShare(tilesTotal / yearTotal)} of the{' '}
        {YEARS[yearIndex]} budget. Click a tile to see what it belongs to.
      </SectionIntro>

      <div className="controls">
        <YearPicker value={yearIndex} onChange={changeYear} />
        <CurrencySwitch value={currency} onChange={setCurrency} />
      </div>

      <div className="mosaic" ref={mosaicRef}>
        {biggestLines.map((line, index) => (
          <LineTile
            key={line.id}
            line={line}
            size={getTileSize(index, openIndex)}
            isOpen={index === openIndex}
            fillPercent={(line.amounts[yearIndex] / largestAmount) * 100}
            amount={formatAmount(line.amounts[yearIndex])}
            shareText={`${formatShare(line.amounts[yearIndex] / yearTotal)} of the ${YEARS[yearIndex]} budget`}
            onToggle={() => toggleLine(line.id)}
          />
        ))}

        <div className={`tile tile--${getRemainderSize(openIndex)}`} data-slide-id="remainder">
          <h3 className="tile__title">All the other lines together</h3>
          <div className="tile__subtitle">
            {formatNumber(countFundedLines(yearIndex) - TILE_COUNT)} lines with money in{' '}
            {YEARS[yearIndex]}
          </div>
          <span className="tile__amount">{formatAmount(yearTotal - tilesTotal)}</span>
        </div>
      </div>
    </section>
  );
}
