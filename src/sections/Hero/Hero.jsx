import TopStrip from '../../components/TopStrip.jsx';
import './Hero.css';

const SHORTCUTS = [
  {
    href: '#shift',
    title: 'Whose share grew?',
    text: 'Compare any two years, administration by administration',
    action: 'Compare',
    color: '#0c9fc1',
  },
  {
    href: '#what',
    title: 'What does it buy?',
    text: 'Weigh wages, debt, benefits and roads',
    action: 'Weigh',
    color: '#c25b5b',
  },
  {
    href: '/biggest-lines/',
    title: 'Which lines are the biggest?',
    text: 'The fifteen largest lines, ranked, for any year',
    action: 'Rank',
    color: '#e0a43a',
  },
  {
    href: '#find',
    title: 'Every line, every year',
    text: 'The full table: 4,291 lines across eight budgets',
    action: 'Browse',
    color: '#9a89cf',
  },
];

export default function Hero() {
  return (
    <>
      <TopStrip />

      <header className="hero">
        <div className="container hero__content">
          <div>
            <h1 className="hero__title">Where Lebanon’s public money goes, 2017–2026</h1>
            <p className="hero__text">
              Four questions about the state budget, each with its own chart, and the full table to
              check them against.
            </p>
          </div>

          <nav className="hero__shortcuts">
            {SHORTCUTS.map(({ href, title, text, action, color }) => (
              <a key={href} className="shortcut" href={href} style={{ '--shortcut-color': color }}>
                <span className="shortcut__title">{title}</span>
                <span className="shortcut__text">{text}</span>
                <span className="shortcut__action">{action}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
