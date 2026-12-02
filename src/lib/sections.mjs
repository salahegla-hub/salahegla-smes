/* ============================================================
   SECTION TAXONOMY — which content type belongs to which of the
   four public sections, and therefore which URL an entry gets.

   Plain JavaScript on purpose. `astro.config.mjs` needs this to
   work out a sitemap URL, and it cannot import `content.config.ts`
   because that file imports the `astro:content` virtual module,
   which only exists inside the running app. A second copy of the
   lists in the sitemap code would be a copy that silently goes
   out of date: a new content type would then be filed under one
   URL by the site and another by the sitemap. There is one copy,
   and it lives here.

   `content.config.ts` re-exports everything below, so every
   existing `import { sectionOf } from '../content.config'` keeps
   working untouched.
   ============================================================ */

/** @typedef {'research' | 'articles' | 'readings' | 'reports'} Section */

export const RESEARCH_TYPES = [
  'research-paper',
  'working-paper',
  'policy-brief',
  'economic-analysis',
  'presentation',
  'literature-review',
];
export const ARTICLE_TYPES = ['article', 'guide', 'case-study'];
export const READING_TYPES = ['critical-reading'];
export const REPORT_TYPES = ['economic-report'];

/** Every section, in the order they appear in the navigation. */
export const SECTIONS = /** @type {Section[]} */ (['research', 'articles', 'readings', 'reports']);

/**
 * The section an entry belongs to, derived from its contentType so existing
 * entries need no frontmatter change.
 *
 * NOTE: 'articles' stays the fallback, so a future type added to
 * CONTENT_TYPES without being listed above lands there rather than breaking
 * the build.
 *
 * @param {string} t contentType
 * @returns {Section}
 */
export const sectionOf = (t) => {
  if (RESEARCH_TYPES.includes(t)) return 'research';
  if (READING_TYPES.includes(t)) return 'readings';
  if (REPORT_TYPES.includes(t)) return 'reports';
  return 'articles';
};
