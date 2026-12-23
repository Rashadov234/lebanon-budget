import { SOURCE_URL } from '../lib/constants.js';
import './TopStrip.css';

/** Thin navy bar at the top of every page. */
export default function TopStrip() {
  return (
    <div className="top-strip">
      <div className="container top-strip__content">
        <a href="/">Lebanon's state budget, 2017–2026</a>
        <a href={SOURCE_URL}>Data: Gherbal Initiative</a>
      </div>
    </div>
  );
}
