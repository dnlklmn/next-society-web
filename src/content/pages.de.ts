/**
 * German content for the pages the old static site had.
 *
 * About/Press/Imprint used to live here as hand-authored copy; they now
 * render from the "start" wiki collection's German translations instead (see
 * de/about.astro/de/press.astro/de/imprint.astro and the project notes, #31),
 * so only takePart — the CTA block every standalone page ends with — is left.
 */
import { wiki } from "./links";

export const takePart = {
  title: "Lies die Arbeit im Wiki oder finde deinen Weg mitzumachen.",
  body: "Lesen steht allen offen.",
  actions: [
    { label: "Zum Wiki", href: wiki.root, appearance: "filled" as const },
    { label: "Mitmachen", href: wiki.root, appearance: "outline" as const },
  ],
};
