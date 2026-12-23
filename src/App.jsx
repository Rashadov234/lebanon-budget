import { Route, Routes } from 'react-router';
import site from './data/site.json' with { type: 'json' };
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SubPage from './pages/SubPage.jsx';
import BiggestLines from './sections/BiggestLines/BiggestLines.jsx';
import BudgetTable from './sections/BudgetTable/BudgetTable.jsx';
import ShareChange from './sections/ShareChange/ShareChange.jsx';

/** The section each sub page shows, by its key in site.json → pages. */
const SUB_PAGES = {
  shareChange: ShareChange,
  biggestLines: BiggestLines,
  everyLine: BudgetTable,
};

/** Every page of the site. Paths, titles and descriptions come from site.json → pages. */
export default function App() {
  return (
    <Routes>
      <Route path={site.pages.home.path} element={<HomePage />} />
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
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
