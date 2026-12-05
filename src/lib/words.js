// The words the templates show in a page's language that neither a post nor a setting holds, from that language's
// site.json, so that design/content/ stays the one place a text is written: the main language's
// design/content/site.json, each other's design/content/<tag>/site.json (design/languages.md).
//
// - `words.design` and `words.header`: Konzilo Design's words, which it writes in British English where a site gives
//   none (WORDS in its directives/render/context.js and HEADER_WORDS in its components/header.js), so the main
//   language's file gives none.
//
// A field's own label is the site description's, by interface language, `{ "en": "Customer", "sv": "Kund" }`, and a
// select's options' labels are the site description's by locale, which the core gives a template in the page's
// language (optionLabel() of its helpers).

import description from '../../site-description.json';

const [MAIN] = description.languages;
// Every language's site.json, by its path, which Vite reads in as the build bundles this module.
const files = import.meta.glob(['../../design/content/site.json', '../../design/content/*/site.json'], { eager: true, import: 'default' });

// A language's site.json, by its locale, `sv_SE`.
function siteJson(locale) {
  const folder = locale === MAIN ? '' : `${locale.replace('_', '-')}/`;
  return files[`../../design/content/${folder}site.json`] ?? {};
}

// A text with `{name}` in it filled from `values`.
const filled = (text, values) => text.replace(/\{(\w+)\}/g, (whole, name) => (Object.hasOwn(values, name) ? String(values[name]) : whole));

/**
 * Konzilo Design's words for designPage() in a language, by its locale: none in the main language, whose English
 * are the package's own; else each of its file's `words.design`, its count a sentence filled from its words.
 * @param {string} locale
 */
export function designWords(locale) {
  if (locale === MAIN) return {};
  const { count, countAll, ...words } = siteJson(locale).words?.design ?? {};
  if (count === undefined || countAll === undefined) return words;
  return {
    ...words,
    count: (shown, total, { label, plural }) => {
      const word = total === 1 ? label : plural;
      const noun = word.charAt(0).toLowerCase() + word.slice(1);
      return filled(total > shown ? count : countAll, { count: shown, total, noun });
    },
  };
}

/**
 * Konzilo Design's header words in a language, by its locale, those no setting or core text gives: none in the main
 * language.
 * @param {string} locale
 */
export function headerWords(locale) {
  return locale === MAIN ? {} : { ...siteJson(locale).words?.header };
}

/**
 * A label of the site description, one text or one by interface language, `{ "en": …, "sv": … }`, in a language, by
 * its locale: its own, else British English's, as ADR 0066 of the core has a site's own label read by a visitor.
 * @param {string | Record<string, string>} label
 * @param {string} locale
 */
export function labelIn(label, locale) {
  if (typeof label === 'string') return label;
  return label?.[locale.split('_')[0]] ?? label?.en;
}
