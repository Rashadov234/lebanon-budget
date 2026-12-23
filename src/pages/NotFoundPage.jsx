import { Link } from 'react-router';
import SectionIntro from '../components/SectionIntro.jsx';
import SubPage from './SubPage.jsx';

export default function NotFoundPage() {
  return (
    <SubPage pageKey="notFound">
      <section>
        <SectionIntro title="This page does not exist">
          The address may be mistyped, or the page has moved. <Link to="/">Go to the overview</Link>.
        </SectionIntro>
      </section>
    </SubPage>
  );
}
