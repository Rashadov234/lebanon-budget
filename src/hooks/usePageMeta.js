import { useEffect } from 'react';
import site from '../data/site.json' with { type: 'json' };
import { fillSiteText } from '../lib/templateValues.js';

/**
 * Sets the tab title and the description for a page from site.json → pages,
 * and starts the page at the top. index.html already carries the home page's
 * values, for link previews that don't run JavaScript.
 *
 * @param pageKey a key of site.json → pages, such as "everyLine"
 */
export function usePageMeta(pageKey) {
  useEffect(() => {
    const { title, description } = site.pages[pageKey];
    document.title = fillSiteText(title);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', fillSiteText(description));
    window.scrollTo(0, 0);
  }, [pageKey]);
}
