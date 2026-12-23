import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import site from './src/data/site.json' with { type: 'json' };
import { fillSiteText } from './src/lib/templateValues.js';

/**
 * index.html is the only HTML file: React Router shows every page inside it.
 * Its title and description are the home page's, from site.json, so that link
 * previews that don't run JavaScript still get them. On other pages,
 * usePageMeta replaces them in the browser.
 */
const HTML_VALUES = {
  PAGE_TITLE: fillSiteText(site.pages.home.title),
  PAGE_DESCRIPTION: fillSiteText(site.pages.home.description),
};

const fillHtmlValues = {
  name: 'fill-html-values',
  transformIndexHtml: (html) =>
    html.replace(/%(\w+)%/g, (match, key) => (key in HTML_VALUES ? HTML_VALUES[key] : match)),
};

export default defineConfig({
  plugins: [react(), fillHtmlValues],
  build: {
    // The budget data (about 400 kB) is bundled with the app on purpose, so
    // the page needs no server. This raises Vite's size warning to match.
    chunkSizeWarningLimit: 800,
  },
});
