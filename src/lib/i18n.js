/**
 * The site's languages. Each one has a file in src/data/i18n/ with all its
 * text; site.json lists them, with their direction (ltr or rtl).
 */
import ar from '../data/i18n/ar.json' with { type: 'json' };
import en from '../data/i18n/en.json' with { type: 'json' };
import site from '../data/site.json' with { type: 'json' };
import { createFormat, fillTemplate, formatNumber } from './format.js';

const DICTIONARIES = { en, ar };

export const LANGUAGES = site.languages;
export const DEFAULT_LANGUAGE = site.defaultLanguage;

export const isLanguage = (code) => LANGUAGES.some((language) => language.code === code);
export const getLanguage = (code) => LANGUAGES.find((language) => language.code === code);

/** Reads "a.b.c" from a dictionary. */
const lookUp = (dictionary, key) =>
  key.split('.').reduce((entry, part) => entry?.[part], dictionary);

/**
 * Returns t(key, values) for one language. Values fill the {placeholders}.
 * An entry with plural forms ({ one, other }, plus zero, two, few and many in
 * Arabic) is picked by `values.count`, which is shown with thousands separators.
 * A key missing from a language falls back to English.
 */
export function createTranslator(code) {
  const dictionary = DICTIONARIES[code];
  const plurals = new Intl.PluralRules(code);

  function raw(key) {
    return lookUp(dictionary, key) ?? lookUp(DICTIONARIES[DEFAULT_LANGUAGE], key) ?? key;
  }

  function t(key, values = {}) {
    let entry = raw(key);
    if (typeof entry === 'object' && typeof values.count === 'number') {
      entry = entry[plurals.select(values.count)] ?? entry.other;
    }
    const shown = typeof values.count === 'number' ? { ...values, count: formatNumber(values.count) } : values;
    return fillTemplate(entry, shown);
  }

  return { t, raw };
}

/** Everything a page needs to show text in one language. */
export function createI18n(code) {
  const { t, raw } = createTranslator(code);
  return {
    lang: code,
    dir: getLanguage(code).dir,
    t,
    raw,
    f: createFormat(raw('format')),
    /** A budget name ({ en, ar }) in this language, or in English if it has none. */
    name: (names) => names?.[code] || names?.en || '',
    /** The same name in the other language, shown underneath in some places. */
    otherName: (names) => (code === 'ar' ? names?.en : names?.ar) || '',
    otherLang: code === 'ar' ? 'en' : 'ar',
    /** A page's address in this language: "/share-change/" -> "/ar/share-change/". */
    path: (pagePath) => `/${code}${pagePath}`,
  };
}
