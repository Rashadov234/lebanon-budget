import TopStrip from '../components/TopStrip.jsx';
import BiggestLines from '../sections/BiggestLines/BiggestLines.jsx';
import Footer from '../sections/Footer/Footer.jsx';
import './pages.css';

/** The sub page at /biggest-lines/: the table of the largest lines on its own. */
export default function BiggestLinesPage() {
  return (
    <>
      <TopStrip />
      <main className="container">
        <a className="back-link" href="/">
          ← Back to all charts
        </a>
        <BiggestLines />
      </main>
      <Footer />
    </>
  );
}
