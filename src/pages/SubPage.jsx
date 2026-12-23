import { Link } from 'react-router';
import TopStrip from '../components/TopStrip.jsx';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Footer from '../sections/Footer/Footer.jsx';
import './pages.css';

/**
 * Layout of every sub page: top bar, a link back home, the page's content and the footer.
 *
 * @param pageKey the page's key in site.json → pages, for its title and description
 */
export default function SubPage({ pageKey, children }) {
  usePageMeta(pageKey);

  return (
    <>
      <TopStrip />
      <main className="container">
        <Link className="back-link" to="/">
          ← Back to the overview
        </Link>
        {children}
      </main>
      <Footer />
    </>
  );
}
