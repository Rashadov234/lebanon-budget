import { Link } from 'react-router';
import TopStrip from '../../components/TopStrip.jsx';
import site from '../../data/site.json' with { type: 'json' };
import { YEAR_RANGE } from '../../lib/constants.js';
import { fillSiteText } from '../../lib/templateValues.js';
import './Hero.css';

export default function Hero() {
  return (
    <>
      <TopStrip />

      <header className="hero">
        <div className="container hero__content">
          <div>
            <h1 className="hero__title">Where Lebanon’s public money goes, {YEAR_RANGE}</h1>
          </div>

          <nav className="hero__shortcuts">
            {site.shortcuts.map(({ href, title, text, color }) => (
              <Link key={href} className="shortcut" to={href} style={{ '--shortcut-color': color }}>
                <span className="shortcut__title">{title}</span>
                <span className="shortcut__text">{fillSiteText(text)}</span>
                <span className="shortcut__action">{site.shortcutAction}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
