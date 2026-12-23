import { Link, useLocation } from 'react-router';
import { getLanguage } from '../lib/i18n.js';
import { useI18n } from './I18nProvider.jsx';
import './TopStrip.css';

/** Navy bar at the top of every page, with the switch to the other language. */
export default function TopStrip() {
  const { t, lang, otherLang } = useI18n();
  const { pathname, search, hash } = useLocation();
  const other = getLanguage(otherLang);

  // Same page, other language: /en/what-it-buys/ <-> /ar/what-it-buys/
  const target = `/${otherLang}${pathname.slice(lang.length + 1)}${search}${hash}`;

  return (
    <div className="top-strip">
      <div className="container top-strip__content">
        <Link
          className="language-switch"
          to={target}
          lang={other.code}
          hrefLang={other.code}
          title={t('common.switchLanguage', { language: other.name })}
        >
          {other.name}
        </Link>
      </div>
    </div>
  );
}
