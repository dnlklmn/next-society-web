/**
 * Copy for the pages the old static site had.
 *
 * About/Press/Imprint used to live here as hand-authored copy; they now render
 * from the "start" wiki collection instead (see about.astro/press.astro/
 * imprint.astro and the project notes, #31), so only takePart — the CTA block
 * every standalone page ends with — is left.
 */
import { wiki } from "./links";

export const takePart = {
  title: "Read the work in the wiki, or find your way to take part.",
  body: "Reading is open to everyone.",
  actions: [
    { label: "Read the wiki", href: wiki.root, appearance: "filled" as const },
    { label: "Get involved", href: wiki.root, appearance: "outline" as const },
  ],
};

