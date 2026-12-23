import { useEffect, useRef } from 'react';
import { YEARS } from '../lib/constants.js';
import './controls.css';

/** A row of year buttons. On small screens the row scrolls sideways. */
export default function YearPicker({ value, onChange }) {
  const rowRef = useRef(null);

  // Keep the selected year in view.
  useEffect(() => {
    const row = rowRef.current;
    const selected = row.children[value];
    row.scrollLeft = selected.offsetLeft - row.offsetLeft - row.clientWidth / 2;
  }, [value]);

  return (
    <div className="year-picker" role="group" aria-label="Year" ref={rowRef}>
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
