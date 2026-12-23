import TopStrip from '../components/TopStrip.jsx';
import ShareChange from '../sections/ShareChange/ShareChange.jsx';
import Footer from '../sections/Footer/Footer.jsx';
import './pages.css';

/** The sub page at /share-change/: how each administration's share moved between two years. */
export default function ShareChangePage() {
  return (
    <>
      <TopStrip />
      <main className="container">
        <a className="back-link" href="/">
          ← Back to all charts
        </a>
        <ShareChange />
      </main>
      <Footer />
    </>
  );
}
