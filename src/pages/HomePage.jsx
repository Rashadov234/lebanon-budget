import { usePageMeta } from '../hooks/usePageMeta.js';
import BudgetSize from '../sections/BudgetSize/BudgetSize.jsx';
import BudgetTable from '../sections/BudgetTable/BudgetTable.jsx';
import Hero from '../sections/Hero/Hero.jsx';

/** The main page. Each section keeps its own state, so changing one chart never affects another. */
export default function HomePage() {
  usePageMeta('home');

  return (
    <>
      <Hero />
      <main className="container">
        <BudgetSize />
        <BudgetTable />
      </main>
    </>
  );
}
