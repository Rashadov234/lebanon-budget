import { CURRENCIES } from '../lib/constants.js';
import { useI18n } from './I18nProvider.jsx';
import './controls.css';

export default function CurrencySwitch({ value, onChange }) {
  const { t } = useI18n();

  return (
    <div className="currency-switch" role="group" aria-label={t('common.currencyLabel')}>
      {CURRENCIES.map((currency) => (
        <button
          key={currency}
          type="button"
          className={currency === value ? 'is-selected' : ''}
          aria-pressed={currency === value}
          onClick={() => onChange(currency)}
        >
          {t(`common.currencies.${currency}`)}
        </button>
      ))}
    </div>
  );
}
