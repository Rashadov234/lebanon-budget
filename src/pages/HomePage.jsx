import { usePageMeta } from '../hooks/usePageMeta.js';
import BalanceScale from '../sections/BalanceScale/BalanceScale.jsx';
import BudgetSize from '../sections/BudgetSize/BudgetSize.jsx';
import Footer from '../sections/Footer/Footer.jsx';
import Hero from '../sections/Hero/Hero.jsx';

/** The main page. Each section keeps its own state, so changing one chart never affects another. */
export default function HomePage() {
  usePageMeta('home');

  return (
    <>
      <Hero />
      <main className="container">
        <BudgetSize />
        <BalanceScale />
      </main>
      <Footer />
    </>
  );
}
