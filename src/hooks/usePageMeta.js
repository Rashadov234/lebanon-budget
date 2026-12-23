import { useEffect } from 'react';
import { useI18n } from '../components/I18nProvider.jsx';

/**
 * Sets the tab title and the description for a page, in the page's language,
 * and starts the page at the top. index.html already carries the English home
 * page's values, for link previews that don't run JavaScript.
 *
 * @param pageKey a key of "pages" in src/data/i18n/*.json, such as "whatItBuys"
 */
export function usePageMeta(pageKey) {
  const { t, values } = useI18n();

  useEffect(() => {
    document.title = t(`pages.${pageKey}.title`, values);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t(`pages.${pageKey}.description`, values));
    window.scrollTo(0, 0);
  }, [pageKey, t, values]);
}
