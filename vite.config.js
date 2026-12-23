import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createI18n, DEFAULT_LANGUAGE } from './src/lib/i18n.js';
import { getTemplateValues } from './src/lib/templateValues.js';

/**
 * index.html is the only HTML file: React Router shows every page, in every
 * language, inside it. Its title and description are the default language's
 * home page, from src/data/i18n/, so that link previews that don't run
 * JavaScript still get them. On other pages, usePageMeta replaces them.
 */
const { t, f } = createI18n(DEFAULT_LANGUAGE);
const values = getTemplateValues(f);

const HTML_VALUES = {
  LANG: DEFAULT_LANGUAGE,
  PAGE_TITLE: t('pages.home.title', values),
  PAGE_DESCRIPTION: t('pages.home.description', values),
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
