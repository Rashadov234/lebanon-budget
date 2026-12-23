import { Link } from 'react-router';
import { SOURCE, YEAR_RANGE } from '../lib/constants.js';
import './TopStrip.css';

/** Thin navy bar at the top of every page. */
export default function TopStrip() {
  return (
    <div className="top-strip">
      <div className="container top-strip__content">
        <Link to="/">Lebanon's state budget, {YEAR_RANGE}</Link>
        <a href={SOURCE.url}>Data: {SOURCE.name}</a>
      </div>
    </div>
  );
}
