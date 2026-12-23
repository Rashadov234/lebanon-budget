import { useMemo, useState } from 'react';
import CurrencySwitch from '../../components/CurrencySwitch.jsx';
import { useI18n } from '../../components/I18nProvider.jsx';
import SectionIntro from '../../components/SectionIntro.jsx';
import site from '../../data/site.json' with { type: 'json' };
import YearPicker from '../../components/YearPicker.jsx';
import { budgetLines, getLineName, getLinePath, toCurrency, yearTotals } from '../../lib/budget.js';
import { LATEST_YEAR_INDEX, USD, YEARS } from '../../lib/constants.js';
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
  const { t, f, lang, name: pickName, otherName } = useI18n();
  const [yearIndex, setYearIndex] = useState(LATEST_YEAR_INDEX);
  const [currency, setCurrency] = useState(USD);

  const biggestLines = useMemo(() => getBiggestLines(yearIndex), [yearIndex]);

  const yearTotal = yearTotals[yearIndex];
  const listedTotal = biggestLines.reduce((sum, line) => sum + line.amounts[yearIndex], 0);
  const largestAmount = biggestLines[0].amounts[yearIndex];

  const formatAmount = (amount) => f.money(toCurrency(amount, yearIndex, currency), currency);

  return (
    <section id="lines">
      <SectionIntro title={t('biggestLines.title')}>
        {t('biggestLines.intro', {
          count: f.countWord(LINE_COUNT),
          share: f.share(listedTotal / yearTotal),
          year: YEARS[yearIndex],
        })}
      </SectionIntro>

      <div className="controls">
        <YearPicker value={yearIndex} onChange={setYearIndex} />
        <CurrencySwitch value={currency} onChange={setCurrency} />
      </div>

      <div className="lines-table-wrap">
        <table className="lines-table">
          <thead>
            <tr>
              <th className="lines-table__rank">{t('biggestLines.rank')}</th>
              <th>{t('biggestLines.line')}</th>
              <th className="lines-table__bar-cell">{t('biggestLines.size')}</th>
              <th className="lines-table__num">{t('biggestLines.amount')}</th>
              <th className="lines-table__num">{t('biggestLines.share')}</th>
            </tr>
          </thead>

          <tbody>
            {biggestLines.map((line, index) => {
              const amount = line.amounts[yearIndex];
              const name = getLineName(line);
              return (
                <tr key={line.id}>
                  <td className="lines-table__rank">{index + 1}</td>
                  <td className="lines-table__line">
                    <div className="lines-table__name" title={otherName(name)}>
                      {pickName(name)}
                    </div>
                    <div className="lines-table__path">
                      {getLinePath(line, lang).join(` ${t('common.crumbSeparator')} `)}
                    </div>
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
                  <td className="lines-table__num lines-table__share">{f.share(amount / yearTotal)}</td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr>
              <td className="lines-table__rank" />
              <td className="lines-table__line" colSpan={2}>
                <div className="lines-table__name">{t('biggestLines.others')}</div>
                <div className="lines-table__path">
                  {t('biggestLines.othersCount', {
                    count: f.number(countFundedLines(yearIndex) - LINE_COUNT),
                    year: YEARS[yearIndex],
                  })}
                </div>
              </td>
              <td className="lines-table__num lines-table__amount">
                {formatAmount(yearTotal - listedTotal)}
              </td>
              <td className="lines-table__num lines-table__share">
                {f.share((yearTotal - listedTotal) / yearTotal)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
