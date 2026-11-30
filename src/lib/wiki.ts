/**
 * Read side of the wiki data. Everything here is a pure function of
 * src/data/wiki.json, which scripts/fetch-wiki.mjs produces.
 */
import { marked } from "marked";
import wikiData from "../data/wiki.json";
import { docTranslations, collectionTitlesDe, collectionIntrosDe } from "../data/translations.de";

export interface WikiDocument {
  slug: string;
  title: string;
  depth: number;
  urlId: string;
  wikiUrl: string;
  revision: number | null;
  status: string;
  owner: string;
  reviewed: string;
  images: number;
  markdown: string;
}

export interface WikiCollection {
  slug: string;
  share: string;
  brand: "society" | "education" | "democracy" | "economy";
  title: string;
  wikiTitle: string;
  wikiUrl: string;
  /** The collection's own description, shown at the top of its wiki share page
   *  (e.g. the mission statement and "Get involved" on /s/education). Null when
   *  the collection has none set. The platform's "shared publicly" notice is
   *  already stripped out at fetch time. */
  intro: string | null;
  documents: WikiDocument[];
}

export const collections = wikiData.collections as WikiCollection[];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

/**
 * The direct children of a document within its collection, in document order.
 * Used by Philosophy/Mission/Playbook to list "the pages of the compendium" that
 * belong to the Part they render, without walking the whole collection by hand
 * at every call site.
 */
export function childrenOf(collection: WikiCollection, parentSlug: string): WikiDocument[] {
  const docs = collection.documents;
  const index = docs.findIndex((doc) => doc.slug === parentSlug);
  if (index === -1) return [];

  const parentDepth = docs[index].depth;
  const children: WikiDocument[] = [];
  for (let i = index + 1; i < docs.length; i++) {
    if (docs[i].depth <= parentDepth) break;
    if (docs[i].depth === parentDepth + 1) children.push(docs[i]);
  }
  return children;
}

/**
 * Titles used across the mission collections (Education/Democracy/Economy) as a
 * wrapper for sub-pages rather than as content in themselves — their own body
 * just explains the format ("each playbook is a sub-page..."). Worth listing on
 * the collection index only once something real exists under them; the page
 * itself still builds either way; a direct or wiki-side link to it never 404s.
 */
const EMPTY_WHEN_CHILDLESS = new Set(["Playbooks", "Outputs"]);

/**
 * Wiki documents that exist for website<->wiki parity but have their own
 * dedicated page elsewhere on the site (About Us -> /about, Press Kit -> /press,
 * Imprint -> /imprint, Home -> the homepage itself, which is a bespoke layout
 * and only mirrors the wiki doc for reference, not rendered from it). The
 * generic collection/document templates skip these entirely: no listing, no
 * auto-generated /start/about-us-style route, since that would just duplicate
 * the dedicated page under a second URL.
 */
const CUSTOM_ROUTES = new Set(["start/home", "start/about-us", "start/press-kit", "start/imprint"]);

export function hasCustomRoute(collection: WikiCollection, doc: WikiDocument): boolean {
  return CUSTOM_ROUTES.has(`${collection.slug}/${doc.slug}`);
}

/** Whether a document is worth surfacing on its collection's index list. */
export function isListed(collection: WikiCollection, doc: WikiDocument): boolean {
  if (hasCustomRoute(collection, doc)) return false;
  if (!EMPTY_WHEN_CHILDLESS.has(doc.title)) return true;
  return childrenOf(collection, doc.slug).length > 0;
}

marked.setOptions({ gfm: true, breaks: false });

export const renderMarkdown = (markdown: string) => marked.parse(markdown) as string;

/**
 * The lead is the first real paragraph, used for the page intro and the meta
 * description. Headings, images and tables are skipped so the lead is always prose.
 */
export function leadOf(markdown: string, limit = 240): string {
  const paragraph = markdown
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .find((block) => block && !/^[#>|!\-*\d]/.test(block));

  if (!paragraph) return "";
  const text = paragraph.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}…` : text;
}

/** Surface class per brand, so a mission page carries its own colour. */
export const brandSurface = {
  society: "bg-paper",
  education: "bg-surface-education",
  democracy: "bg-surface-democracy",
  economy: "bg-surface-economy",
} as const;

export const brandText = {
  society: "text-society",
  education: "text-education",
  democracy: "text-democracy",
  economy: "text-economy",
} as const;

// ---------------------------------------------------------------------------
// German, machine-translated (see src/data/translations.de.ts for the caveat).
// ---------------------------------------------------------------------------

/** Collections covered by the German translation pass. Used to decide whether an
 *  internal link should be rewritten to its /de/ equivalent. */
const DE_COLLECTIONS = new Set(["start", "compendium", "education", "democracy", "economy"]);

export function getGermanDoc(collectionSlug: string, docSlug: string) {
  return docTranslations[`${collectionSlug}/${docSlug}`] ?? null;
}

/** True when every document the collection's own index actually lists has a
 *  German translation, so that index is worth rendering in German. Custom-
 *  routed documents (About Us, Press Kit, Imprint, Home) are excluded: they
 *  never appear on the generic index (see isListed) and some of them — Home,
 *  Imprint — are never meant to get a docTranslations entry at all, so
 *  requiring one would permanently hide /de/start otherwise. */
export function collectionHasGerman(collection: WikiCollection): boolean {
  return collection.documents
    .filter((doc) => !hasCustomRoute(collection, doc))
    .every((doc) => Boolean(getGermanDoc(collection.slug, doc.slug)));
}

export function collectionTitleDe(collection: WikiCollection): string {
  return collectionTitlesDe[collection.slug] ?? collection.title;
}

/** The collection's own intro, translated — or null when no translation exists
 *  yet (the caller falls back to the English intro). Links keep their English
 *  destination path, same as docTranslations; localizeMarkdownLinks is still
 *  the one place that rewrites them to /de/... at render time. */
export function collectionIntroDe(collection: WikiCollection): string | null {
  return collectionIntrosDe[collection.slug] ?? null;
}

/**
 * Rewrites `/collection/doc`-style links in already-translated German prose to
 * their /de/ equivalent, when that collection is covered by the translation pass.
 * Left as English markdown links by the fetch step; this is the one place that
 * localises them, so translating a document is just filling in prose — the links
 * take care of themselves.
 */
export function localizeMarkdownLinks(markdown: string): string {
  return markdown.replace(/(?<!!)\[([^\]]*)\]\((\/[^)\s]*)\)/g, (full, label, href) => {
    const first = href.split("/")[1];
    if (!DE_COLLECTIONS.has(first)) return full;
    return `[${label}](/de${href})`;
  });
}
