import SectionIntro from '../../components/SectionIntro.jsx';
import '../../pages/pages.css';

/** On the main page: a card that leads to the biggest-lines table on its own page. */
export default function BiggestLinesLink() {
  return (
    <section id="lines">
      <SectionIntro title="Which single lines are the biggest?">
        The fifteen largest lines in each year's budget, ranked, with what they belong to.
      </SectionIntro>

      <a className="page-link" href="/biggest-lines/">
        <span className="page-link__text">
          See the table of the biggest lines for any year, in dollars or lira.
        </span>
        <span className="page-link__action">Open the table →</span>
      </a>
    </section>
  );
}
