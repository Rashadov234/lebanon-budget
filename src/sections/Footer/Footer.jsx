import { SOURCE_URL } from '../../lib/constants.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Source: <a href={SOURCE_URL}>Gherbal Initiative, The State Budget</a>, compiled from the
          budget laws in the Official Gazette. These are amounts voted in the budget laws, not money
          actually spent.
        </p>
        <p>
          Dollar values use the same official rates as Gherbal: LBP 1,500 for 2017–2020, 15,000 for
          2022 and 89,500 for 2024–2026. Lira values are not adjusted for inflation. The dataset has
          no 2021 or 2023 budget. On the scale, anything under 1% of the budget is still shown as one
          coin. Nearly all of “Financial expenses” is interest on public debt.
        </p>
      </div>
    </footer>
  );
}
