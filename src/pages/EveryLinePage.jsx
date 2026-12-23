import TopStrip from '../components/TopStrip.jsx';
import BudgetTable from '../sections/BudgetTable/BudgetTable.jsx';
import Footer from '../sections/Footer/Footer.jsx';
import './pages.css';

/** The sub page at /every-line/: the full budget table on its own. */
export default function EveryLinePage() {
  return (
    <>
      <TopStrip />
      <main className="container">
        <a className="back-link" href="/">
          ← Back to all charts
        </a>
        <BudgetTable />
      </main>
      <Footer />
    </>
  );
}
