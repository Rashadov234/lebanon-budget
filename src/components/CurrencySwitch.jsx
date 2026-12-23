import { CURRENCIES } from '../lib/constants.js';
import './controls.css';

export default function CurrencySwitch({ value, onChange }) {
  return (
    <div className="currency-switch" role="group" aria-label="Currency">
      {CURRENCIES.map((currency) => (
        <button
          key={currency}
          type="button"
          className={currency === value ? 'is-selected' : ''}
          aria-pressed={currency === value}
          onClick={() => onChange(currency)}
        >
          {currency}
        </button>
      ))}
    </div>
  );
}
