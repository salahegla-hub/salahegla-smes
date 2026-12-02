import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* ============================================================
   CONTENT MODEL  (the "CMS" schema)
   Files live at  src/content/<collection>/<locale>/<slug>.md
   The folder name IS the locale, so a file's language is never
   guessed. `translationKey` links the ar/en versions of one item.
   Zod validates every field at build time — a typo in frontmatter
   fails the build instead of silently shipping a broken page.
   ============================================================ */

const LOCALE = z.enum(['ar', 'en']);

/** The glob loader's default id drops the folder, so ar/x.md and en/x.md would
 *  collide on the id "x" and silently overwrite each other. Keep the locale
 *  folder in the id so every entry stays unique. */
const localeId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

export const CATEGORIES = [
  'development-economics',
  'public-administration',
  'economics-policy',
  'sme-finance',
  'financial-credit-analysis',
  'feasibility-investment',
  'development-gulf',
  'energy-markets',
] as const;

export const CONTENT_TYPES = [
  'article',
  'research-paper',
  'working-paper',
  'policy-brief',
  'economic-analysis',
  'guide',
  'case-study',
  'presentation',
  'critical-reading',
  'economic-report',
  'literature-review',
] as const;


/** Four public sections: research papers, articles, critical readings and
 *  economic reports. The taxonomy itself lives in ./lib/sections.mjs, in plain
 *  JavaScript, so that astro.config.mjs can import the same lists to build
 *  sitemap URLs — it cannot import this file, which depends on `astro:content`.
 *  Re-exported here so every existing import site stays valid. */
export {
  RESEARCH_TYPES,
  ARTICLE_TYPES,
  READING_TYPES,
  REPORT_TYPES,
  SECTIONS,
  sectionOf,
} from './lib/sections.mjs';
export type Section = 'research' | 'articles' | 'readings' | 'reports';

export const STATUSES = ['published', 'draft', 'coming-soon', 'archived'] as const;

/** Display labels for taxonomy values, in both languages. */
export const CATEGORY_LABELS: Record<(typeof CATEGORIES)[number], { ar: string; en: string }> = {
  'development-economics': { ar: 'اقتصاديات التنمية', en: 'Development Economics' },
  'public-administration': { ar: 'الإدارة العامة', en: 'Public Administration' },
  'economics-policy': { ar: 'الاقتصاد الكلي والتنمية', en: 'Macroeconomics & Development' },
  'sme-finance': { ar: 'تمويل المنشآت الصغيرة والمتوسطة', en: 'SME Finance' },
  'financial-credit-analysis': { ar: 'التحليل المالي والائتماني', en: 'Financial & Credit Analysis' },
  'feasibility-investment': { ar: 'دراسات الجدوى والاستثمار', en: 'Feasibility Studies & Investment' },
  'development-gulf': { ar: 'التنمية واقتصادات الخليج', en: 'Development & Gulf Economies' },
  'energy-markets': { ar: 'الطاقة والأسواق', en: 'Energy & Markets' },
};

export const TYPE_LABELS: Record<(typeof CONTENT_TYPES)[number], { ar: string; en: string }> = {
  article: { ar: 'مقال', en: 'Article' },
  'research-paper': { ar: 'ورقة بحثية', en: 'Research Paper' },
  'working-paper': { ar: 'ورقة عمل', en: 'Working Paper' },
  'policy-brief': { ar: 'موجز سياسات', en: 'Policy Brief' },
  'economic-analysis': { ar: 'تحليل اقتصادي', en: 'Economic Analysis' },
  guide: { ar: 'دليل عملي', en: 'Guide' },
  'case-study': { ar: 'دراسة حالة', en: 'Case Study' },
  presentation: { ar: 'عرض تقديمي', en: 'Presentation' },
  'critical-reading': { ar: 'قراءة نقدية', en: 'Critical Reading' },
  'economic-report': { ar: 'تقرير اقتصادي', en: 'Economic Report' },
  'literature-review': { ar: 'مراجعة أدبيات', en: 'Literature Review' },
};

/** Optional badge shown on a card, e.g. peer-reviewed. Only set when true. */
export const REVIEW_LABELS = {
  'peer-reviewed': { ar: 'محكَّم ومنشور', en: 'Peer-reviewed' },
} as const;

