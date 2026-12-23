import Hero from './sections/Hero/Hero.jsx';
import BudgetSize from './sections/BudgetSize/BudgetSize.jsx';
import ShareChange from './sections/ShareChange/ShareChange.jsx';
import BalanceScale from './sections/BalanceScale/BalanceScale.jsx';
import BiggestLinesLink from './sections/BiggestLines/BiggestLinesLink.jsx';
import BudgetTable from './sections/BudgetTable/BudgetTable.jsx';
import Footer from './sections/Footer/Footer.jsx';

/** Each section keeps its own state, so changing one chart never affects another. */
export default function App() {
  return (
    <>
      <Hero />
      <main className="container">
        <BudgetSize />
        <ShareChange />
        <BalanceScale />
        <BiggestLinesLink />
        <BudgetTable />
      </main>
      <Footer />
    </>
  );
}
