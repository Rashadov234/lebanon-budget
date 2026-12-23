import { useEffect, useRef } from 'react';
import { YEARS } from '../lib/constants.js';
import { useI18n } from './I18nProvider.jsx';
import './controls.css';

/**
 * A row of year buttons, oldest first in both languages. On small screens the
 * row scrolls sideways.
 */
export default function YearPicker({ value, onChange }) {
  const { t } = useI18n();
  const rowRef = useRef(null);

  // Keep the selected year in view.
  useEffect(() => {
    const row = rowRef.current;
    const selected = row.children[value];
    row.scrollLeft = selected.offsetLeft - row.offsetLeft - row.clientWidth / 2;
  }, [value]);

  return (
    <div className="year-picker ltr" role="group" aria-label={t('common.yearLabel')} ref={rowRef}>
      {YEARS.map((year, yearIndex) => (
        <button
          key={year}
          type="button"
          className={`pill ${yearIndex === value ? 'is-selected' : ''}`}
          aria-pressed={yearIndex === value}
          onClick={() => onChange(yearIndex)}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