const seo = {
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  canonicalUrl: z.string().url().optional(),
};

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles', generateId: localeId }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    slug: z.string(),
    locale: LOCALE,
    translationKey: z.string(),
    excerpt: z.string(),
    category: z.enum(CATEGORIES),
    tags: z.array(z.string()).default([]),
    contentType: z.enum(CONTENT_TYPES).default('article'),
    status: z.enum(STATUSES).default('draft'),
    peerReviewed: z.boolean().default(false),
    /** Where a published version lives (journal, institution). Free text — never fabricate. */
    publishedIn: z.string().optional(),
    /** Issue number. Not displayed — it exists to order the reports index,
     *  where a whole batch can share one publish month and a date sort would
     *  then be arbitrary. */
    issue: z.number().int().positive().optional(),
    /** Set this ONLY to override the byline — for a co-authored work, or when a
     *  publisher printed the name in some other form. Left unset (the normal
     *  case) the page falls back to the site name FOR ITS OWN LANGUAGE. It used
     *  to default to the Arabic name here in the schema, which put an Arabic
     *  byline on all 16 English papers that did not override it. */
    author: z.string().optional(),
    publishDate: z.coerce.date(),
    /** Shown instead of the formatted date when only the year is known —
     *  avoids printing an invented month. */
    displayDate: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    coverImage: z.string().optional(),
    coverImageAlt: z.string().optional(),
    featured: z.boolean().default(false),
    pdfUrl: z.string().optional(),
    /** External link when the full text lives elsewhere (e.g. a journal).
     *  Setting this REDIRECTS the card: ArticleCard sends the reader straight
     *  out instead of to the page here. Use it only when there is no local
     *  page worth reading. */
    externalUrl: z.string().url().optional(),
    /** The publisher's own copy of a work that also has a full page here: a
     *  DOI, or the institution's page for it. Deliberately NOT `externalUrl`,
     *  which would make every card bypass the local page and with it the
     *  abstract and the citation metadata that Scholar reads. This one is
     *  only ever an extra link offered alongside. */
    publisherUrl: z.string().url().optional(),
    /** For critical readings only: the work being read, and where to find it.
     *  Kept separate from `externalUrl` so a reading never looks as though the
     *  source paper were the author's own published work. */
    sourceCitation: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    /* ---- Google Scholar citation metadata ----
       `publishedIn` is one free-text line written for a human reader
       ("مجلة عُمران، العدد 53، المجلد 14، صيف 2025، ص 123–147"). Scholar needs
       the same facts in separate fields to match a page to a real publication
       record, so they are given here rather than parsed back out of that line.
       Set these only for work published elsewhere; they stay empty otherwise. */
    /** The journal name EXACTLY as the indexer already holds it, which is not
     *  always its full official name: Scholar files the Omran paper under
     *  «عمران للعلوم الاجتماعية والإنسانية» and "Omran", without «مجلة» and
     *  without the subtitle. Matching that string is what lets the page join
     *  the existing record instead of starting a duplicate beside it. The
     *  human-readable form stays in `publishedIn`. */
    citationJournal: z.string().optional(),
    /** Use for a publisher or series that is not a journal. Ignored when
     *  citationJournal is set, since Scholar expects one or the other. */
    citationPublisher: z.string().optional(),
    citationVolume: z.string().optional(),
    citationIssue: z.string().optional(),
    citationFirstPage: z.string().optional(),
    citationLastPage: z.string().optional(),
    references: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]), // translationKeys
    ...seo,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects', generateId: localeId }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    locale: LOCALE,
    translationKey: z.string(),
    summary: z.string(),
    sector: z.string(),
    projectType: z.string(),
    /** Honest framing — never imply a completed client engagement. */
    engagement: z
      .enum(['analytical-framework', 'methodological-model', 'research-concept', 'illustrative-case-study'])
      .default('analytical-framework'),
    status: z.enum(STATUSES).default('draft'),
    question: z.string().optional(),
    methodology: z.array(z.string()).default([]),
    scope: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    deliverables: z.array(z.string()).default([]),
    value: z.string().optional(),
    order: z.number().default(50),
    relatedArticles: z.array(z.string()).default([]),
    ...seo,
  }),
});

export const collections = { articles, projects };

export const ENGAGEMENT_LABELS = {
  'analytical-framework': { ar: 'إطار تحليلي', en: 'Analytical framework' },
  'methodological-model': { ar: 'نموذج منهجي', en: 'Methodological model' },
  'research-concept': { ar: 'تصوّر بحثي', en: 'Research concept' },
  'illustrative-case-study': { ar: 'دراسة حالة توضيحية', en: 'Illustrative case study' },
} as const;
