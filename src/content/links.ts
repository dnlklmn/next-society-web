/**
 * Every outbound target in one place.
 *
 * The design library says target URLs are still to be confirmed
 * ("Ziel-URLs und Routing sind noch zu bestätigen"), so this file is the single
 * place to fix them rather than hunting through components.
 *
 * Wiki links are absolute and open in a new tab. Site links point at internal
 * routes.
 */
export const wiki = {
  root: "https://next.ieb.net",
  society: "https://next.ieb.net/s/society",
  education: "https://next.ieb.net/s/education",
  democracy: "https://next.ieb.net/s/democracy",
  economy: "https://next.ieb.net/s/economy",
  // TODO: /s/research does not exist yet (next.infra issue #20).
} as const;

export const site = {
  // These three redirect into the wiki (see astro.config.mjs) rather than
  // rendering their own content, but they stay the stable URLs that nav and
  // bookmarks use.
  philosophy: "/philosophy",
  mission: "/mission",
  playbook: "/playbook",
  press: "/press",
  about: "/about",
  imprint: "/imprint",
} as const;

/** True for anything that leaves this site, so the arrow and rel are consistent. */
export const isExternal = (href: string) => /^https?:\/\//.test(href);

/**
 * Hand-authored pages that exist in both languages, as their English path.
 */
const BILINGUAL_PATHS = ["/", "/about", "/press", "/imprint", "/philosophy", "/mission", "/playbook", "/community"];

/**
 * Wiki collections covered by the (machine) German translation pass — see
 * src/data/translations.de.ts. Every document in each of these collections has a
 * German counterpart, so `/compendium/x` and `/de/compendium/x` are both real
 * pages. Kept as a literal list rather than imported from lib/wiki, so this file
 * has no dependency on the wiki data pipeline.
 */
const DE_WIKI_COLLECTIONS = ["start", "compendium", "education", "democracy", "economy"];

function isTranslatedWikiPath(path: string): boolean {
  return DE_WIKI_COLLECTIONS.some((c) => path === `/${c}` || path.startsWith(`/${c}/`));
}

/** True when hreflang alternates make sense for this path: a real page in both languages. */
export const isBilingual = (pathname: string) => {
  const en = stripLocale(pathname);
  return BILINGUAL_PATHS.includes(en) || isTranslatedWikiPath(en);
};

function stripLocale(pathname: string): string {
  if (pathname === "/de") return "/";
  if (pathname.startsWith("/de/")) return pathname.slice(3) || "/";
  return pathname;
}

/**
 * The other language's URL for the current path. Used by the EN/DE switch in the
 * header, and by the hreflang alternates in Base.astro.
 */
export function localeSwap(pathname: string): string {
  const isGerman = pathname === "/de" || pathname.startsWith("/de/");
  const en = stripLocale(pathname);

  if (isGerman) return en;
  if (!BILINGUAL_PATHS.includes(en) && !isTranslatedWikiPath(en)) return "/de"; // no German version yet
  return en === "/" ? "/de" : `/de${en}`;
}
