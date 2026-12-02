/** Shared rules for the table of contents.
 *
 *  These live outside TOC.astro because the article pages need the same
 *  answer *before* they render it: on desktop the contents become a sticky
 *  side column, so whether a TOC exists decides whether the grid has a second
 *  column at all. Two copies of this predicate would drift and leave an empty
 *  250px gutter on pages with too few headings.
 */

export interface Heading {
  depth: number;
  slug: string;
  text: string;
}

/** H2 and H3 only — deeper levels make the list compete with the article. */
export const tocItems = (headings: Heading[]): Heading[] =>
  headings.filter((h) => h.depth === 2 || h.depth === 3);

/** Under three entries a contents list costs more attention than it saves. */
export const hasTOC = (headings: Heading[]): boolean => tocItems(headings).length >= 3;

/** The headings these papers use for their own abstract, in both languages,
 *  with and without the shadda on «الملخّص». */
const ABSTRACT_HEADING = /^(?:الملخّص|الملخص|ملخّص|ملخص|موجز|Abstract|Summary)$/i;

/** True when the paper already opens with an abstract of its own.
 *
 *  A research page prints its `excerpt` as a standing abstract near the title,
 *  which is what a reader who has just landed and what Google Scholar both
 *  need. Most of these papers, though, already carry an «الملخّص» / "Abstract"
 *  section written into the body — two blocks under the same heading, worded
 *  differently, read as an editing mistake rather than as two deliberate
 *  summaries. Where the body has one, the page leaves it to do the job. */
export const bodyHasAbstract = (headings: Heading[]): boolean =>
  headings.some((h) => h.depth === 2 && ABSTRACT_HEADING.test(h.text.trim()));
