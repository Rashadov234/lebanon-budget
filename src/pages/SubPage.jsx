import { Link } from 'react-router';
import { useI18n } from '../components/I18nProvider.jsx';
import TopStrip from '../components/TopStrip.jsx';
import { usePageMeta } from '../hooks/usePageMeta.js';
import './pages.css';

/**
 * Layout of every sub page: top bar, the breadcrumb bar (a back button, then
 * "site title › this page"), and the page's content.
 *
 * @param pageKey the page's key in site.json → pages, for its title and description
 * @param crumbKey the text key of this page's name in the breadcrumb
 */
export default function SubPage({ pageKey, crumbKey = `hero.cards.${pageKey}.title`, children }) {
  const { t, path } = useI18n();
  usePageMeta(pageKey);

  return (
    <>
      <TopStrip />
      <nav className="container crumbs" aria-label={t('common.breadcrumb')}>
        <Link className="crumbs-back" to={path('/')}>
          <span aria-hidden="true">{t('common.backArrow')}</span> {t('common.back')}
        </Link>
        <ol>
          <li>
            <Link to={path('/')}>{t('hero.title')}</Link>
          </li>
          <li aria-current="page">{t(crumbKey)}</li>
        </ol>
      </nav>
      <main className="container">{children}</main>
    </>
  );
}
