/* ============================================================
   SITEMAP <lastmod>

   A sitemap without <lastmod> tells a crawler nothing about what
   changed, so every URL looks equally stale and a newly updated
   paper waits its turn behind pages that have not moved in a year.

   Where each date comes from:

     a content page   its own `updatedDate`, or `publishDate` when
                      it has never been revised — the exact, declared
                      fact, read straight from the frontmatter;
     a section index  the newest date among the entries it lists,
                      because that is when its listing last changed;
     the home page    the newest date in that language;
     a hand-written   the last commit that touched its source file.
     page             These have no publication date of their own,
                      and a file's mtime is useless — on a fresh CI
                      clone it is the checkout time, which would
                      stamp every page with the moment of the build.

   Anything still unresolved falls back to the build time rather
   than being omitted, which is honest: the page was deployed then.

   Frontmatter is read with a line-based scan rather than a YAML
   parser. Only flat scalars are needed (slug, locale, contentType,
   status, publishDate, updatedDate) and this file is loaded before
   the dependency graph exists, so it stays dependency-free.
   ============================================================ */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { SECTIONS, sectionOf } from '../src/lib/sections.mjs';
import { isSME } from '../src/data/smes.mjs';

const BUILD_TIME = new Date();

/** Flat `key: value` pairs from a Markdown frontmatter block. */
function frontmatter(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;

  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!kv) continue; // nested keys and list items are not needed here
    out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

const parseDate = (v) => {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.valueOf()) ? null : d;
};

const newer = (a, b) => (!a ? b : !b ? a : a > b ? a : b);

/** Last commit that touched a path. null when git cannot answer — an unborn
 *  repo, or a CI clone shallow enough to have no history for the file. */
function lastCommit(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      cwd: path.resolve('.'),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return parseDate(out);
  } catch {
    return null;
  }
}

function collect(dir, read) {
  if (!fs.existsSync(dir)) return;
  for (const locale of fs.readdirSync(dir)) {
    const sub = path.join(dir, locale);
    if (!fs.statSync(sub).isDirectory()) continue;
    for (const name of fs.readdirSync(sub)) {
      if (!name.endsWith('.md')) continue;
      const data = frontmatter(path.join(sub, name));
      if (data) read(locale, data, path.join(sub, name));
    }
  }
}

/**
 * Builds the URL -> lastmod lookup once, at config load.
 * @returns {(url: string) => Date} always resolves, falling back to build time
 */
export function buildLastmod() {
  /** @type {Map<string, Date>} */
  const byPath = new Map();
  /** section route -> newest date in it */
  const newestIn = new Map();
  /** locale -> newest date anywhere in that language */
  const newestFor = new Map();
  /** locale -> newest date among the SME works, which is what /smes/ lists */
  const newestSME = new Map();
  /** locale -> newest date among work published elsewhere, for /published/ */
  const newestPublished = new Map();

  const note = (route, when) => {
    byPath.set(route, newer(byPath.get(route), when));
  };

  const record = (route, locale, when) => {
    note(route, when);
    // the index this page sits under, e.g. /ar/research/x -> /ar/research
    const parent = route.slice(0, route.lastIndexOf('/'));
    newestIn.set(parent, newer(newestIn.get(parent), when));
    newestFor.set(locale, newer(newestFor.get(locale), when));
  };

  collect('src/content/articles', (locale, d) => {
    // Drafts and archived entries are not published, so they have no URL.
    if (d.status !== 'published') return;
    const when = parseDate(d.updatedDate) ?? parseDate(d.publishDate);
    if (!when || !d.slug) return;
    record(`/${locale}/${sectionOf(d.contentType ?? 'article')}/${d.slug}`, locale, when);
    // The SME hub cuts across the sections, so it needs its own tally: it
    // changes when an SME work is published, not when any work is.
    if (isSME(d.slug)) newestSME.set(locale, newer(newestSME.get(locale), when));
    // Same reasoning for the publication record: it changes when something is
    // published elsewhere, which is what `publishedIn` marks.
    if (d.publishedIn) newestPublished.set(locale, newer(newestPublished.get(locale), when));
  });

  collect('src/content/projects', (locale, d, file) => {
    if (d.status !== 'published') return;
    // Projects carry no dates of their own in the schema.
    const when = parseDate(d.updatedDate) ?? parseDate(d.publishDate) ?? lastCommit(file);
    if (!when || !d.slug) return;
    record(`/${locale}/projects/${d.slug}`, locale, when);
  });

  for (const [route, when] of newestIn) note(route, when);
  for (const [locale, when] of newestFor) note(`/${locale}`, when);
  for (const [locale, when] of newestSME) note(`/${locale}/smes`, when);
  for (const [locale, when] of newestPublished) note(`/${locale}/published`, when);

  /* Pages written by hand rather than generated from content. */
  for (const locale of newestFor.keys()) {
    for (const page of ['about', 'contact', 'privacy']) {
      const when = lastCommit(`src/pages/[locale]/${page}.astro`);
      if (when) note(`/${locale}/${page}`, when);
    }

    /* The certificates page is written by hand but its content is the CERTS
       list in profile.ts, so a new certificate changes the page without
       touching the template. Take whichever changed last. */
    const certs = newer(
      lastCommit('src/pages/[locale]/certificates/index.astro'),
      lastCommit('src/data/profile.ts'),
    );
    if (certs) note(`/${locale}/certificates`, certs);

    /* A section index with nothing in it yet — /en/reports, say, while the
       reports are Arabic only — has no newest entry to take a date from.
       Fall back to its template's last commit rather than the build clock,
       which would otherwise tell a crawler the page changed on every deploy
       when nothing about it has. */
    for (const section of [...SECTIONS, 'projects']) {
      const route = `/${locale}/${section}`;
      if (byPath.has(route)) continue;
      const when = lastCommit(`src/pages/[locale]/${section}/index.astro`);
      if (when) note(route, when);
    }
  }

  /* The bare domain is a redirect to /ar/ and holds no content of its own. */
  const root = lastCommit('src/pages/index.astro');
  if (root) note('/', root);

  return (url) => {
    let route;
    try {
      route = new URL(url).pathname;
    } catch {
      route = url;
    }
    route = route.replace(/\/+$/, '') || '/';
    return byPath.get(route) ?? BUILD_TIME;
  };
}
