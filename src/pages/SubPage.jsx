import { Link } from 'react-router';
import { useI18n } from '../components/I18nProvider.jsx';
import TopStrip from '../components/TopStrip.jsx';
import { usePageMeta } from '../hooks/usePageMeta.js';
import './pages.css';

/**
 * Layout of every sub page: top bar, a link back home and the page's content.
 *
 * @param pageKey the page's key in site.json → pages, for its title and description
 */
export default function SubPage({ pageKey, children }) {
  const { t, path } = useI18n();
  usePageMeta(pageKey);

  return (
    <>
      <TopStrip />
      <main className="container">
        <Link className="back-link" to={path('/')}>
          {t('common.backToOverview')}
        </Link>
        {children}
      </main>
    </>
  );
}
