// The page's context that Konzilo Design's directive components and presentations read (its docs/spec/konzilo.md,
// The directives and the presentations), given once by every template that renders a body or a presentation, in its
// frontmatter, before <Body>: the design file, the post's title, which a hero shows as the page's H1, and the trail's
// levels as the core gives them, the page's language and the site's time zone, which a row's date and the rows' year
// groups are written and reckoned in, and the package's words in the page's language (src/lib/words.js).
// What a filtered list is of, its count, its terms and the search page it sends to, the core gives the presentation
// itself, as `list`.
import { publicSite } from '@kntnt/konzilo/astro';
import { breadcrumbs } from '@kntnt/konzilo/astro/breadcrumbs';
import { translations } from '@kntnt/konzilo/astro/languages';
import { designPage } from '@kntnt/konzilo-design/design-props';
import design from '../../design/site.design.json';
import description from '../../site-description.json';
import { designWords, labelIn } from './words.js';

/**
 * The address of a term's page below the site's base, in the term's own language, as the core's translations() gives
 * it; null where the term has no page there, or its taxonomy none at all. The core gives no helper for one term's
 * page itself (its metaLine() makes the category's link itself).
 * @param {{ id: string, collection: string }} term The term's entry.
 */
export async function termUrl(term) {
  return (await translations(term)).find((member) => member.entry.id === term.id)?.url ?? null;
}

// The words of the site's own taxonomies in a language, each its label in the site description, which a filtered list's
// row of its terms takes as its legend; the core's taxonomies take Konzilo Design's words, in the page's language.
const taxonomyWords = (locale) => Object.fromEntries(Object.entries(description.taxonomies ?? {}).filter(([, taxonomy]) => taxonomy.label !== undefined).map(([name, taxonomy]) => [name, labelIn(taxonomy.label, locale)]));

/**
 * Gives the page its context.
 * @param {object} Astro The template's Astro global.
 * @param {object} [options] `entry`, the post or term the page shows, whose trail the page takes; `title`, the H1 a
 *   hero shows, its title by default; `trail`, false for a page with no trail, such as the start page, or the levels
 *   themselves, as the search page gives them.
 */
export async function givePageContext(Astro, { entry, title = entry?.data?.title, trail = true } = {}) {
  const { locale, languageTag, timeZone } = publicSite(Astro.url);
  const words = designWords(locale);
  return designPage(Astro, {
    design,
    title,
    breadcrumbs: Array.isArray(trail) ? trail : trail && entry ? await breadcrumbs(entry, Astro.url) : [],
    language: languageTag,
    timeZone,
    words: { ...words, taxonomies: { ...words.taxonomies, ...taxonomyWords(locale) } },
  });
}
