/**
 * German chrome, following the same structure as home.ts.
 *
 * The hero, idea and manifesto copy is ported verbatim from the old
 * nextsociety.ieb.net/de/ mirror. The themes/cards section has no precedent
 * there — it is new in the 3.5 design — so its German card copy is a plain
 * translation of home.ts, not a port of anything that existed before.
 *
 * Philosophy/Mission/Playbook are now real pages (see src/pages/de/philosophy.astro
 * etc.) built from the Compendium's German translations, not redirects.
 */
import { wiki } from "./links";

export const nav = {
  items: [
    { label: "Kompendium", href: "/de/compendium" },
    { label: "Bildung", href: "/de/education" },
    { label: "Demokratie", href: "/de/democracy" },
    { label: "Wirtschaft", href: "/de/economy" },
  ],
  cta: { label: "Mitmachen", href: wiki.root },
};

export const hero = {
  eyebrow: "Ein humanistisches gesellschaftliches Betriebssystem",
  headline:
    "Ein lebendiges Manifest dafür, Wirtschaft auf Gedeihen auszurichten – geschrieben von den Menschen, die es bereits tun.",
  actions: [
    { label: "Zum Wiki", href: wiki.root, appearance: "inverse" as const },
    { label: "Mitmachen", href: wiki.root, appearance: "filled" as const },
  ],
};

export const idea = {
  title: "Was es ist",
  body: "Die Next Economy ist ein gemeinsames, sich entwickelndes Werk rund um eine einfache Frage. Was ändert sich, wenn eine Wirtschaft auf Gedeihen statt auf Ausbeutung ausgerichtet ist. Es ist kein Buch einer einzelnen Person. Es ist ein gemeinschaftliches Werk von Praktiker:innen, Berater:innen und Organisationen, die ihre Arbeit bereits so gestalten und ihr Wissen an einem Ort zusammentragen.",
};

export const themes = {
  title: ["Eine Gesellschaft.", "Drei Perspektiven."],
  intro: ["Finde hier deinen Einstieg.", "Vertiefe dich in den Wikis."],
  cards: [
    {
      brand: "education" as const,
      headline: ["Wissen wächst", "durch Austausch."],
      category: "01 / LERNEN",
      linkLabel: "Zum Wiki",
      href: wiki.education,
      image: "/assets/card-education.jpg",
      alt: "Cut-Paper-Illustration eines aufgeschlagenen Buches mit aufgefächerten Seiten",
    },
    {
      brand: "democracy" as const,
      headline: ["Teilhabe beginnt", "mit Zuhören."],
      category: "02 / DIALOG",
      linkLabel: "Zum Wiki",
      href: wiki.democracy,
      image: "/assets/card-democracy.jpg",
      alt: "Cut-Paper-Illustration zweier einander zugewandter Gesichter",
    },
    {
      brand: "economy" as const,
      headline: ["Die Wirtschaft neu denken.", "Verbindungen sehen."],
      category: "03 / VERBINDUNGEN",
      linkLabel: "Zum Wiki",
      href: wiki.economy,
      image: "/assets/card-economy.jpg",
      alt: "Cut-Paper-Illustration eines geknoteten Seils",
    },
  ],
};

export const manifesto = {
  title: "Die drei Dimensionen",
  intro: "Die Arbeit ist in drei Dimensionen gegliedert, die jeweils offen im Wiki entwickelt werden.",
  dimensions: [
    {
      number: "01",
      title: "Philosophie",
      href: "/de/philosophy",
      body: "Die Ideen und die Theorie hinter der Bewegung. Warum Gedeihen ein ernstzunehmendes wirtschaftliches Ziel ist und was es uns abverlangt, neu zu denken.",
    },
    {
      number: "02",
      title: "Mission",
      href: "/de/mission",
      body: "Der Wandel, den die Arbeit anstoßen will, und was er für die Führung von Organisationen und das Treffen von Entscheidungen bedeuten würde.",
    },
    {
      number: "03",
      title: "Leitfaden",
      href: "/de/playbook",
      body: "Die praktischen Muster, die Praktiker:innen anwenden können – aus echter Arbeit in echten Organisationen.",
    },
  ],
};

export const participation = {
  title: "Lies die Arbeit im Wiki oder finde deinen Weg mitzumachen.",
  body: "Lesen steht allen offen.",
  actions: [
    { label: "Zum Wiki", href: wiki.root, appearance: "filled" as const },
    { label: "Mitmachen", href: wiki.root, appearance: "outline" as const },
  ],
};

export const footer = {
  statement: "Next.Society. Ein lebendiges, von Praktiker:innen getragenes Manifest.",
  openLine: { label: "Entsteht offen unter next.ieb.net", href: wiki.root },
  links: [
    { label: "Gemeinschaft", href: "/de/community" },
    { label: "Presse", href: "/de/press" },
    { label: "Über uns", href: "/de/about" },
    { label: "Impressum", href: "/de/imprint" },
  ],
  colophon: "NEXT. SOCIETY / IEB",
};

export const meta = {
  title: "Next. Society — Ein lebendiges Manifest",
  description:
    "Ein lebendiges Manifest dafür, Wirtschaft auf Gedeihen auszurichten – geschrieben von den Menschen, die es bereits tun.",
  lang: "de",
};
