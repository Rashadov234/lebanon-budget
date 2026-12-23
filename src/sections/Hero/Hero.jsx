import { Link } from 'react-router';
import { useI18n } from '../../components/I18nProvider.jsx';
import TopStrip from '../../components/TopStrip.jsx';
import site from '../../data/site.json' with { type: 'json' };
import './Hero.css';

export default function Hero() {
  const { t, path, values } = useI18n();

  return (
    <>
      <TopStrip />

      <header className="hero">
        <div className="container hero__content">
          <div>
            <h1 className="hero__title">{t('hero.title')}</h1>
          </div>

          <nav className="hero__shortcuts">
            {site.shortcuts.map(({ page, color }) => (
              <Link
                key={page}
                className="shortcut"
                to={path(site.pages[page].path)}
                style={{ '--shortcut-color': color }}
              >
                <span className="shortcut__title">{t(`hero.cards.${page}.title`)}</span>
                <span className="shortcut__text">{t(`hero.cards.${page}.text`, values)}</span>
                <span className="shortcut__action">{t('hero.openPage')}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
