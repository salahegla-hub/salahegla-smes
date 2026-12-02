import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';
import { sectionOf, type Section } from '../content.config';
import { assertSMESlugs, isSME } from '../data/smes.mjs';

type Article = CollectionEntry<'articles'>;
type Project = CollectionEntry<'projects'>;

/** Drafts and archived items never reach the public site. "coming-soon" is
 *  visible in archives but has no reading link — per brief §8.4. */
const isPublic = (status: string) => status === 'published' || status === 'coming-soon';
const isLive = (status: string) => status === 'published';

/* ---------------- Articles ---------------- */

export async function getArticles(locale: Locale, { includeComingSoon = true, section }: { includeComingSoon?: boolean; section?: Section } = {}) {
  const all = await getCollection('articles', ({ data }) => {
    if (data.locale !== locale) return false;
    if (section && sectionOf(data.contentType) !== section) return false;
    return includeComingSoon ? isPublic(data.status) : isLive(data.status);
  });
  return all.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
  });
}

/** Only entries that render their own page (coming-soon items have no page). */
export async function getRenderableArticles(locale?: Locale) {
  return getCollection('articles', ({ data }) => isLive(data.status) && (!locale || data.locale === locale));
}

/* ---------------- The SME body of work ----------------
   The site's subject. Every caller sorts newest first, and the hub regroups
   by section afterwards, so the ordering is settled in one place here. */

const byDateDesc = (a: Article, b: Article) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf();

/* ---------------- Work published elsewhere ----------------
   The part of the record that carries weight outside this site: a journal
   that refereed it, or an institution that issued it. */

/** Works that appeared somewhere other than this site, newest first.
 *
 *  Membership is `publishedIn` being set, not a separate flag. That field is
 *  already the single statement of where a work appeared, and the schema
 *  requires it never be invented, so anything carrying it has a real venue and
 *  anything without one has nothing to claim. Peer review is a further
 *  distinction on top, carried by `peerReviewed`, not a separate list. */
export async function getPublishedWorks(locale: Locale): Promise<Article[]> {
  const all = await getCollection(
    'articles',
    ({ data }) => data.locale === locale && isLive(data.status) && !!data.publishedIn,
  );
  /* Refereed work first, then by date: the ordering a reader of a publication
     list is looking for, rather than strict reverse chronology. */
  return all.sort((a, b) => {
    if (a.data.peerReviewed !== b.data.peerReviewed) return a.data.peerReviewed ? -1 : 1;
    return byDateDesc(a, b);
  });
}

/** The SME works published in this language, newest first.
 *
 *  Six of the eighteen exist only in Arabic, so the English hub is genuinely
 *  shorter rather than carrying links that 404. The slug list is checked
 *  against the Arabic set, which is the complete one; checking it against the
 *  English set would fail the build for every work not yet translated. */
export async function getSMEWorks(locale: Locale): Promise<Article[]> {
  const live = await getCollection('articles', ({ data }) => isLive(data.status) && isSME(data.slug));
  assertSMESlugs(live.filter((e) => e.data.locale === 'ar').map((e) => e.data.slug));
  return live.filter((e) => e.data.locale === locale).sort(byDateDesc);
}

/** Everything published in this language that is NOT an SME work, newest
 *  first. Drives «أبحاث اقتصادية أخرى» — the separation is the point of the
 *  restructure, so it is derived from the same list rather than hand-kept. */
export async function getNonSMEWorks(locale: Locale): Promise<Article[]> {
  const all = await getCollection(
    'articles',
    ({ data }) => data.locale === locale && isPublic(data.status) && !isSME(data.slug),
  );
  return all.sort(byDateDesc);
}

/** Two SME works to read next from an SME page.
 *
 *  Same category first, because that is the closest thing the content model
 *  has to "on the same question"; newest first within each tier. Deterministic,
 *  so the pair on a page only changes when the body of work does. */
export async function getRelatedSMEWorks(entry: Article, limit = 2): Promise<Article[]> {
  const siblings = (await getSMEWorks(entry.data.locale as Locale)).filter((e) => e.data.slug !== entry.data.slug);
  const sameCategory = siblings.filter((e) => e.data.category === entry.data.category);
  const rest = siblings.filter((e) => e.data.category !== entry.data.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export async function getArticleByKey(translationKey: string, locale: Locale) {
  const all = await getCollection('articles', ({ data }) => data.translationKey === translationKey && data.locale === locale && isPublic(data.status));
  return all[0];
}

/* ---------------- Projects ---------------- */

export async function getProjects(locale: Locale) {
  const all = await getCollection('projects', ({ data }) => data.locale === locale && isPublic(data.status));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getRenderableProjects(locale?: Locale) {
  return getCollection('projects', ({ data }) => isLive(data.status) && (!locale || data.locale === locale));
}

/* ---------------- Cross-language linking ---------------- */

/** Does a translation of this item exist and is it public? Used by the
 *  language switcher so it never points at a 404 (brief §4). */
export async function hasTranslation(
  collection: 'articles' | 'projects',
  translationKey: string,
  locale: Locale,
): Promise<boolean> {
  const all = await getCollection(collection as 'articles');
  return all.some((e: any) => e.data.translationKey === translationKey && e.data.locale === locale && isLive(e.data.status));
}

export async function translatedSlug(
  collection: 'articles' | 'projects',
  translationKey: string,
  locale: Locale,
): Promise<string | null> {
  const all = await getCollection(collection as 'articles');
  const hit = all.find((e: any) => e.data.translationKey === translationKey && e.data.locale === locale && isLive(e.data.status));
  return hit ? (hit.data as any).slug : null;
}

/* ---------------- Related content ---------------- */

export async function resolveRelatedArticles(keys: string[], locale: Locale, excludeKey?: string) {
  if (!keys.length) return [] as Article[];
  const all = await getCollection('articles', ({ data }) => data.locale === locale && isLive(data.status));
  return keys
    .filter((k) => k !== excludeKey)
    .map((k) => all.find((e) => e.data.translationKey === k))
    .filter(Boolean) as Article[];
}

export async function resolveRelatedProjects(keys: string[], locale: Locale) {
  if (!keys.length) return [] as Project[];
  const all = await getCollection('projects', ({ data }) => data.locale === locale && isLive(data.status));
  return keys.map((k) => all.find((e) => e.data.translationKey === k)).filter(Boolean) as Project[];
}

export type { Article, Project };
