/* ============================================================
   WHICH WORKS ARE SME WORKS

   The site is organised around one subject, so this list decides
   a great deal: what the /smes/ hub gathers, what the homepage
   shows first, and what the rest of the writing is separated from
   under «أبحاث اقتصادية أخرى».

   It is an explicit list of slugs rather than a frontmatter flag
   on each file, for two reasons. It is the kind of editorial
   judgement the owner wants to read in one place and amend in one
   place, which scattered `sme: true` lines are not. And
   `category: 'sme-finance'` cannot stand in for it: eight of the
   nineteen works below are filed under development-economics,
   financial-credit-analysis, development-gulf or economics-policy,
   because that is where they belong by subject. What a work is
   ABOUT is not the same question as which single category it files
   under, and only this list answers the first one.

   A slug appears once. The ar and en versions of a work share it,
   so one entry covers both languages; `assertSMESlugs` fails the
   build if a slug here matches no entry at all, so a rename cannot
   quietly drop a work out of the hub.

   Plain JavaScript for the same reason as lib/sections.mjs:
   astro.config.mjs needs this list to give /smes/ a real <lastmod>
   in the sitemap, taken from the newest work on it, and it cannot
   import a module that depends on `astro:content`.
   ============================================================ */

/** Every work that belongs to the SME body of work, grouped only for
 *  readability — the page derives the real grouping from each entry's own
 *  contentType, so a work that is later re-typed moves section on its own.
 *  @type {readonly string[]} */
export const SME_SLUGS = [
  // articles
  'digital-security-smes-growth-investment',
  'fintech-sme-financing-illusion',
  'innovative-finance-multipolar-world',
  'missing-or-hidden-middle',
  'moral-hazard-financial-institutions-sme-finance',
  'qatar-venture-capital-targets-2030',
  'sme-backbone-economy-society-state',
  'sme-creditworthiness-oil-economies',
  'sme-support-productivity-misallocation',
  'strategic-supply-chain-smes',
  'why-financing-alone-is-not-enough',
  // reports
  'qatar-entrepreneurship-gem-2014-2025',
  'qatar-sme-credit-share-2016-2023',
  'qatar-sme-financial-access-arab-context',
  'qatar-smes-2030-targets',
  // research
  'credit-information-sharing-literature-review',
  'infrastructure-sme-finance-gulf',
  'sme-exit-arab-markets',
  'youth-unemployment-sme-palestine',
];

const SME_SET = new Set(SME_SLUGS);

/**
 * Is this work part of the SME body of work?
 * @param {string} slug
 * @returns {boolean}
 */
export const isSME = (slug) => SME_SET.has(slug);

/**
 * Fails the build when a slug above matches nothing, which is what a rename or
 * a deletion looks like from here. Silence would mean a work simply stopped
 * appearing on the hub, and nothing would say so.
 * @param {Iterable<string>} knownSlugs
 * @returns {void}
 */
export function assertSMESlugs(knownSlugs) {
  const known = new Set(knownSlugs);
  const orphans = SME_SLUGS.filter((s) => !known.has(s));
  if (orphans.length) {
    throw new Error(
      `src/data/smes.mjs lists ${orphans.length} slug(s) that match no published article: ` +
        `${orphans.join(', ')}. Either the file was renamed or its status is no longer "published".`,
    );
  }
}
