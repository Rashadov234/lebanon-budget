import { createContext, useContext, useLayoutEffect, useMemo } from 'react';
import { createI18n } from '../lib/i18n.js';
import { getTemplateValues } from '../lib/templateValues.js';

const I18nContext = createContext(null);

/** Gives every component below it the page's language. Also sets <html lang dir>. */
export function I18nProvider({ lang, children }) {
  const i18n = useMemo(() => {
    const base = createI18n(lang);
    return { ...base, values: getTemplateValues(base.f) };
  }, [lang]);

  useLayoutEffect(() => {
    document.documentElement.lang = i18n.lang;
    document.documentElement.dir = i18n.dir;
  }, [i18n]);

  return <I18nContext.Provider value={i18n}>{children}</I18nContext.Provider>;
}

/**
 * { lang, dir, t, raw, f, name, otherName, otherLang, path, values }:
 * see createI18n in src/lib/i18n.js. `values` holds the {placeholders} shared by many texts.
 */
export function useI18n() {
  return useContext(I18nContext);
}
