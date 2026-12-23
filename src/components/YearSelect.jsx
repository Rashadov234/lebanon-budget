import { YEARS } from '../lib/constants.js';

/** A drop-down of the budget years. Works with year indexes, like the rest of the app. */
export default function YearSelect({ id, value, onChange }) {
  return (
    <select id={id} value={value} onChange={(event) => onChange(Number(event.target.value))}>
      {YEARS.map((year, yearIndex) => (
        <option key={year} value={yearIndex}>
          {year}
        </option>
      ))}
    </select>
  );
}
