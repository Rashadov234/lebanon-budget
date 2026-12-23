import { useMemo, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import site from '../../data/site.json' with { type: 'json' };
import YearPicker from '../../components/YearPicker.jsx';
import { budgetLines, getLineName, getLinePath, toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, USD, YEARS } from '../../lib/constants.js';
import { formatCountWord, formatMoney, formatNumber, formatShare } from '../../lib/format.js';
import '../../components/controls.css';
import './BiggestLines.css';

const LINE_COUNT = site.biggestLines.count;

function getBiggestLines(yearIndex) {
  return [...budgetLines]
    .sort((a, b) => b.amounts[yearIndex] - a.amounts[yearIndex])
    .slice(0, LINE_COUNT);
}

const countFundedLines = (yearIndex) =>
  budgetLines.filter((line) => line.amounts[yearIndex] > 0).length;

export default function BiggestLines() {
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);

  const biggestLines = useMemo(() => getBiggestLines(yearIndex), [yearIndex]);

  const yearTotal = yearTotals[yearIndex];
  const listedTotal = biggestLines.reduce((sum, line) => sum + line.amounts[yearIndex], 0);
  const largestAmount = biggestLines[0].amounts[yearIndex];

  const formatAmount = (amount) =>
    formatMoney(toCurrency(amount, yearIndex, currency), currency);

  return (
    <section id="lines">
      <SectionIntro title="Which single lines are the biggest?">
        The {formatCountWord(LINE_COUNT)} largest lines take {formatShare(listedTotal / yearTotal)} of the{' '}
        {YEARS[yearIndex]} budget.
      </SectionIntro>

      <div className="controls">
        <YearPicker value={yearIndex} onChange={setYearIndex} />
        <CurrencySwitch value={currency} onChange={setCurrency} />
      </div>

      <div className="lines-table-wrap">
        <table className="lines-table">
          <thead>
            <tr>
              <th className="lines-table__rank">#</th>
              <th>Line</th>
              <th className="lines-table__bar-cell">Size</th>
              <th className="lines-table__num">Amount</th>
              <th className="lines-table__num">Share</th>
            </tr>
          </thead>

          <tbody>
            {biggestLines.map((line, index) => {
              const amount = line.amounts[yearIndex];
              const name = getLineName(line);
              return (
                <tr key={line.id}>
                  <td className="lines-table__rank">{index + 1}</td>
                  <td>
                    <div className="lines-table__name" title={name.ar}>
                      {name.en}
                    </div>
                    <div className="lines-table__path">{getLinePath(line).join(' › ')}</div>
                  </td>
                  <td className="lines-table__bar-cell">
                    <div className="lines-table__track">
                      <div
                        className="lines-table__bar"
                        style={{ width: `${(amount / largestAmount) * 100}%` }}
                      />
                    </div>
                  </td>
                  <td className="lines-table__num lines-table__amount">{formatAmount(amount)}</td>
                  <td className="lines-table__num">{formatShare(amount / yearTotal)}</td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr>
              <td className="lines-table__rank" />
              <td colSpan={2}>
                <div className="lines-table__name">All the other lines together</div>
                <div className="lines-table__path">
                  {formatNumber(countFundedLines(yearIndex) - LINE_COUNT)} lines with money in{' '}
                  {YEARS[yearIndex]}
                </div>
              </td>
              <td className="lines-table__num lines-table__amount">
                {formatAmount(yearTotal - listedTotal)}
              </td>
              <td className="lines-table__num">{formatShare((yearTotal - listedTotal) / yearTotal)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
