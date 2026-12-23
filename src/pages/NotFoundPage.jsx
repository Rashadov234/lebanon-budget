import { Link } from 'react-router';
import { useI18n } from '../components/I18nProvider.jsx';
import SectionIntro from '../components/SectionIntro.jsx';
import SubPage from './SubPage.jsx';

export default function NotFoundPage() {
  const { t, path } = useI18n();

  return (
    <SubPage pageKey="notFound" crumbKey="notFound.title">
      <section>
        <SectionIntro title={t('notFound.title')}>
          {t('notFound.text')} <Link to={path('/')}>{t('notFound.link')}</Link>.
        </SectionIntro>
      </section>
    </SubPage>
  );
}
