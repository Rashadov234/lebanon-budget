import { Navigate, Route, Routes, useLocation, useParams } from 'react-router';
import { I18nProvider } from './components/I18nProvider.jsx';
import site from './data/site.json' with { type: 'json' };
import { DEFAULT_LANGUAGE, isLanguage } from './lib/i18n.js';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SubPage from './pages/SubPage.jsx';
import BalanceScale from './sections/BalanceScale/BalanceScale.jsx';
import BiggestLines from './sections/BiggestLines/BiggestLines.jsx';
import ShareChange from './sections/ShareChange/ShareChange.jsx';

/** The section each sub page shows, by its key in site.json → pages. */
const SUB_PAGES = {
  shareChange: ShareChange,
  biggestLines: BiggestLines,
  whatItBuys: BalanceScale,
};

/**
 * Every address starts with its language: /en/... or /ar/... An address
 * without one, such as / or an old /share-change/, moves to the English page.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/:lang/*" element={<LanguagePages />} />
      <Route path="*" element={<AddDefaultLanguage />} />
    </Routes>
  );
}

function AddDefaultLanguage() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`/${DEFAULT_LANGUAGE}${pathname}${search}${hash}`} replace />;
}

/** The pages in one language. Paths come from site.json → pages. */
function LanguagePages() {
  const { lang } = useParams();
  if (!isLanguage(lang)) return <AddDefaultLanguage />;

  return (
    <I18nProvider lang={lang}>
      <Routes>
        <Route index element={<HomePage />} />
        {Object.entries(SUB_PAGES).map(([pageKey, Section]) => (
          <Route
            key={pageKey}
            path={site.pages[pageKey].path}
            element={
              <SubPage pageKey={pageKey}>
                <Section />
              </SubPage>
            }
          />
        ))}
        {/* The budget tree had its own page here; it now sits on the landing page. */}
        <Route path="every-line" element={<Navigate to={`/${lang}/`} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </I18nProvider>
  );
}
