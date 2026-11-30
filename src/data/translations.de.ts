/**
 * Machine-translated German text for wiki-rendered pages.
 *
 * This is a stopgap, not the real thing. The real thing is next.infra's wiki-bot
 * `translate` job, which is off today (see the project notes). Until it is on,
 * every document below was translated once, by hand, from the English markdown in
 * src/data/wiki.json, as faithfully as a careful non-native pass allows — not by a
 * native German speaker, not reviewed by the people whose words this is.
 *
 * This file is NOT touched by scripts/fetch-wiki.mjs. That script overwrites
 * wiki.json from the live wiki on every build; if German text lived there, the
 * next fetch would silently wipe it. Keyed by "<collectionSlug>/<docSlug>", which
 * is stable across the site's own routing even though it is not the wiki's own id.
 *
 * What is intentionally NOT translated, matching the convention already used in
 * home.de.ts / pages.de.ts and on the old German site:
 * - Proper nouns and sub-brand names: Next Society, Next.Economy, Next.Education,
 *   Next.Democracy, Oblomov, Ubuntu, Oikonomia, Tikkun Olam, Bildung.
 * - Citations: "(Sen, 1999; Nussbaum, 2011)" stays exactly as written — translating
 *   a citation would misrepresent the source.
 * - The References page: a bibliography is not prose to translate.
 * - Markdown links keep their English destination path; a build-time pass
 *   (`localizeMarkdownLinks` in lib/wiki.ts) rewrites `/compendium/...`-style paths
 *   to `/de/compendium/...` for every page covered here, so cross-references inside
 *   translated prose still land on German text rather than bouncing back to English.
 */

export const collectionTitlesDe: Record<string, string> = {
  start: "Start hier",
  compendium: "Kompendium",
  // Mission names on the German nav/cards/page headings translate (Bildung,
  // Demokratie, Wirtschaft — same choice as BrandLockup's `words` map). Prose
  // mentions of "Next.Education" etc. as a proper noun elsewhere stay English,
  // matching every other sub-brand reference in docTranslations.
  education: "Next.Bildung",
  democracy: "Next.Demokratie",
  economy: "Next.Wirtschaft",
};

/**
 * German text for each collection's own "intro" (its `shares.info` description,
 * shown at the top of the collection's index page — see wiki.ts/isListed and the
 * project notes, #27/#28). Keyed by collection slug, same translation rules as
 * docTranslations above, including the untouched-link convention.
 */
export const collectionIntrosDe: Record<string, string> = {
  start: `## Willkommen bei Next Society

Next Society ist eine offene, selbstorganisierte Initiative von Forschenden und Praktiker:innen. Wir teilen eine Überzeugung: KI kann Menschen dabei helfen, ihr Potenzial zu entfalten, statt unsere kognitiven Fähigkeiten abzustumpfen und uns durch Automatisierung zu ersetzen.

Das ist aber nur möglich, wenn wir bewusst neu gestalten, wie Bildung, Wirtschaft und Demokratie funktionieren. Wir nennen diese Neugestaltung das **NEXT Societal Operating System** und wollen NEXT offen entwickeln, gemeinsam mit allen, die mitwirken möchten.

| ### Was du in diesem Wiki findest | ### Willkommen von der Community |
|:---------------------------|:------------------|
| * [**Kompendium**](https://next.ieb.net/s/compendium): unser gemeinsamer Grundlagentext. Teil 1 legt die Philosophie dar (Augmentation statt Automatisierung, Menschen als Akteure, ein realistisch-utopischer Nordstern), Teil 2 beschreibt vier gesellschaftliche Missionen, Teil 3 sammelt die Playbooks, die in den Missionen gereift sind.<br>* **Missionen**: wo die Arbeit stattfindet. [Next.Education](https://next.ieb.net/s/education), [Next.Economy](https://next.ieb.net/s/economy) und [Next.Democracy](https://next.ieb.net/s/democracy) haben je Co-Leads, offene Aufgaben und eigene Playbooks; Next.Research ist in Vorbereitung.<br>* **Playbooks**: praktische Anleitungen für Organisationen und Communitys, die die Ideen umsetzen wollen. Sie wachsen innerhalb der Missionen und sind offen für alle zur Verbesserung. | ***Grüße, liebe Mitreisende, auf dem Weg zur NEXT society***<br>Du bist hier willkommen. Wir wollen einen Raum schaffen, in dem jede:r ausdrücken kann, wer sie oder er ist und was ihr oder ihm wichtig ist, während wir unaufhaltsam in die Zukunft gehen.<br>Wir suchen Mitstreiter:innen, damit Natalität, Co-Creation und dein Selbst aufblühen können.<br>Wir hoffen, dass du den Anstand und Respekt hast, die Kultur und die Formen der Zusammenarbeit dieses Ortes zunächst demütig zu erkunden und zu lernen – bevor du deine eigene Perspektive einbringst.<br>Wir kommen zusammen, um zu erkunden, wie wir Bildung, Governance, Wirtschaft und Wissenschaft auf dem Raumschiff Erde mitgestalten können – einzeln, in dezentralen Communitys und als lernende kollektive, transnationale Intelligenz.<br>Wir lieben es, die Werte zu bewahren, die sich bewährt haben.<br>Wir lieben echten Fortschritt und die schöpferische Zerstörung, die Frühling und Jugend mit sich bringen.<br>Wir lieben Wissenschaft und Religion.<br>Wir lieben die Vertrautheit unserer Heimat und die Weite der Welt.<br>Wir lieben die Komplexität vernetzter Systeme und die Einfachheit von Geschichten, die direkt ins Herz treffen.<br>Wir würden dich gern als Mitstreiter:in gewinnen, als Geburtshelfer:in der NEXT.<br>                  *Herzlich, Max* |


### Wie Inhalte wachsen: Dschungel, Garten, Park

Jede Seite hat einen Reifegrad. **Dschungel** ist wild und offen: Playbooks, Experimente und erste Ideen, allen gehörend. **Garten** ist gepflegt: die Missionen, betreut von ihren Co-Leads. **Park** ist kuratiert: das Kompendium, geprüft und stabil. Inhalte wachsen vom Dschungel über den Garten zum Park, und jede Seite zeigt oben ihre Stufe. Mehr dazu in [Mitmachen](/start/contributing).

### Mitmachen


1. Lies [Erste Schritte](/start/first-steps) und unsere [Charta](/start/charter).
2. Sag hallo in unserem [Chat](https://next-society.zulipchat.com).
3. Übernimm eine offene Aufgabe oder kommentiere eine Seite, die dich interessiert. [Mitmachen](/start/contributing) erklärt, wie.`,

  compendium: `## Ein humanistisches gesellschaftliches Betriebssystem für das Zeitalter der KI

KI erweitert, was Menschen tun können, schneller, als unsere privaten, organisationalen und gesellschaftlichen Institutionen es aufnehmen können. Das Risiko ist nicht die Herrschaft der Maschinen, sondern die langsame Preisgabe menschlicher Handlungsfähigkeit durch Bequemlichkeit. Dieses Kompendium plädiert für eine bewusste Neugestaltung unseres gesellschaftlichen Betriebssystems: weg von der Optimierung auf Extraktion, hin zur Entfaltung menschlichen Potenzials.

Es ist in drei Teilen geschrieben, jeder beantwortet eine zentrale Frage:

* [**Teil 1: Leitmotiv**](/compendium/part-1-leitmotif): Was ist die Theorie und Philosophie dahinter? Augmentation statt Automatisierung, Menschen als Akteure statt Ressourcen, und ein realistisch-utopischer Nordstern.
* [**Teil 2: Missionen**](/compendium/part-2-missions): Wie können wir unser sozioökonomisches Gefüge transformieren? Vier gesellschaftliche Missionen für Education, Economy, Democracy und Research.
* [**Teil 3: Playbooks**](/compendium/part-3-playbooks): Wie verändere ich die Organisation oder Community, in der ich arbeite? Konkrete Werkzeuge für alle, die bereit sind, den Wandel anzuführen.

→ Beginne mit dem [Kompendium-Überblick](/compendium/compendium), oder springe direkt zu einer Frage, die dich anspricht. Jede Seite endet mit weiterführenden Fragen. Die Quellenangaben sind unter [Quellen](/compendium/references) gesammelt.

### Von der Idee zur Arbeit

Jede Mission hat ihren eigenen Raum, in dem die Arbeit stattfindet: [Next.Education](https://next.ieb.net/s/education), [Next.Economy](https://next.ieb.net/s/economy) und [Next.Democracy](https://next.ieb.net/s/democracy).

### Ein lebendiger Text

Das Kompendium entsteht gemeinschaftlich und wächst mit jedem Beitrag. Kommentare und Vorschläge sind willkommen: Wie du mitmachen kannst, steht in [Erste Schritte](/start/first-steps) und der [Charta](/start/charter).`,

  education: `## **Mission 1:** *Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?*

In einer KI-geprägten Wirtschaft besteht die zentrale produktive Arbeit nicht mehr darin, Ergebnisse zu erzeugen. Sie besteht darin, fähige, selbstbestimmte Menschen zu formen. Diese Mission arbeitet darauf hin, **Human Agency Capacity** zu einer strategischen Fähigkeit zu machen: Lern- und Arbeitsumgebungen, in denen KI zum Gerüst für Handlungsfähigkeit wird, statt zum Ersatz für die Erfahrungen, durch die Handlungsfähigkeit entsteht.

→ Die vollständige Mission ist Teil unseres [Kompendiums](https://next.ieb.net/s/compendium): [Mission 1 lesen](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

### Mitmachen

* Neu hier? Starte mit [Erste Schritte](/start/first-steps) und lies die [Charta](/start/charter).
* Sag hallo in unserem [Chat](https://next-society.zulipchat.com).`,

  democracy: `## **Mission 3:** *Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*

In einer KI-geprägten Gesellschaft wird die Leistungsfähigkeit des öffentlichen Sektors zum entscheidenden Unterschied zwischen geteiltem Wohlstand und gescheiterten Staaten. Diese Mission erkundet Instrumente, die Entscheidungsqualität und Teilhabe verbessern, etwa deliberative Demokratie, liquide Demokratie, Quadratic Voting und ausgewogene Briefing-Standards, zusammen mit Rules as Code, um Verwaltung schneller, fairer und überprüfbar zu machen. Auditierbarkeit, Nachvollziehbarkeit, Anfechtbarkeit und Teilhabe sind nicht verhandelbar.

→ Die vollständige Mission ist Teil unseres [Kompendiums](https://next.ieb.net/s/compendium): [Mission 3 lesen](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium)

### Mitmachen

* Neu hier? Starte mit [Erste Schritte](/start/first-steps) und lies die [Charta](/start/charter).
* Sag hallo in unserem [Chat](https://next-society.zulipchat.com).`,

  economy: `## **Mission 2:** *Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*

Das BIP ist ein nützliches Buchhaltungsinstrument, aber ein zunehmend schwacher strategischer Kompass. Verwurzelt in der *Oikonomia*, der Sorge um den Haushalt, entwickelt diese Mission einen ökonomischen Rahmen, der sowohl philosophisch fundiert als auch praktisch überzeugend für Unternehmensführungen ist: aufbauend auf dem Doughnut-Modell, der Gemeinwohl-Ökonomie und commons-basierter Peer-Production, und mit einer Kartierung, wohin sich Wert verschiebt, wenn KI Output billig macht und Vertrauen, Fürsorge und menschliche Fähigkeit knapp werden.

→ Die vollständige Mission ist Teil unseres [Kompendiums](https://next.ieb.net/s/compendium): [Mission 2 lesen](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

### Mitmachen

* Neu hier? Starte mit [Erste Schritte](/start/first-steps) und lies die [Charta](/start/charter).
* Sag hallo in unserem [Chat](https://next-society.zulipchat.com).`,
};

export interface DocTranslation {
  title: string;
  markdown: string;
}

export const docTranslations: Record<string, DocTranslation> = {
  // ---------------------------------------------------------------------------
  // start
  // ---------------------------------------------------------------------------
  "start/first-steps": {
    title: "Erste Schritte",
    markdown: `Willkommen! Diese Seite bringt dich in rund 30 Minuten von neugierig zu mitwirkend. Arbeite sie von oben nach unten durch.

## 1. Orientieren (10 Minuten)

* Lies, worum es bei [Next Society](https://next.ieb.net/society) geht: Der Überblick über diese Sammlung erklärt die Initiative, das Kompendium, die Missionen und wie Inhalte wachsen.
* Überfliege den [Kompendium-Überblick](/compendium/compendium). Du musst nicht alles lesen: Pick dir die Fragen heraus, die dich ansprechen.
* Lies die [Charta](/start/charter): unsere Prinzipien, Rollen und wie Entscheidungen getroffen werden.

## 2. Beitreten (10 Minuten)

* **Beantrage einen Wiki-Zugang**, indem du eine kurze Nachricht über dich an team@next.ieb.net schreibst. Du bekommst eine Einladung per E-Mail. Das Wiki hat keine Passwörter: Du meldest dich über einen Link an, der an deine E-Mail-Adresse geschickt wird.
* **Vervollständige deine Mitgliederseite.** Jedes Mitglied bekommt eine persönliche Seite unter *Community → Members*. Füge deine Interessen und Missionen hinzu, was du oder deine Organisation anbietet, und wie man am besten mit dir arbeitet.
* **Tritt dem** [**Chat**](https://next-society.zulipchat.com) **bei** und stell dich kurz vor: wer du bist und was dich antreibt.

## 3. Deinen Platz finden (5 Minuten)

* Wähle die Mission, die deinen Interessen am nächsten kommt, und lies ihren Überblick: [Next.Education](https://next.ieb.net/s/education), [Next.Economy](https://next.ieb.net/s/economy) oder [Next.Democracy](https://next.ieb.net/s/democracy).
* Schau dir [Wege mitzumachen](/start/ways-to-contribute) an für Bereiche jenseits des Schreibens: Visuals, Anwendungen, Öffentlichkeitsarbeit, Partnerschaften.

## 4. Deinen ersten Beitrag leisten

Wähle **eins**:

* **Kommentiere** eine Seite, die du gelesen hast: eine Frage, eine Quelle, ein Gegenargument. Markiere Text und füge einen Kommentar hinzu.
* **Übernimm eine Aufgabe** ohne Owner aus [Tasks](https://next.ieb.net/s/society/doc/tasks-liiESuzP6L): erwähne dich selbst mit @ in der Aufgabenzeile.
* **Pflanze einen Keim im Dschungel:** Starte eine neue Seite mit einer Idee, einem Beispiel aus deiner Praxis oder einem ersten Playbook-Rezept.

[Mitmachen](/start/contributing) erklärt, wie du jeden dieser Schritte im Wiki umsetzt.`,
  },

  "start/charter": {
    title: "Charta",
    markdown: `*Version 0.3, November 2026. Vorgeschlagen von den Leads. Die Charta hält fest, wozu wir uns verpflichten; das* [*Handbuch*](https://next.ieb.net/s/8a40c16b-eff6-4117-aac8-b31a2bfb2294/doc/handbook-XOaaldgP4w) *beschreibt im Detail, wie wir zusammenarbeiten. Kommentiere diese Seite, um Änderungen vorzuschlagen; siehe „Diese Regeln ändern" unten.*

## 1. Prinzipien

Wir wollen an einem gemeinsamen Verständnis arbeiten, nicht an detaillierten Regeln. Alles, was wir tun, folgt vier Prinzipien:

* **Grober Konsens und funktionierender Code:** Wir bevorzugen breite Übereinstimmung und Lösungen, die in der Praxis funktionieren, gegenüber langen theoretischen Debatten oder vollständigem Konsens.
* **Verantwortung durch Beitrag:** Einfluss entsteht durch sichtbare, hochwertige Beiträge, nicht durch Titel oder traditionelle Hierarchien.
* **Subsidiarität:** Entscheidungen über Inhalte, Partnerschaften und Abläufe werden so lokal wie möglich getroffen, von den Menschen, die in diesem Bereich aktiv sind.
* **Transparenz von Grund auf:** Entwürfe, Diskussionen und Bearbeitungsverläufe sind offen. Wir bauen öffentlich, um Vertrauen zu verdienen.

## 2. Was wir bauen

Next Society entwickelt drei Dinge, die aufeinander aufbauen:

* **Theorie:** ein Fundament aus Wissenschaft, humanistischer Philosophie und Ethik. Teil 1 des [Kompendiums](https://next.ieb.net/s/compendium).
* **Missionen:** ergebnisorientierte Herausforderungen, die die Transformation organisieren: Bildung, Wirtschaft, Demokratie und Forschung.
* **Playbooks:** praktisches, offenes Wissen, um an den Missionen zu arbeiten. Gemeinschaftlich erarbeitete „Rezepte", zum Beispiel: *Wie fange ich ein Gespräch über die Transformation in der Organisation an, für die ich arbeite?* oder *Wie finde ich eine Organisation, mit der ich arbeiten kann, wenn meine aktuelle Arbeit in der heutigen Wirtschaft feststeckt?*

## 3. Wie Inhalte wachsen: Dschungel, Garten, Park

Um neue Ideen willkommen zu heißen, ohne das gemeinsame Narrativ zu verwässern, hat jede Seite einen Reifegrad:

| Stufe | Was es ist | Wie eine Seite dorthin kommt |
|:------|:-----------|:------------------------------|
| **Dschungel** | der wilde, offene Raum für neue Fragen, Ideen, Experimente und frühe Playbook-Rezepte | Jedes Mitglied kann eine Seite anlegen. Keine Freigabe nötig; offen zur Diskussion und Bearbeitung für alle. |
| **Garten** | gepflegter Inhalt einer Mission oder eines Bereichs, aktiv überprüft, verfeinert und mit dem größeren Bild verbunden | Wenn eine Dschungel-Seite groben Konsens zeigt (Interesse und praktischer Wert), übernimmt sie ein Lead der Mission oder des Bereichs. |
| **Park** | der kuratierte Kern: das Kompendium und ausgereifte Playbooks. Unser gemeinsames Weltbild, stabil und zitierfähig | Wenn die Leads aller betroffenen Missionen und Bereiche zustimmen, oder wenn niemand innerhalb von zehn Werktagen widerspricht, nachdem es im monatlichen Leads-Treffen angekündigt wurde. Die Prüfung achtet auf Sorgfalt, Kohärenz mit dem Narrativ und Klarheit. |

Jede Seite zeigt oben ihre Stufe: \`Owner: @name · Status: Jungle | Garden | Park · Reviewed: YYYY-MM-DD\`. Alle Stufen sind öffentlich.

## 4. Rollen

Jede Person und jede Organisation kann mitmachen. Wir arbeiten mit fünf Rollen:

| Rolle | Was du tust | Wo es im Wiki sichtbar wird |
|:------|:-------------|:-----------------------------|
| **Contributor** | Ideen, Bearbeitungen, Quellen, Visuals oder Kontakte einbringen. Kommentieren, Dschungel-Seiten anlegen, Aufgaben übernehmen. | Jedes Mitglied, genannt auf seiner Mitgliederseite und im Seitenverlauf |
| **Co-Author** | Verantwortung für bestimmte Seiten übernehmen: Vorschläge prüfen, sie lesbar und aktuell halten. | „Owner" im Seitenkopf |
| **Mission Lead** | Eine Mission verantworten: ihre Richtung festlegen, ihre Finanzierung und Partner organisieren, ihr Narrativ formen, Mitwirkende einladen und unterstützen, Verantwortung verteilen, Seiten in den Garten übernehmen und gemeinsam über den Park entscheiden. | Gelistet auf der About-Seite der Mission |
| **Area Lead** | Dasselbe für einen übergreifenden Bereich, der allen Missionen dient, etwa Tech. | Gelistet auf der Überblicksseite des Bereichs |
| **Partner** | Eine Organisation, die die Initiative mit Reichweite, Räumen oder Ressourcen unterstützt. | [Wege mitzumachen](/start/ways-to-contribute) |

Mission Leads und Area Leads zusammen sind die **Leads**.

**Regel der Zwei:** Jede Seite und jede Mission oder jeder Bereich hat genau zwei verantwortliche Personen: Co-Authors für Seiten, Leads für Missionen und Bereiche. Nicht eine, nicht drei: Zwei geben klare Verantwortung und decken sich gegenseitig ab.

**Nachfolge:** Wenn du deine Rolle abgeben willst, hilf mit, deine Nachfolge zu finden. Bis eine Mission oder ein Bereich ihren zweiten Lead hat, übernimmt Max Senges die Rolle als Interims-Lead.

**Mit dem Wachstum:** Wenn Missionen größer werden, können Mission Leads **Co-Leads** für Themen oder Arbeitsgruppen innerhalb ihrer Mission ernennen, und eine kleine **Steering Group** kann die Entscheidungen übernehmen, die NEXT als Ganzes betreffen. Das [Handbuch](https://next.ieb.net/s/8a40c16b-eff6-4117-aac8-b31a2bfb2294/doc/handbook-XOaaldgP4w) beschreibt beide Rollen und wann wir sie einführen.

**Dein Profil:** Deine Mitgliederseite unter *Community → Members* ist dein Profil: Interessen und Missionen, was du oder deine Organisation anbietet, wie man mit dir arbeitet. Angebote können offen diskutiert werden, damit Reputation aus echten Beiträgen wächst.

## 5. Wie wir entscheiden

* **Erst lokal:** Co-Authors entscheiden über ihre Seiten, Leads über ihre Mission oder ihren Bereich.
* **Monatliches Leads-Treffen:** Alle Leads treffen sich einmal im Monat. Sie klären Fragen über Missionen und Bereiche hinweg, entscheiden, was in den Park wandert, passen an, wie wir arbeiten, wenn praktische Reibung es erfordert, und heißen neue Leads willkommen. Regeln werden nur ergänzt oder geändert, wenn echte Probleme es verlangen.
* **Diese Regeln ändern:** Änderungen an der Charta oder am Handbuch werden offen vorgeschlagen und zehn Werktage lang zur Kommentierung freigegeben. Das monatliche Leads-Treffen entscheidet dann im Konsent: Eine Änderung geht durch, wenn niemand einen wohlbegründeten Einwand hat. Gibt es innerhalb von zwei Treffen keinen Konsent, entscheidet eine Zweidrittelmehrheit der Leads.

Wie wir im Detail entscheiden, einschließlich alltäglicher, dringender und wichtiger Entscheidungen und wie Einwände funktionieren, ist im [Handbuch](https://next.ieb.net/s/8a40c16b-eff6-4117-aac8-b31a2bfb2294/doc/handbook-XOaaldgP4w) beschrieben.`,
  },

  "start/contributing": {
    title: "Mitmachen",
    markdown: `Wie man in diesem Wiki praktisch arbeitet. Für Prinzipien und Rollen siehe die [Charta](/start/charter).

## Bevor du anfängst

* **Kleine Schritte:** eine Idee oder eine Verbesserung pro Änderung. Kleine Änderungen sind leicht zu prüfen und darauf aufzubauen.
* **Frag den Owner:** Seiten im Garten und im Park haben Owner, oben angezeigt. Für mehr als eine schnelle Korrektur kommentiere zuerst oder kontaktiere sie.
* **Größere Themen:** Starte sie als neue Seite im Dschungel und teile den Link im Chat.

## Kommentieren

Markiere beliebigen Text und füge einen Kommentar hinzu, oder nutze das Kommentarfeld am Ende einer Seite. Erwähne Personen mit @, damit sie benachrichtigt werden. Kommentare sind der Hauptweg, um Änderungen an Garten- und Park-Seiten vorzuschlagen.

## Bearbeiten

* **Dschungel-Seiten:** frei bearbeiten. Sie gehören allen.
* **Garten- und Park-Seiten:** Tippfehler und defekte Links direkt korrigieren. Für inhaltliche Änderungen zuerst kommentieren, damit der Owner sie einarbeiten kann.
* Jede Änderung bleibt im Seitenverlauf erhalten, sodass nichts verloren geht.

## Eine Seite erstellen


1. Öffne die Mission, die zu deinem Thema passt, und erstelle dort eine neue Seite (oder eine Unterseite einer verwandten Seite).
2. Füge den Seitenkopf in der ersten Zeile ein: \`Owner: @du · Status: Jungle · Reviewed: YYYY-MM-DD\`.
3. Lass sie als unveröffentlichten Entwurf, bis sie bereit ist, gesehen zu werden. Veröffentlichte Seiten sind öffentlich.

## Aufgaben

Jeder Checklistenpunkt ist eine Aufgabe. Schreibe sie als \`Aufgabe · @person · fällig YYYY-MM-DD\` und sie erscheint im Überblick aller Aufgaben und auf der Mitgliederseite der Person. Details am Ende von [Tasks](https://next.ieb.net/s/society/doc/tasks-liiESuzP6L).

## Schreibstil

* **Englisch**, klar und prägnant. Fragen als Seitentitel funktionieren gut: Sie laden Leser:innen ein.
* **Quellen zitieren** im Text als (Autor, Jahr) und den vollständigen Verweis zu den [Quellen](/compendium/references) hinzufügen.
* **Bilder:** nur eigene oder offen lizenzierte, mit der Quelle in der Bildunterschrift.

## Wie Inhalte wachsen

Seiten reifen vom **Dschungel** (offen, jede:r kann anlegen und bearbeiten) über den **Garten** (übernommen und gepflegt von den Leads einer Mission oder eines Bereichs) zum **Park** (der kuratierte Kern nach Prüfung durch die betroffenen Leads). Die [Charta](/start/charter) erklärt die Stufen.`,
  },

  "start/ways-to-contribute": {
    title: "Wege mitzumachen",
    markdown: `Next Society ist kein Text zum Konsumieren, sondern eine Bewegung von Praktiker:innen, die in ihren Organisationen und Communitys bereits anders arbeiten, führen und entscheiden. Es gibt mehr zu tun als zu schreiben. Finde den Bereich, der zu dir passt, und sag dann im [Chat](https://next-society.zulipchat.com) hallo oder übernimm eine passende Aufgabe aus [Tasks](https://next.ieb.net/s/society/doc/tasks-liiESuzP6L).

## Missionen und Playbooks

Entwickle die Inhalte einer Mission, teile Beispiele aus deiner Praxis oder schreibe ein Playbook-Rezept. Starte im Dschungel; die Mission Leads helfen beim Wachsen. → [Next.Education](https://next.ieb.net/s/education), [Next.Economy](https://next.ieb.net/s/economy), [Next.Democracy](https://next.ieb.net/s/democracy)

## Ableitungen und Anwendungen

Verwandle das Kompendium in Slides, Case Studies, Workshop-Formate, Keynotes und Briefings. CEOs, Politikgestaltende und Zivilgesellschaft brauchen jeweils ihr eigenes Format. Wenn du eine dieser Zielgruppen kennst, hilf mit, die Kernideen in ihre Sprache zu übersetzen.

## Illustration und visuelle Sprache

Die Ideen brauchen Bilder, die sie greifbar und menschlich machen, jenseits generischer Tech-Ästhetik. Illustrator:innen, Designer:innen und visuelle Denker:innen sind eingeladen, eine visuelle Welt für Next Society zu entwickeln. Starte mit [Brand & Design](https://next.ieb.net/s/8a40c16b-eff6-4117-aac8-b31a2bfb2294/doc/brand-design-dHpttFhrm6) und den dort gelisteten offenen Fragen.

## Open-Source-KI-Toolkit

Wir nutzen ein KI-Toolkit mit Markenbuch, Assets und Skills, um Ableitungen und Illustrationen zu erstellen. Es braucht derzeit kostenpflichtige Accounts; wir bauen eine Open-Source-Version für die lokale Nutzung. Hilfe bei Entwicklung und Tests ist willkommen.

## Angebote und gemeinsame Umsetzung

Viele von uns beraten, trainieren oder unterstützen Organisationen. Teile deine Angebote und Referenzprojekte auf deiner Mitgliederseite und tu dich mit anderen zusammen, um Organisationen in ihrem Übergang zu unterstützen, ohne deine eigene Praxis aufzugeben.

## Presse und Reichweite

Bring Medienkontakte ein, platziere Gastbeiträge, kuratiere Podcasts und bring unsere Ideen in aktuelle Debatten.

## Kollektives Handeln und Politik

Öffne Türen zu Verbänden, Stiftungen, Akademien und Politik: bereite Anhörungen vor, unterzeichne gemeinsam Stellungnahmen und bring die Missionen an die Orte, an denen über die Zukunft entschieden wird.

## Partner

Organisationen können Next Society mit Reichweite, Räumen oder Ressourcen unterstützen und als Partner sichtbar werden. Wenn du Partner werden oder einen empfehlen willst, kontaktiere [Max Senges](https://next.ieb.net/doc/max-senges-dl7OqBs3E0).`,
  },

  // Site-chrome pages mirrored into the wiki for parity (see wiki-write.mjs
  // and the project notes, #31) — real documents, not auto-generated from an
  // English source, but translated here the same way as everything else.
  "start/about-us": {
    title: "Über uns",
    markdown: `## Was das ist

Next. Society ist ein gemeinschaftliches Manifest statt der Argumentation einer einzelnen Person. Es bringt Forschende und Praktiker:innen zusammen, die ihre Organisationen bereits führen, ihre Kund:innen beraten und ihre Communitys rund um Gedeihen statt reiner Ausbeutung aufbauen, und bündelt diese verstreute Praxis in einem gemeinsamen, lebendigen Werk: einem Kompendium und drei gesellschaftlichen Missionen — Next.Education, Next.Economy und Next.Democracy — jede mit ihrem eigenen Raum, um Ideen in Praxis zu übersetzen.

## Wie es entsteht

Die Arbeit wird gemeinschaftlich in einem offenen Wiki geschrieben. Beiträge werden offen vorgeschlagen, diskutiert und übernommen, sodass sie wächst, ohne dass eine Stimme oder frühere Überlegungen verloren gehen. Das Ergebnis gleicht eher einem gepflegten Garten als einer fertigen Veröffentlichung: Es verändert sich fortlaufend, während mehr Praktiker:innen ihre Erfahrung einbringen.

## Wie du mitmachst

Es gibt eine Rolle in der Größe dessen, was du geben kannst. Manche tragen gelegentlich zu einem einzelnen Thema bei, das sie gut kennen. Manche schreiben mit und übernehmen Verantwortung für eine Seite. Organisationen schließen sich als Partner an und bringen ihre Praxis, ihre Reichweite und ihre Referenzarbeit ein. Lesen steht allen offen. Kommentieren erfordert ein kostenloses Konto. Mitschreiben und Partnerschaft beginnen mit einer kurzen Registrierung, damit wir uns kurz begrüßen können, bevor wir den Zugang öffnen.

## Das größere Bild

Next. Society ist um ein Kompendium herum organisiert — den gemeinsamen Grundlagentext — und vier gesellschaftliche Missionen, die seine Ideen in Praxis umsetzen: Next.Education, Next.Economy, Next.Democracy und Next.Research (in Vorbereitung). Playbooks wachsen aus jeder Mission heraus als praktische, offene Anleitungen für Organisationen und Communitys, die bereit sind zu handeln. Hier ist die Arbeit am lebendigsten, und hier ist der klarste Ausgangspunkt.`,
  },
  "start/press-kit": {
    title: "Presse",
    markdown: `## In einem Satz

Next. Society ist ein lebendiges, von Praktiker:innen getragenes Manifest dafür, Bildung, Wirtschaft und Demokratie auf menschliches Gedeihen auszurichten.

## Kurzbeschreibung

Next. Society ist ein gemeinschaftliches, offenes Manifest, geschrieben von Forschenden, Praktiker:innen und Organisationen, die ihre Arbeit bereits auf Gedeihen statt Ausbeutung ausrichten. Es bündelt verstreute Praxis in einem gemeinsamen Kompendium und drei gesellschaftlichen Missionen — Bildung, Wirtschaft und Demokratie —, die offen in einem öffentlichen Wiki entstehen.

## Langbeschreibung

Next. Society ist ein lebendiges Manifest und eine wachsende Bewegung. Statt von einer einzelnen Stimme verfasst zu sein, entsteht sie gemeinschaftlich durch Forschende und Praktiker:innen, die bereits Organisationen führen, Kund:innen beraten und Communitys rund um eine andere Vorstellung von Wert anführen — eine, die in den Mittelpunkt stellt, was Menschen und den Planeten gedeihen lässt. Die Arbeit hat zwei Ebenen. Das Kompendium legt das Denken dar: Teil 1 setzt die Philosophie, Teil 2 beschreibt vier gesellschaftliche Missionen, Teil 3 sammelt die Playbooks, die aus der Praxis gereift sind. Next.Education, Next.Economy und Next.Democracy sind die Orte, an denen dieses Denken zur Praxis wird, jede mit eigenem Raum, Co-Leads und offenen Aufgaben. All das entsteht offen, in einem öffentlichen Wiki, das alle lesen können und an dem Mitwirkende und Partner mitschreiben.

## Wichtige Fakten

* Next. Society ist ein gemeinschaftliches Manifest und eine Bewegung, kein Unternehmen und keine Veröffentlichung einer einzelnen Person.
* Es entsteht gemeinschaftlich in einem offenen Wiki unter next.ieb.net.
* Lesen steht allen offen, Kommentieren erfordert ein kostenloses Konto, und Mitschreiben oder Partnerschaft beginnt mit einer kurzen Registrierung.
* Das Projekt startet auf Englisch und Deutsch.

## Pressematerial

Das Logo und die Markenelemente stehen als gebündelter Download auf der Pressewebseite bereit. Bitte halte das Logo frei von anderen Marken und verändere weder seine Proportionen noch seine Farbe.

## Pressekontakt

[Name bestätigen], [E-Mail bestätigen]`,
  },

  // ---------------------------------------------------------------------------
  // education / democracy / economy — About/Playbooks/Outputs are the same
  // template across all three missions, only the mission number, link and
  // sub-brand name differ.
  // ---------------------------------------------------------------------------
  "education/about": {
    title: "About",
    markdown: `**Mission 1:** *Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft“ der Gesellschaft?*

Diese Seite ist der Einstiegspunkt zu Next.Education. Die vollständige Mission ist im Kompendium beschrieben: [Mission 1 lesen](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society).

## Mission Leads

Zwei Mission Leads betreuen diese Mission gemeinsam (Regel der Zwei, siehe die [Charta](/start/charter)). Noch zu benennen.

## Aktueller Fokus

Woran die Mission gerade arbeitet. Von den Mission Leads festzulegen.

## Wie dieser Bereich organisiert ist

* **Tasks:** offene Aufgaben der Mission.
* **Meetings:** Protokolle und Entscheidungen unserer gemeinsamen Arbeit.
* **Jungle:** Ideen, Entwürfe und offene Fragen. Jede:r kann eine Seite hinzufügen.
* **Playbooks:** praktische Anleitungen aus unserer Praxis, wachsend vom Dschungel zum Garten.
* **Outputs:** fertige Arbeiten wie Slides, Briefings, Workshop-Formate und Veranstaltungen.

## Mitmachen

Neu hier? Starte mit [Erste Schritte](/start/first-steps), kommentiere eine beliebige Seite, übernimm eine offene Aufgabe oder sag im [Chat](https://next-society.zulipchat.com) hallo.`,
  },
  "education/playbooks": {
    title: "Playbooks",
    markdown: `Praktische Anleitungen für Organisationen und Communitys, aus der Praxis unserer Mitglieder entwickelt. Jedes Playbook ist eine Unterseite, als Frage betitelt, mit konkreten Schritten und Beispielen aus der Praxis.

* Neue Playbooks starten mit **Status: Jungle** und sind offen für alle zur Verbesserung.
* Die Mission Leads befördern ein Playbook in den **Garten**, sobald es erprobt und stimmig ist.
* Ausgereifte Playbooks sind in [Kompendium Teil 3](/compendium/part-3-playbooks) gelistet.`,
  },
  "education/outputs": {
    title: "Outputs",
    markdown: `Fertige Arbeiten aus der Mission: Slides, Briefings, Case Studies, Workshop-Formate, Vorträge und Veranstaltungen. Eine Unterseite pro Output mit Datum, Zielgruppe, Autor:innen und einem Link zur Datei.`,
  },

  "democracy/about": {
    title: "About",
    markdown: `**Mission 3:** *Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*

Diese Seite ist der Einstiegspunkt zu Next.Democracy. Die vollständige Mission ist im Kompendium beschrieben: [Mission 3 lesen](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium).

## Mission Leads

Zwei Mission Leads betreuen diese Mission gemeinsam (Regel der Zwei, siehe die [Charta](/start/charter)). Noch zu benennen.

## Aktueller Fokus

Woran die Mission gerade arbeitet. Von den Mission Leads festzulegen.

## Wie dieser Bereich organisiert ist

* **Tasks:** offene Aufgaben der Mission.
* **Meetings:** Protokolle und Entscheidungen unserer gemeinsamen Arbeit.
* **Jungle:** Ideen, Entwürfe und offene Fragen. Jede:r kann eine Seite hinzufügen.
* **Playbooks:** praktische Anleitungen aus unserer Praxis, wachsend vom Dschungel zum Garten.
* **Outputs:** fertige Arbeiten wie Slides, Briefings, Workshop-Formate und Veranstaltungen.

## Mitmachen

Neu hier? Starte mit [Erste Schritte](/start/first-steps), kommentiere eine beliebige Seite, übernimm eine offene Aufgabe oder sag im [Chat](https://next-society.zulipchat.com) hallo.`,
  },
  "democracy/playbooks": {
    title: "Playbooks",
    markdown: `Praktische Anleitungen für Organisationen und Communitys, aus der Praxis unserer Mitglieder entwickelt. Jedes Playbook ist eine Unterseite, als Frage betitelt, mit konkreten Schritten und Beispielen aus der Praxis.

* Neue Playbooks starten mit **Status: Jungle** und sind offen für alle zur Verbesserung.
* Die Mission Leads befördern ein Playbook in den **Garten**, sobald es erprobt und stimmig ist.
* Ausgereifte Playbooks sind in [Kompendium Teil 3](/compendium/part-3-playbooks) gelistet.`,
  },
  "democracy/outputs": {
    title: "Outputs",
    markdown: `Fertige Arbeiten aus der Mission: Slides, Briefings, Case Studies, Workshop-Formate, Vorträge und Veranstaltungen. Eine Unterseite pro Output mit Datum, Zielgruppe, Autor:innen und einem Link zur Datei.`,
  },

  "economy/about": {
    title: "About",
    markdown: `**Mission 2:** *Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*

Diese Seite ist der Einstiegspunkt zu Next.Economy. Die vollständige Mission ist im Kompendium beschrieben: [Mission 2 lesen](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp).

## Mission Leads

Zwei Mission Leads betreuen diese Mission gemeinsam (Regel der Zwei, siehe die [Charta](/start/charter)). Noch zu benennen.

## Aktueller Fokus

Woran die Mission gerade arbeitet. Von den Mission Leads festzulegen.

## Wie dieser Bereich organisiert ist

* **Tasks:** offene Aufgaben der Mission.
* **Meetings:** Protokolle und Entscheidungen unserer gemeinsamen Arbeit.
* **Jungle:** Ideen, Entwürfe und offene Fragen. Jede:r kann eine Seite hinzufügen.
* **Playbooks:** praktische Anleitungen aus unserer Praxis, wachsend vom Dschungel zum Garten.
* **Outputs:** fertige Arbeiten wie Slides, Briefings, Workshop-Formate und Veranstaltungen.

## Mitmachen

Neu hier? Starte mit [Erste Schritte](/start/first-steps), kommentiere eine beliebige Seite, übernimm eine offene Aufgabe oder sag im [Chat](https://next-society.zulipchat.com) hallo.`,
  },
  "economy/playbooks": {
    title: "Playbooks",
    markdown: `Praktische Anleitungen für Organisationen und Communitys, aus der Praxis unserer Mitglieder entwickelt. Jedes Playbook ist eine Unterseite, als Frage betitelt, mit konkreten Schritten und Beispielen aus der Praxis.

* Neue Playbooks starten mit **Status: Jungle** und sind offen für alle zur Verbesserung.
* Die Mission Leads befördern ein Playbook in den **Garten**, sobald es erprobt und stimmig ist.
* Ausgereifte Playbooks sind in [Kompendium Teil 3](/compendium/part-3-playbooks) gelistet.`,
  },
  "economy/outputs": {
    title: "Outputs",
    markdown: `Fertige Arbeiten aus der Mission: Slides, Briefings, Case Studies, Workshop-Formate, Vorträge und Veranstaltungen. Eine Unterseite pro Output mit Datum, Zielgruppe, Autor:innen und einem Link zur Datei.`,
  },

  // ---------------------------------------------------------------------------
  // compendium (18 documents: the overview, Parts 1-3, every question page,
  // the four missions, and the bibliography — title translated, citations kept
  // in their original language since a citation is not prose to translate)
  // ---------------------------------------------------------------------------
  "compendium/compendium": {
    title: "Kompendium",
    markdown: `# Die Alchemie des Next Societal Operating System

## *Eine Einladung, gemeinsam einen Bauplan für menschliches Gedeihen im Zeitalter der KI zu entwickeln — durch Multistakeholder-Missionen & Playbooks in Bildung, Wirtschaft & Demokratie*

 ![](/assets/wiki/bafd74edcfcf4cb4.png)


# Abstract

Das Next Societal Operating System ist nicht von technologischem Determinismus geprägt. Es ist ein humanistisches Unterfangen über die Entfaltung menschlichen Potenzials hin zu einer wünschenswerten Zukunft. Die jüngsten und extrapolierten Fortschritte in der KI erweitern die Menge des für Menschen Machbaren schneller, als unsere privaten, organisationalen und gesellschaftlichen Institutionen es aufnehmen können. Das Risiko ist der Oblomov-Effekt: die langsame Preisgabe unserer menschlichen Handlungsfähigkeit durch Bequemlichkeit. Dieser Ansatz plädiert für eine bewusste Neugestaltung unseres gesellschaftlichen Betriebssystems (SOS), vorgeschlagen in drei ineinandergreifenden Ebenen. Teil Eins legt das theoretische Fundament: Augmentation statt Automatisierung, Menschen als Akteure statt Ressourcen und ein realistisch-utopischer Nordstern für den Übergang. Teil Zwei entwickelt vier Mazzucato-artige gesellschaftliche Missionen, die den Weg von der heutigen sozioökonomischen Ordnung zur Next Education, Next Economy und Next Democratic Governance strukturieren. Teil Drei bietet Transformations-Playbooks; also konkrete Werkzeuge für Einzelpersonen und Organisationen, die den Wandel anführen statt ihm hinterherlaufen wollen.

***Schlagworte****: Next Economy, Societal Operating System, Augmentation, Oblomov-Effekt, Entfaltung menschlichen Potenzials, Capability Approach, Mission Economy, Transformation Stack, Oikonomia, Plurality, Realistischer Utopismus, Unternehmerisches Mindset.*

## **Wer hat begonnen, das Next Societal Operating System zu entwickeln?**

*Das Next Societal Operating System begann als offene, selbstorganisierte Zusammenarbeit von Forschenden und Praktiker:innen, die die Überzeugung teilen, dass KI genutzt werden kann, um menschliches Potenzial zu entfalten, und bewusst darauf ausgerichtet werden sollte, menschliches Gedeihen zu fördern. Wir möchten diese Zukunft lieber mitgestalten, als abzuwarten, welche eintritt. Mitwirkende schreiben in persönlicher Eigenschaft; die hier geäußerten Ansichten spiegeln nicht notwendigerweise die ihrer Institutionen wider.*

* *Max Senges — Universität der Künste Berlin, Institute of Electronic Business; Rulemapping*
* *Julia Thomas — Universität Basel; Rulemapping*
* *Monika Ilves — Institute of Electronic Business*
* *Kai Schächtele — Mehr Demokratie*
* *Manuel Dolderer — CODE University; Universität Witten/Herdecke*
* *Ahmet Acar — Attain Solutions*
* *Johannes Kleske - johanneskleske.com*
* *Svenja Rüger — The Value Web*
* *Lara Buschmann — larabuschmann.de*

*Wir danken den vielen Peer-Reviewer:innen, die in der Weiterentwicklung unter* [*www.nexteconomy.net*](https://www.nexteconomy.net) *sichtbar werden.*


\
# **Inhalt**

[**Welche Theorie & Philosophie steht hinter dem Next Societal Operating System?**](/compendium/part-1-leitmotif)

[Warum sollten wir uns im Zeitalter der KI vor einem „Oblomov-Effekt" sorgen?](/compendium/why-should-we-worry-about-an-oblomov-effect-in-the-age-of-ai)

[Wie kann eine wünschenswerte Zukunft eine Wirtschaft verändern?](/compendium/how-can-a-desirable-future-change-an-economy)

[Was stimmt nicht mit der heutigen Wirtschaft, und warum korrigiert sie sich nicht selbst?](/compendium/what-is-wrong-with-todays-economy-and-why-isnt-it-self-correcting)

[Wozu sind Volkswirtschaften eigentlich da?](/compendium/what-are-economies-actually-for)

[Wie sollte sich Technologie zur menschlichen Intelligenz verhalten?](/compendium/how-should-technology-relate-to-human-intelligence)

[Was kann KI nicht leisten, und warum ist das wichtig?](/compendium/what-can-ai-not-do-and-why-does-that-matter)

[Welches Mindset brauchen Menschen, um neben KI zu gedeihen?](/compendium/what-mindset-do-humans-need-to-thrive-alongside-ai)

[Was macht das Next Society Operating System zu einer Bewegung statt zu Forschung?](/compendium/what-makes-the-next-society-operating-system-a-movement-rather-than-research)

[**Wie können wir unsere sozioökonomische Ordnung transformieren?**](/compendium/part-2-missions)

[Welche Gestaltungsprinzipien halten das Next Societal Operating System zusammen?](/compendium/what-design-principles-hold-the-next-societal-operating-system-together)

[Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

[Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

[Mission 3 — Wie erneuern wir Demokratie und Governance?](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium)

[Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?](/compendium/mission-4-how-should-research-co-evolve-with-ai)

[**Wie kann ich die Organisation oder Community transformieren, in der ich arbeite?**](/compendium/part-3-playbooks)

[Warum ist menschliches Gedeihen ein Wettbewerbsvorteil und kein karitatives Add-on?](https://next.ieb.net/s/compendium/doc/why-is-human-flourishing-a-competitive-advantage-not-a-charitable-add-on-xtZZGwJuZw)

[Wie übersetzt sich „Gedeihen" in Unternehmenskennzahlen?](https://next.ieb.net/s/compendium/doc/how-does-flourishing-translate-into-business-metrics-4H63nsgFjf)

[Welchen Widerstand sollte ich erwarten, und wie begegne ich ihm?](https://next.ieb.net/s/compendium/doc/what-resistance-should-i-expect-and-how-do-i-address-it-kHdzYOGQwk)

[Was sind die fünf Ebenen des Transformation Stack?](https://next.ieb.net/s/compendium/doc/what-are-the-five-layers-of-the-transformation-stack-AgsZaa7bSI)

[Welcher Transformations-Archetyp passt zu meiner Organisation?](https://next.ieb.net/s/compendium/doc/which-transition-archetype-fits-my-organisation-In9QshIJbm)

[Wo fange ich in den ersten 90 Tagen an? (Das Entry-Protokoll)](https://next.ieb.net/s/compendium/doc/where-do-i-start-in-the-first-90-days-the-entry-protocol-qeQiCvHgbh)

[Was passiert, wenn wir das wirklich tun? Freiheit in Schöpfung verwandeln](https://next.ieb.net/s/compendium/doc/what-happens-if-we-actually-do-this-turning-freedom-into-creation-GUxsIyoAmA)

[Wie kann ich mit der Next-Economy-Expert:innen-Community arbeiten?](https://next.ieb.net/s/compendium/doc/how-can-i-work-with-the-next-economy-expert-community-Qf2SJUReYT)

[**Quellen**](/compendium/references)


\
**Über dieses Kompendium**

**Wer finanziert die Entwicklung des Next Societal Operating System?**

*Es ist ein selbstmotiviertes Forschungs- und Entwicklungsvorhaben, beheimatet am Institute of Electronic Business der Universität der Künste Berlin. Es gibt keinen externen Auftraggeber und keinen kommerziellen Geldgeber, der die Arbeit steuert; der größte Teil wird von Mitwirkenden in ihrer eigenen Zeit geleistet. Wir sind offen für die Zusammenarbeit mit allen Stakeholdern und würden Unterstützung — in Form von Sachleistungen oder finanziell — herzlich begrüßen, um die Arbeit zu vertiefen und zu verbreitern.*

### Wie liest man dieses Kompendium?

Das Narrativ ist um drei Hauptfragen organisiert. Jede Frage wird über eine Reihe kleinerer Unterfragen beantwortet, und jede Unterfrage endet mit 2–4 weiterführenden Fragen, zu denen man als Nächstes springen kann. Linear lesen, die Fragen lesen, die ins Auge fallen, oder den Text wie ein Abenteuerbuch behandeln.

### Warum eine wünschenswerte Zukunft entwerfen statt die Gegenwart zu kritisieren?

Dieses Kompendium ist keine Kritik des Status quo. Davon gibt es genug. Stattdessen entwickeln wir einen Nordstern für eine wünschenswerte Form von Wirtschaft — eine, die sich sowohl an Progressive als auch an Konservative richtet. Unser Ansatz stellt keine Forderungen. Er ist eine verlockende Einladung. Jede Person, jede Organisation kann morgen beginnen.

Die Kritiken selbst — am digitalen Kapitalismus (Zuboff, 2019), an Plattform-Extraktion und an den Schwierigkeiten rund um die Maximierung monetärer Gewinne — sind unserer Ansicht nach weitgehend etabliert. Wir verwenden unsere Energie stattdessen darauf, wünschenswerte Richtungen zu benennen, die konkret genug sind, um darauf hinzuarbeiten, weil eine Gesellschaft, die sich eine bessere Zukunft lebendig vorstellen kann, sie mit weit größerer Wahrscheinlichkeit auch baut (Polak, 1955).

### Wie ist dieses Weltbild entstanden, und wie kannst du beitragen?

Die Next Economy entsteht nicht an einem einzelnen Schreibtisch. Sie entsteht als offenes Wissen, gemeinschaftlich entwickelt in einem Wikipedia-artigen Prozess der Peer-Production (Benkler, 2006; Weyl & Tang, 2023), mit dem ausdrücklichen Ziel, ein kohärentes Weltbild (Weltanschauung) für unser Zusammenleben und Gedeihen mit KI zu komponieren, statt eine lose Anthologie von Meinungen.

Um dieses Weltbild kohärent zu halten, während viele Hände daran mitwirken, nutzen wir KI, um bei der Redaktion aller Materialien zu helfen — Tonalität zu harmonisieren, Querverweise zu pflegen und Argumente und Belege zu prüfen. KI unterstützt; sie entscheidet nicht. Der oder die Owner jedes Abschnitts bleibt für dessen Inhalt verantwortlich, im Einklang mit dem Human-in-Command-Prinzip, für das dieses Kompendium plädiert. Jede:r ist eingeladen, beizutragen: Lies unsere Charta für Zusammenarbeit und Governance, erstelle dein Contributor-Profil und beginne mit einem Kommentar zu den Materialien.`,
  },
  "compendium/part-1-leitmotif": {
    title: "Teil 1: Leitmotiv",
    markdown: `Teil Eins legt das theoretische und philosophische Fundament des sozioökonomischen Leitmotivs. Er beginnt mit einer Diagnose: KI erweitert, was Menschen tun können, schneller, als unsere Institutionen es aufnehmen können, und das zentrale Risiko ist nicht die Herrschaft der Maschinen, sondern die stille Preisgabe von Handlungsfähigkeit durch Bequemlichkeit — das, was wir den Oblomov-Effekt nennen. Von dort aus fragt er, wozu eine Wirtschaft eigentlich da ist, warum sich das gegenwärtige System nicht selbst korrigiert und wie sich Technologie zur menschlichen Intelligenz verhalten sollte: als Verstärker des Urteilsvermögens, nicht als dessen Ersatz.

Er untersucht dann, was KI nicht kann — initiieren, Verantwortung tragen, etwas wirklich Neues beginnen — und das Mindset, das wir deshalb kultivieren sollten. Teil Eins schließt mit dem Argument, dass das Next Societal Operating System am besten nicht als eine zu beschließende Politik, sondern als eine beizutretende Bewegung zu verstehen ist. Der rote Faden ist ein bedingter Optimismus: KI kann menschliche Freiheit und Fähigkeiten erweitern, aber nur, wenn wir unsere Institutionen bewusst neu gestalten und ihre Verbreitung steuern, statt die gegenwärtige Dynamik einfach geschehen zu lassen.

**WOHIN ALS NÄCHSTES**

**→** [*Warum sollten wir uns im Zeitalter der KI vor einem „Oblomov-Effekt" sorgen?*](/compendium/why-should-we-worry-about-an-oblomov-effect-in-the-age-of-ai)

**→** [*Was kann KI nicht leisten, und warum ist das wichtig?*](/compendium/what-can-ai-not-do-and-why-does-that-matter)

**→** [*Welches Mindset brauchen Menschen, um neben KI zu gedeihen?*](/compendium/what-mindset-do-humans-need-to-thrive-alongside-ai)

**→** [*Was macht die Next Economy zu einer Bewegung statt zu einer Politik?*](/compendium/what-makes-the-next-society-operating-system-a-movement-rather-than-research)`,
  },
  "compendium/why-should-we-worry-about-an-oblomov-effect-in-the-age-of-ai": {
    title: "Warum sollten wir uns im Zeitalter der KI vor einem \"Oblomov-Effekt\" sorgen?",
    markdown: `![](/assets/wiki/d17e846566782d80.jpg)

Am Anfang von Gontscharows *Oblomow* (1859) gibt es eine Szene, die sich 2026 unangenehm vertraut anfühlen sollte. Ilja Iljitsch Oblomow, ein fähiger, gebildeter russischer Adliger, liegt in seinem berühmten orientalischen Morgenmantel auf dem Sofa. Nicht weil er krank ist, nicht weil er böswillig ist, nicht einmal, weil er einfach faul ist. Im Bett zu liegen ist, wie der Erzähler es ausdrückt, sein „Normalzustand" geworden. Jede gewöhnliche Aufgabe — einen Brief an seinen Gutsverwalter schreiben, sich um sein Anwesen kümmern, alte Freunde treffen — stellt sich ihm als unüberwindlicher Berg dar. Also liegt er still, umgeben von prächtigen Tagträumen einer Zukunft, die er nie bauen wird. Der Roman endet damit, dass er Jahre später verblasst, sein Potenzial intakt und ungenutzt.

Wir verwenden „Oblomowismus"[^1] hier als Kurzformel für die langsame Preisgabe von Handlungsfähigkeit bei einer Person, die jeden objektiven Grund zum Handeln hat. Die strategische Frage für eine KI-gesättigte Gesellschaft ist, ob sich etwas strukturell Analoges auf sozioökonomischer Ebene entfalten könnte — und, noch wichtiger, wie wir sicherstellen, dass es das nicht tut. Positiv gewendet: Wie machen wir erfüllte, kreative, unternehmerische Leben *wahrscheinlicher*, weil es KI gibt?

KI senkt die Kosten für die Erzeugung kompetenzähnlicher Ergebnisse mit bemerkenswerter Geschwindigkeit. Das ist an sich eine außergewöhnliche Nachricht: Es senkt die Einstiegshürde für Unternehmertum, Lernen und Teilhabe stärker als jede Technologie seit der Druckerpresse. Aber die erste Welle empirischer Forschung zeigt auch, dass Bequemlichkeit einen kognitiven und motivationalen Preis hat, wenn Delegation unstrukturiert bleibt — und genau dort hört die Oblomow-Metapher auf, literarisch zu sein, und wird messbar[^2].

Forschung zeigt aber auch, dass eine angeleitete, reflektierte Nutzung von KI das Denken *unterstützen* kann und dass Bildung und bewusste Übung die negativen Effekte abfedern. Genau das ist der Punkt: Das kognitive Ergebnis von KI ist eine Gestaltungsvariable, kein Schicksal. Aber das Fehlermuster ist inzwischen gut beschrieben. Es ist eine sich selbst verstärkende Schleife — Auslagerung verringert Fähigkeit und Zuversicht, was zu weiterer Auslagerung einlädt — die gleichzeitig auf Einzelpersonen wirkt (die Versuchung des passiven Konsums algorithmisch kuratierter Bequemlichkeit) und auf Institutionen (die Versuchung, Urteilsvermögen an Systeme zu delegieren, die schneller sind, aber keine menschliche Perspektive haben). Unreguliert ist diese Schleife die effizienteste Pipeline der Welt von Freiheit zu Lähmung: ein High-Tech-Oblomowismus, bei dem Handlungsfähigkeit nicht unter Zwang, sondern durch Bequemlichkeit preisgegeben wird.

### Von der Warnung zum Gestaltungsauftrag

Die Antwort, die dieses Kompendium vorschlägt, ist daher keine Warnung, sondern ein Gestaltungsauftrag. Die beiden vor uns liegenden Entwicklungspfade sind beide „menschengemacht" und beide echte Optionen. Wenn wir die Anreize und Institutionen, die die Verbreitung von KI steuern, nicht neu gestalten, wird die Technologie standardmäßig die Extraktion von Aufmerksamkeit, Daten und Autonomie fortsetzen, die die Plattformökonomie bereits normalisiert hat. Wenn wir unser gesellschaftliches Betriebssystem neu gestalten, wird genau dieselbe Fähigkeit zu einer universellen Augmentationsebene: Sie erweitert die Menge des menschlich Machbaren, stellt Zeit und Aufmerksamkeit für sinnvolle Beiträge wieder her und verteilt analytische und kreative Fähigkeit auf eine breitere Bevölkerung, als sie je besessen hat. Selbstwirksamkeit, Lernen und plurale Teilhabe werden dann zu den Kriterien, an denen Einsätze gemessen werden — nicht zu Restgrößen, die wegoptimiert werden.

[^1]: Eine literarische Diagnose, keine klinische. [^2]: Drei Befunde verdienen Beachtung. Erstens untergräbt kognitive Auslagerung kritisches Denken, wenn sie habituell wird. In einer Mixed-Methods-Studie mit 666 Teilnehmenden fand Gerlich (2025) eine signifikante negative Korrelation zwischen häufiger KI-Tool-Nutzung und kritischer Denkfähigkeit, vermittelt durch kognitive Auslagerung — die Tendenz, Analyse, Bewertung und Gedächtnis an das Tool zu delegieren. Der Effekt war bei den jüngsten Nutzer:innen am stärksten; höhere Bildung wirkte als schützender Puffer. Zweitens beeinträchtigt unreflektierte Delegation Lernen und Tiefenverarbeitung. In einer EEG-Studie am MIT Media Lab fanden Kosmyna et al. (2025), dass Teilnehmende, die Aufsätze mit LLM-Unterstützung schrieben, deutlich geringeres neuronales Engagement zeigten, sich kaum an das gerade Geschriebene erinnern konnten und schlechter abschnitten, wenn sie später ohne KI arbeiten sollten — ein Muster, das die Autor:innen „kognitive Schulden" nennen. Verwandte Arbeiten zu Wissensarbeiter:innen (Lee et al., 2025) zeigen, dass Vertrauen in KI menschliche Anstrengung vom Denken zum bloßen Prüfen der Ergebnisse verschiebt. Drittens rekalibriert sich das volitionale System selbst. In vier Experimenten mit mehr als 3.500 Fachkräften fanden Liu, Wu und Kolleg:innen (2025), dass Mensch-KI-Zusammenarbeit die unmittelbare Aufgabenqualität verbesserte, dass aber, wenn Teilnehmende zur unassistierten Arbeit zurückkehrten, die intrinsische Motivation im Schnitt um 11 % sank und Langeweile um 20 % stieg. Nichts davon beweist einen unausweichlichen Niedergang.`,
  },
  "compendium/how-can-a-desirable-future-change-an-economy": {
    title: "Wie kann eine wünschenswerte Zukunft eine Wirtschaft verändern?",
    markdown: `Diese Neugestaltung braucht einen Nordstern. Fred Polak (1955) argumentierte, dass Zivilisationen mit der Lebendigkeit ihrer Bilder einer wünschenswerten Zukunft aufsteigen oder untergehen: Eine Gesellschaft, die sich keine bessere Welt vorstellen kann, wird keine bauen. Rawls (2001) fügte eine Leitplanke hinzu und forderte, dass eine solche Vision „realistisch utopisch" bleibt. So gelesen, wirkt ein Nordstern wie Motivation: ein Bild, lebendig genug, um Menschen zum Handeln zu bewegen.

Diese Lesart stimmt, geht aber nicht weit genug. Sich eine wünschenswerte Zukunft vorzustellen, leistet auch ökonomische Arbeit. Die Entscheidungen, die eine Wirtschaft tragen — investieren, einstellen, gründen, verleihen — werden unter radikaler Unsicherheit getroffen, bei der heutige Daten niemandem sagen können, wie die Dinge ausgehen werden. Beckert (2016) zeigt, wie Akteure diese Lücke mit fiktionalen Erwartungen schließen: geteilte Bilder eines zukünftigen Zustands, die es vernünftig machen, sich jetzt zu verpflichten. Investitionen fließen zu geglaubten Zukünften[^3]. Unser Next Societal Operating System glaubwürdig zu machen, ist dann ebenso ein Wettstreit der Narrative wie der Evidenz (Beckert 2016).

Die Zukunftsforschung hat einen Namen für dieses Konzept. In Inayatullahs Futures Triangle formen drei Kräfte jede Entscheidung: das Gewicht der Vergangenheit, der Druck der Gegenwart und der Sog der Zukunft — Letzteren entlehnt er Polak. Wonach wir suchen, ist dieser Sog. Ein wünschenswertes Bild zieht nicht, weil es angenehm ist. Wenn sich eine vielversprechende Zukunft bereits im Gange oder unausweichlich anfühlt, wirkt sie betäubend, und die Dringlichkeit, heute zu handeln, verebbt. Sie zieht nur, wenn Menschen glauben, sie mitgestalten zu können — wenn sie sowohl wünschenswert als auch *baubar* ist. Das ist der Oblomov-Effekt vorwärts gelesen: Komfort, und sogar Optimismus, enden dennoch in Untätigkeit, wenn Handlungsfähigkeit nicht mitgeliefert wird.

Diese Vision ist der Nordstern, den wir hier anbieten. Das Next Societal Operating System ist mehr als ein Gestaltungsauftrag: Es ist ein Kandidatenbild der Zukunft, unser Beitrag zu diesem Wettstreit. Es erhebt keinen Anspruch, die wahrste Darstellung zu sein. Es verdient sich seinen Platz dadurch, realistisch utopisch zu sein, in Rawls' Worten: wissenschaftlich fundiert genug, um baubar zu sein, und wünschenswert genug, um es wert zu sein, gebaut zu werden. Es wird nur real, wenn genug von uns es auf seinen eigenen Bedingungen durchdenken und beginnen, seine Verwirklichung zu wünschen.

**WOHIN ALS NÄCHSTES**

**→** [*Was stimmt nicht mit der heutigen Wirtschaft, und warum korrigiert sie sich nicht selbst?*](/compendium/what-is-wrong-with-todays-economy-and-why-isnt-it-self-correcting)

**→** [*Was kann KI nicht leisten, und warum ist das wichtig?*](/compendium/what-can-ai-not-do-and-why-does-that-matter)

**→** [*Was macht die Next Economy zu einer Bewegung statt zu einer Politik?*](/compendium/what-makes-the-next-society-operating-system-a-movement-rather-than-research)

[^3]: Hier müssen wir ehrlich sein, denn der Mechanismus ist gleichgültig dagegen, was er baut. Dieselbe Erwartung, die einen Ausbau erneuerbarer Energien finanziert, kann auch eine Blase aufblähen, und „AGI steht kurz bevor, finanziert sie jetzt" bewegt echtes Geld, ob es sich als wahr erweist oder nicht. Fiktionale Erwartungen erklären, warum wir handeln. Sie sagen nichts darüber, welche Zukünfte es verdienen. Die Ökonomik kennt diesen Kunstgriff bereits: Ihre Modelle sind ein Motor, keine Kamera — sie formen die Märkte, die sie zu beschreiben behaupten (MacKenzie 2006). Ihre Messgrößen tun dasselbe. Das BIP war nie ein neutraler Spiegel; sobald es zur Zahl wurde, an der sich Staaten und Märkte orientieren, machte es Wachstum zum Maßstab des Erfolgs (Coyle 2014). Was diese Lage braucht, ist eine andere Erwartung, um die herum sich Menschen organisieren können — bewusst gesetzt, nicht nur ein ordentlicheres Dashboard.`,
  },
  "compendium/what-is-wrong-with-todays-economy-and-why-isnt-it-self-correcting": {
    title: "Was stimmt nicht mit der heutigen Wirtschaft, und warum korrigiert sie sich nicht selbst?",
    markdown: `![](/assets/wiki/763a19c842d00613.png)

Wir verleugnen nicht, dass die Moderne echten Fortschritt gebracht hat. Die Lebenserwartung ist dramatisch gestiegen. Extreme Armut ist stark zurückgegangen. Alphabetisierung, Zugang zu Medizin und persönliche Sicherheit haben sich in fast jeder Weltregion verbessert (Pinker, 2018). Diese Ergebnisse zählen und sollten nicht kleingeredet werden.

Und dennoch zeigt das gegenwärtige Societal Operating System (SOS) strukturelle Fehlermuster — eine Entkopplung von Kapital und vernetzter Technologie von den Menschen und Communitys, denen sie dienen sollen:

**1.** Kapital ist global mobil geworden, mit übermenschlicher Geschwindigkeit und Komplexität, während soziale und ökologische Kosten lokal und dauerhaft bleiben.

**2.** Vernetzte Technik und Social-Media-Plattformen optimieren für den Wert der Betreiber, nicht für das Gedeihen der Teilnehmenden.

Menschsein ist infolgedessen zunehmend umklassifiziert worden: vom Subjekt, das ein Leben führt, zur „Humanressource", zur Aufmerksamkeitseinheit und zum Input für Verhaltensvorhersage.

Das ist weniger eine Geschichte individueller Gier als von Anreizstrukturen — auch wenn beide sich eindeutig gegenseitig verstärken. Es ist eine Governance-Lücke: Extraktion ist messbar, finanzierbar und skalierbar auf eine Weise, wie es menschliches Gedeihen (noch) nicht ist. Die Next Economy muss den kategorialen Fehler im Kern der modernen Ökonomik korrigieren: das Wohlergehen von Einzelpersonen, den Haushalt von Familien und Gesellschaft sowie den „Haushalt" unseres Planeten als Externalitäten zu behandeln.

Wenn eine Wirtschaft gut zu führen bedeutet, den Haushalt der Gesellschaft gut zu führen — *Oikonomia* versus *Chrematistik*, die Maximierung von Profit als Selbstzweck —, dann sind Verschwendung, Fragilität, Sucht und Erschöpfung keine Nebenwirkungen, sondern Betriebsfehler.

**WOHIN ALS NÄCHSTES**

**→** [*Wozu sind Volkswirtschaften eigentlich da?*](/compendium/what-are-economies-actually-for)

**→** [*Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

**→** [*Welche Gestaltungsprinzipien halten die Next Economy zusammen?*](/compendium/what-design-principles-hold-the-next-societal-operating-system-together)`,
  },
  "compendium/what-are-economies-actually-for": {
    title: "Wozu sind Volkswirtschaften eigentlich da?",
    markdown: `\
Jedes Wirtschaftssystem birgt eine implizite Antwort auf die Frage: *Was zählt als gutes Abschneiden?* Die Mainstream-Ökonomik antwortet mit BIP-Wachstum, Produktivität und Präferenzbefriedigung. Die Next Economy braucht eine andere grundlegende Messgröße: was Menschen tatsächlich werden und tun.

Der Capability Approach (Sen, 1999; Nussbaum, 2011) liefert dafür genau die Grundlage. „Entwicklung als Freiheit" — Sens Rahmenwerk, das ihm den Nobelpreis einbrachte — schlägt vor, dass die Erweiterung substanzieller Freiheiten, ein Leben von Wert zu führen, und nicht bloß formale Rechte oder durchschnittliche Einkommenshöhen, das angemessenste Maß für Fortschritt ist. Einer Gesellschaft geht es gut, wenn ihre Mitglieder ihre zentralen menschlichen Fähigkeiten entwickeln und ausüben können: gute Gesundheit genießen, ihre Sinne und ihre Vorstellungskraft nutzen, tiefe Gefühle erfahren, praktische Vernunft ausüben, soziale Bindungen eingehen, ihr politisches Umfeld mitgestalten und in Verbindung mit der natürlichen Welt leben. ![](/assets/wiki/a1ebc8d5ae6e6642.png)

Dieses Rahmenwerk fundiert die humanistische KI-Vision (Senges et al., 2025): Der Zweck künstlicher Intelligenz ist nicht, Plattform-Engagement oder Aktionärsrenditen zu maximieren, sondern jedem Menschen zu ermöglichen, sein Potenzial zu entfalten — was wiederum den Unternehmen, für die sie arbeiten, ermöglicht, ihr Potenzial zu entfalten. Ein KI-System, das stupide Arbeit automatisiert und Zeit und Energie für mehr Zusammenarbeit, Empathie, Unternehmertum und Vorstellungskraft zurückgibt.

**WOHIN ALS NÄCHSTES**

**→** [*Wie sollte sich Technologie zur menschlichen Intelligenz verhalten?*](/compendium/how-should-technology-relate-to-human-intelligence)

**→** [*Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?*](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

**→** [*Wie übersetzt sich „Gedeihen" in Unternehmenskennzahlen?*](https://next.ieb.net/s/compendium/doc/how-does-flourishing-translate-into-business-metrics-4H63nsgFjf)`,
  },
  "compendium/how-should-technology-relate-to-human-intelligence": {
    title: "Wie sollte sich Technologie zur menschlichen Intelligenz verhalten?",
    markdown: `Wir erleben einen epochalen Übergang. Die Institutionen der Druckgesellschaft (Nationalstaat, Markt, Universität, Öffentlichkeit) sind nicht verschwunden, aber sie überleben eher, als dass sie gedeihen, in einer Welt, die sich nach einer anderen Logik organisiert: fluide, dezentrale Netzwerke, in denen Wissen, Kapital und Handlungsfähigkeit ständig neu konfiguriert werden (Baecker, 2007, 2018; Castells, 1996, 2009). Hartmut Rosas Diagnose der sozialen Beschleunigung benennt den zugrunde liegenden Mechanismus: Wenn Technologie, sozialer Wandel und das Lebenstempo selbst sich schneller beschleunigen, als Institutionen sich anpassen können, öffnet sich eine wachsende Lücke zwischen dem neu Möglichen und dem, was unsere Institutionen aufnehmen können — und in genau dieser Lücke wird Handlungsfähigkeit am leichtesten preisgegeben (Rosa, 2005). ![](/assets/wiki/01a6e2fe353f4c7e.png)

Eine Wette der Next Economy ist, dass diese Logik neu konfiguriert werden kann. Offene digitale Infrastruktur ermöglicht eine grundlegend andere Wirtschaft: dezentrale soziale Produktion, in der Commons entstehen können, die ökonomisch nicht-rivalisierend und sozial transformativ sind (Benkler, 2006). Doug Engelbart (1962) formulierte die richtige Vision bereits vor sechzig Jahren: Technologie als *Intelligenzverstärker*, nicht als Ersatz für menschliches Urteilsvermögen. Die Schachwelt nannte diese Paarung „Centaur" — Menschen liefern Urteilsvermögen und Steuerung, während die KI ihre Rechenfähigkeit beisteuert —, und genau diese Arbeitsteilung ist es, auf die Augmentation die Wissensarbeit nun ausweitet, wo menschlich geführtes Urteilsvermögen gepaart mit maschineller Fähigkeit beides allein übertrifft. Weyl und Tang (2023) erweitern dies auf Governance: richtig gestaltete digitale Technologie kann unsere Fähigkeit, über Unterschiede hinweg zusammenzuarbeiten, enorm erweitern, wobei vielfältige Communitys ihre Eigenheit bewahren, während sie durch Interoperabilität statt Vereinheitlichung kooperieren. ![](/assets/wiki/82e9ccc6e04c1b24.jpg)

**WOHIN ALS NÄCHSTES**

**→** [*Was kann KI nicht leisten, und warum ist das wichtig?*](/compendium/what-can-ai-not-do-and-why-does-that-matter)

**→** [*Mission 3 — Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium)

**→** [*Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?*](/compendium/mission-4-how-should-research-co-evolve-with-ai)`,
  },
  "compendium/what-can-ai-not-do-and-why-does-that-matter": {
    title: "Was kann KI nicht leisten, und warum ist das wichtig?",
    markdown: `![](/assets/wiki/f5e707c1a883609e.png)KI zeigt Kompetenz ohne Verständnis. KI-Systeme schlagen Großmeister:innen, synthetisieren Diagnosen und erzeugen flüssige Prosa, ohne je zu verstehen, was Sieg, Krankheit oder Argument in menschlichen Begriffen bedeutet (Dennett, 2017). Sie arbeiten effizient und in großem Maßstab, aber ohne Teleologie oder Intentionalität. Menschliches Verstehen ist zudem verkörpert: Bedeutung, Relevanz und Perspektive erwachsen daraus, ein lebendiger Körper in einer Welt zu sein, nicht aus entkörperlichter Symbolverarbeitung — ein Grund, warum die Geläufigkeit dieser Systeme nicht dasselbe ist wie Verständnis.

Eine klärende Unterscheidung stammt aus Arendts (1958) Analyse menschlicher Tätigkeit. Sie unterscheidet *Arbeiten* (Herstellen und Verteilen von Nahrung und Grundbedarfsgütern), *Herstellen* (das Konstruieren und Fertigen von Artefakten der dauerhaften künstlichen Welt) und *Handeln* (die unreduzierbar politische Sphäre des kollektiven Weltaufbaus und gemeinsamer Verbindlichkeit). KI kann das Arbeiten zunehmend übernehmen und das Herstellen zunehmend unterstützen. Was sie nicht kann, ist Handeln im Sinne Arendts, oder das, was sie „echte Initiierung neuer Unternehmungen" oder *Natalität* nannte — die Fähigkeit, etwas zu beginnen, das es nie zuvor gegeben hat. Zwischen Herstellen und Handeln liegt der Schritt, den die Bequemlichkeitsfalle am leichtesten erfasst: der Übergang vom Denken zum Entscheiden. Oblomow ist nicht aus Mangel an Gedanken gelähmt, sondern aus Mangel an Entschlossenheit — und es ist das Urteilsvermögen, die Bereitschaft zu wählen, sich zu verpflichten und Konsequenzen zu tragen, die eine Person vom Abwägen von Optionen zum Initiieren von etwas wirklich Neuem trägt. ![](/assets/wiki/8743b9749975f867.png)

Intelligenz selbst versteht sich besser als ein ökosystemisches Prinzip, das alle lebenden Systeme durchzieht, nicht als ausschließlich menschliches Attribut (Bridle, 2022; Agüera y Arcas, 2025). In dieser Metaperspektive besteht die menschliche Rolle nicht darin, im Output-Volumen zu konkurrieren, sondern die Hüterschaft über die Teleologie zu behalten — die Fähigkeit zu fragen: *Warum, wohin? Was soll wachsen? Was wollen wir werden?*

Das hat direkte praktische Konsequenzen für die Next Economy. Je mehr KI Arbeiten und Herstellen übernimmt, desto mehr Zeit und Energie wird für Handeln frei. Das ist das ermächtigende Gesicht der Automatisierung. Das gefährliche Gesicht ist der Oblomov-Effekt: Wenn die Entlastung von stupider Arbeit in passiven Konsum statt in kreatives Handeln fließt, wird Natalität verschwendet. Mit jeder Stunde, die KI freisetzt, kehrt die Frage zurück: *„Was wirst du beginnen?"*[^4]

**WOHIN ALS NÄCHSTES**

**→** [*Welches Mindset brauchen Menschen, um neben KI zu gedeihen?*](/compendium/what-mindset-do-humans-need-to-thrive-alongside-ai)

**→** [*Wie übersetzt sich „Gedeihen" in Unternehmenskennzahlen?*](https://next.ieb.net/s/compendium/doc/how-does-flourishing-translate-into-business-metrics-4H63nsgFjf)

**→** [*Warum sollten wir uns im Zeitalter der KI vor einem „Oblomov-Effekt" sorgen?*](/compendium/why-should-we-worry-about-an-oblomov-effect-in-the-age-of-ai)

[^4]: Zwei Bedingungen relativieren die optimistische Lesart. Freigesetzte Zeit wandelt sich nur dann in kreatives Handeln, wenn Menschen sicher genug sind, sie so zu nutzen — Prekarität neigt dazu, die Lücke mit Sorge statt mit Initiative zu füllen —, und KI kann kognitive Last hinzufügen, selbst während sie manuelle Last entfernt, da das Prüfen und Steuern maschineller Ergebnisse eine eigene Art von Anstrengung ist (Kosmyna et al., 2025).`,
  },
  "compendium/what-mindset-do-humans-need-to-thrive-alongside-ai": {
    title: "Welches Mindset brauchen Menschen, um neben KI zu gedeihen?",
    markdown: `KI bringt nun einen unermüdlichen „Denkpartner" und wissenden persönlichen Tutor in die Reichweite fast aller, senkt die Kosten für Lernen, Bauen und Starten weiter als jedes Werkzeug seit der Druckerpresse. Sie gut zu nutzen, verlangt jedoch etwas von uns, beginnend damit, wie wir „KI" selbst verstehen. Das erste Element eines gedeihlichen Mindsets ist epistemisch. „KI" erreicht die meisten Menschen nicht als neutrale Tatsache, sondern als Diskurs, der ein mächtiges, ideologisch aufgeladenes Narrativ malt. Sowohl die Erlösungsgeschichte der KI als auch die Geschichte der menschlichen Auslöschung sind strategische Projektionen, während wir uns in eine unbestimmte Zukunft wagen[^5]. Die angemessene Ausgangshaltung ist daher weder Furcht noch Ehrfurcht, sondern ruhige kritische Distanz: KI-Systeme sind menschliche Artefakte, die sie umgebenden Narrative sind von Menschen gemacht, und es steht uns frei, die Prämissen zu prüfen, statt sie zu übernehmen. Diese Distanz zu wahren erfordert grundlegende Kompetenz darüber, wie die Technologie funktioniert, ein gewisses Maß an sozialkritischem Bewusstsein darüber, wem welches Narrativ nützt, und die Gewohnheit, plurale Quellen zu konsultieren.

Was bewegt Menschen, vom Sofa aufzustehen? Jahrzehnte empirischer Forschung geben eine klare Antwort. Anhaltende intrinsische Motivation erfordert drei Bedingungen: *Autonomie* (Handeln entspringt wirklich dem eigenen Willen), *Kompetenz* (die Erfahrung, wirksam handeln zu können) und *Verbundenheit* (Eingebettetsein in bedeutsame Beziehungen) (Deci & Ryan, 2000). Ergänzend dazu findet die zeitgenössische positive Psychologie, dass menschliches Gedeihen fünf messbare Dimensionen hat: positive Emotionen, tiefes Engagement in bedeutsamer Tätigkeit, hochwertige Beziehungen, ein Gefühl von Sinn und Zugehörigkeit zu etwas Größerem als sich selbst, und Erfolgserleben (Seligman, 2011). Das sind keine Abstraktionen. Sie sind die Architektur eines unternehmerischen Lebensentwurfs (Gedeon, 2024).

Hier kommt *Selbstwirksamkeit* ins Spiel — der Glaube an die eigene Fähigkeit, eine Wirkung in der Welt zu erzeugen — als Quelle des Wollens. Sie ist kein fester Charakterzug. Sie ist eine genährte und trainierte Fähigkeit, aufgebaut durch Meisterschaftserfahrungen, Vorbilder, soziale Bestätigung und gelöste Herausforderungen (Bandura, 1997). Sie ist das psychologische Fundament des Unternehmertums: die Bereitschaft zu initiieren, Verantwortung zu übernehmen, Lösungen mitzugestalten, statt auf Anweisungen zu warten. *Da in einer vollständig KI-fähigen Wirtschaft jede:r Beschäftigte die Gelegenheiten, an denen er oder sie arbeiten könnte, selbst einschätzen und sich für die mit dem vielversprechendsten Wertschöpfungspotenzial entscheiden muss, ist dieses Mindset für alle Arbeitenden nicht optional, sondern notwendig.* Bildungs- und Organisationsarchitektur in der Next Economy ist daher grundlegend eine Architektur unternehmerischen Mindsets und unternehmerischer Praxis. Zwei ehrliche Einschränkungen gehören hierher. Dies ist eine Einladung, keine Norm: Eine gedeihende Gesellschaft sollte die Optionen von Menschen erweitern — einschließlich der Option ruhigerer, weniger unternehmerischer Leben — statt alle in dieselbe Haltung zu drängen. Und Menschen starten nicht von gleichen psychologischen, sozialen, ökonomischen oder gesundheitlichen Ausgangspositionen, sodass eine humanistische gesellschaftliche Architektur, die diesen Namen verdient, Wege innerhalb bestehender Institutionen und aktive Unterstützung für jene bauen sollte, die nicht schon selbstgesteuert ankommen, statt stillschweigend die bereits Selbstbewussten zu selektieren. ![](/assets/wiki/6238acd11e8accda.png)

KI in der Zone der nächsten Entwicklung nutzen. Das Training von Selbstwirksamkeit weist direkt darauf hin, wie KI genutzt werden sollte. Vygotsky (1978) zeigte, dass Menschen sich am stärksten in der Zone der nächsten Entwicklung entwickeln: dem Band von Herausforderungen, knapp jenseits dessen, was man allein meistern kann, aber erreichbar mit der Unterstützung eines fähigeren Partners. KI ist die erste Technologie der Geschichte, die diese Gerüstrolle auf Abruf spielen kann, für fast jede:n, in fast jeder Domäne. So genutzt, ist sie ein großartiger Motor der Neugier: eine sofortige Wissenslieferantin, eine geduldige Erklärerin, eine Erzeugerin von Communitys rund um besondere Interessen. Dasselbe Werkzeug kann jedoch auch eine Stufe tiefer eingesetzt werden, unterhalb der eigenen Kompetenz, als Ersatz statt als Gerüst, und genau dort sitzt die Bequemlichkeitsfalle der einleitenden Absätze. Ein gedeihliches Mindset umfasst daher ein bewusstes Verhältnis zu Reibung: zu wissen, was Bequemlichkeit mit Fähigkeit und Willen macht, und bewusst Hürden zu bewahren, Probleme zuerst selbst zu lösen, zu entwerfen, bevor man promptet, zu verifizieren statt zu akzeptieren. Die Lernwissenschaft nennt das „wünschenswerte Schwierigkeiten" (Bjork, 1994): Die Anstrengung ist keine Ineffizienz, die wegoptimiert werden sollte; sie ist der Ort, an dem Wachstum geschieht und unsere Menschlichkeit ausgeübt wird. Gut mit KI zu arbeiten ist daher nicht nur eine Frage der Reibung, sondern der Haltung: Es belohnt reflektierte, kritisch denkende Menschen, die konkret sein, präzise Fragen stellen und situationsrealistisch kommunizieren können, statt sich auf geläufige Ausgaben zu verlassen.

Noch wichtiger als das *Wie* (Unternehmertum) ist das *Warum*. Der tiefste motivationale Hebel — was Menschen durch Krisen trägt — ist nicht Glück oder Komfort, sondern die Erfahrung, dass das eigene Handeln Teil eines größeren Zusammenhangs ist (Frankl, 1959). Entscheidend ist: Dieses Warum muss nicht in Isolation entdeckt werden. Es kann von einer Organisation, einer Bewegung oder einer geteilten Vision einer wünschenswerten Zukunft geliefert werden — genau das, was ein überzeugender Nordstern für die Next Economy zu bieten anstrebt. Wer sich einem missionsgetriebenen Unternehmen, einer regenerativen Community oder einem Peer-Learning-Netzwerk anschließt, findet sein persönliches Warum durch ein kollektives verstärkt. Menschen, die ein lebendiges Bild einer besseren Zukunft haben, die sie mitgestalten können, sind systematisch motivierter, resilienter und kreativer als jene, die das nicht haben. Das ist der Geist von Ivan Illichs Convivialität: Die Werkzeuge, die es wert sind, besessen zu werden, sind einfach, zugänglich, transparent und anpassbar genug, dass Menschen sie formen können, statt von ihnen geformt zu werden[^6] (Illich, 1973).

In den Begriffen der Netzwerkgesellschaft ist der Fortschritt vom *sozialisierten Geist* über den *selbstverfassenden Geist* zum *selbsttransformierenden Geist* (Kegan, 1994) kein persönlicher Luxus, sondern strategische gesellschaftliche Infrastruktur[^7]. Eine selbstverfassende Person hat ein inneres Wertesystem und die metakognitive Fähigkeit, bewusst zu wählen, an welchen Netzwerken sie teilnimmt und welchen sie widersteht, und zunehmend, welche Werkzeuge sie nur nutzt und welche sie wirklich besitzt. Das ist auch das Mindset von Unternehmer:innen und Intrapreneur:innen. Die Next Economy braucht diese Fähigkeit als kulturellen Grundstandard, nicht als Elite-Merkmal, denn in einer vollständig KI-fähigen Wirtschaft profitiert jede:r Beschäftigte und Bürger:in davon, Selbstführung, gemeinschaftliche Eigentümerschaft und aktive Teilhabe an der Gestaltung der Systeme zu übernehmen, in denen sie leben.

Das Mindset, verdichtet: keine Angst, aber auch keine Naivität. Neugier am Rand der eigenen Kompetenz. Bewusste Reibung, wo Bequemlichkeit Fähigkeit und Willen aushöhlen würde. Und Eigentümerschaft über die eigene Aufmerksamkeit, die eigenen Werkzeuge und die eigene Zukunft. Die Technologie nutzen, um die Welt zu gestalten, nicht um passiv von ihr geformt zu werden.

 ![diagram](/assets/wiki/a2dfbffc8cccf713.jpg)             *Abbildung 1 - Kegans Theorie der konstruktiven Entwicklung (Ken Norton - Brigthedonats)*

**WOHIN ALS NÄCHSTES**

**→** [*Was macht die Next Economy zu einer Bewegung statt zu einer Politik?*](/compendium/what-makes-the-next-society-operating-system-a-movement-rather-than-research)

**→** [*Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?*](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

**→** [*Wo fange ich in den ersten 90 Tagen an? (Das Entry-Protokoll)*](https://next.ieb.net/s/compendium/doc/where-do-i-start-in-the-first-90-days-the-entry-protocol-qeQiCvHgbh)

[^5]: Oft Projektionen der eigenen psychologischen Verfassung ihrer Urheber:innen, die auf Prämissen beruhen, die sich gegenwärtig nicht beweisen lassen (zum Beispiel, dass Intelligenz von Natur aus kompetitiv ist oder dass Fähigkeit einen Herrschaftswillen impliziert). Das zu erkennen ist nicht nur intellektuell wichtig, sondern auch psychologisch: Angst ist kein neutraler Zustand. Sie verengt die Aufmerksamkeit, verdrängt Reflexion und unterdrückt genau die kritischen Fähigkeiten, die ein Bürger oder eine Bürgerin des KI-Zeitalters am meisten braucht. [^6]: Handlungsfähigkeit gegenüber KI ist nicht nur eine Frage innerer Haltung; sie hat eine materielle Dimension. Solange die Fähigkeit ausschließlich in wenigen zentralisierten Plattformen lebt, bleiben Nutzer:innen Empfänger:innen vorgefertigter, vorverdauter Erfahrungen, gestaltet um die Anreize anderer. Der Gegenzug ist Aneignung: mit lokalen und offenen Modellen experimentieren, eigene Workflows, Frameworks und Agenten bauen, die Technologie um eigene Fragen und Projekte herum personalisieren. Das ist sowohl individuelle Praxis als auch strukturelle Präferenz: Ein Next Societal Operating System sollte dezentrale, interoperable, lokal kontrollierbare KI monolithischer Abhängigkeit vorziehen, weil die Verteilung technologischer Eigentümerschaft die Verteilung von Handlungsfähigkeit ist. [^7]: Ein sozialisiertes Selbst, dessen Identität in externen Rollen und Erwartungen verankert ist, ist systematisch anfällig für algorithmische Manipulation und für Oblomowismus. Die Anfälligkeit reicht jedoch weiter als jeder einzelne Anker: Wer kritisches Hinterfragen nicht geübt hat, ist exponiert, worauf auch immer die eigene Identität beruht.`,
  },
  "compendium/what-makes-the-next-society-operating-system-a-movement-rather-than-research": {
    title: "Was macht das Next Society Operating System zu einer Bewegung statt zu Forschung?",
    markdown: `Das Next Societal Operating System und seine Missionen sind nicht nur eine politische Agenda oder ein Geschäftsmodell, sondern eine transnationale Bewegung, die Solidarität und Suffizienz integriert, indem sie eine Koalition aus Einzelpersonen, Unternehmen, Communitys und Institutionen aufbaut, die sich gegenseitig bewerben und bei ihrer Transformation unterstützen — und so Synergien und Dynamik erzeugen, die kein einzelner Akteur allein schaffen könnte. ![](/assets/wiki/f151ad8863f93d4b.png)

Zwei Weisheitstraditionen inspirieren das anthropologische Fundament. [*Ubuntu*](https://www.google.com/url?q=https://en.wikipedia.org/wiki/Ubuntu_philosophy&sa=D&source=editors&ust=1782050018697007&usg=AOvVaw0OeMeVTp3lRpmSD4Gs0Fgd) (südafrikanisch für „Ich bin, weil wir sind") verankert individuelle Identität in Gemeinschaft: nicht die Isolation des autonomen Individuums, sondern Resonanz mit anderen ist der Ort, an dem sich menschliche Potenziale wirklich entfalten. Und [*Tikkun Olam*](https://www.google.com/url?q=https://en.wikipedia.org/wiki/Tikkun_olam&sa=D&source=editors&ust=1782050018697408&usg=AOvVaw2eZ0IzCSHaNUiFVA6-vxkO), das hebräische Konzept der Weltreparatur, besagt, dass jeder Mensch Mitverantwortung für das Ganze trägt: Die kleinen Handlungen des Alltags heilen oder zerbrechen die Welt. Zusammen rahmen sie das tiefere Warum der Bewegung. Bell Hooks (2001) fügt dieser relationalen Anthropologie einen dritten Strang hinzu: Das gute Leben ist interdependent. Der fähige Mensch ist in ihrer Darstellung mitfühlend und stark, autonom und gut vernetzt, übernimmt Verantwortung für sich selbst, Nahestehende und die Gesellschaft zugleich und versteht diese Verantwortungen letztlich als untrennbar (Hooks, 2004).

Es gibt hier eine harte strategische und ökonomische Logik, die die ethische ergänzt. Bewegungen erzeugen Netzwerkeffekte. Organisationen, die am Next Societal Operating Eco-System teilnehmen und es aktiv unterstützen, erhalten Zugang zu einem Vertrauensnetzwerk und einer Talent-Pipeline, die isolierte Akteure nicht replizieren können. Das ist die Koopetitionslogik der Next Economy: auf differenziertem Wert konkurrieren, während man bei gemeinsamer Infrastruktur, Normen und Narrativ kooperiert. Peer-Production — echte gemeinschaftliche Wertschöpfung, bei der Teilnehmende nicht an Hierarchie gebunden sind — hat bereits durch Open-Source-Software, Wikipedia und Creative Commons gezeigt, dass sie Ressourcen von außergewöhnlicher Qualität und Größenordnung erzeugen kann (Weyl & Tang, 2023). Dieselbe Logik gilt für das ökonomische und zivilgesellschaftliche Ökosystem des Next Societal Operating System. ![](/assets/wiki/17aabc540cebfde6.jpg)

Im Zeitalter algorithmisierter Verbindung ist die Qualität menschlicher Gemeinschaft zur entscheidenden Unterscheidungsdimension geworden. Die tiefe Erfahrung, dass die eigene Anwesenheit und der eigene Beitrag wirklich erwünscht sind — auch bekannt als *Zugehörigkeit* — ist keine weiche Nettigkeit. Sie ist eine produktive Kraft. Organisationen, die Arbeit als Gemeinschafts- und Sinnraum gestalten, erzeugen stärkeres Engagement, geringere Fluktuation und höhere Innovation. Bewegungen, denen es gelingt, Zugehörigkeit über Organisationsgrenzen hinweg zu weben, schaffen die kritische Masse, die nötig ist, um Systeme in neue Gleichgewichte zu kippen. Das Next Societal Operating System wird ein Unternehmen, eine Community, einen bewussten Anfang nach dem anderen gebaut, aber diese Anfänge summieren sich, wenn sie einander als Teile derselben Reiserichtung erkennen. Zugehörigkeit in diesem Maßstab ist nicht automatisch; sie beruht auf Kommunikationskompetenz und dem Mut zur Einfachheit — dem alltäglichen Handwerk, sich verständlich zu machen und andere zu verstehen —, das KI unterstützen, aber nicht für uns liefern kann (Schulz von Thun, 2021). Auch ist schiere Größe nicht der ganze Mechanismus: Bewegungen dieser Art verbreiten sich weniger wie ein einfacher Virus als durch komplexe Ansteckung, bei der Menschen umstrittene neue Praktiken erst nach wiederholtem, verstärkendem Kontakt mit mehreren anderen übernehmen, die sie bereits praktizieren (Centola, 2018), sodass dauerhafter Wandel auf einem Netz von Beziehungen und Praxisgemeinschaften beruht, nicht allein auf Kopfzahl (Wenger, 1998; Wheatley & Frieze, 2006).

**WOHIN ALS NÄCHSTES**

**→** [*Welche Gestaltungsprinzipien halten die Next Economy zusammen?*](/compendium/what-design-principles-hold-the-next-societal-operating-system-together)

**→** [*Warum ist menschliches Gedeihen ein Wettbewerbsvorteil und kein karitatives Add-on?*](https://next.ieb.net/s/compendium/doc/why-is-human-flourishing-a-competitive-advantage-not-a-charitable-add-on-xtZZGwJuZw)

**→** [*Was passiert, wenn wir das wirklich tun? — Freiheit in Schöpfung verwandeln*](https://next.ieb.net/s/compendium/doc/what-happens-if-we-actually-do-this-turning-freedom-into-creation-GUxsIyoAmA)`,
  },
  "compendium/part-2-missions": {
    title: "Teil 2: Missionen",
    markdown: `*Die Missionen*

Teil Eins argumentierte, *warum* ein Next Societal Operating System wünschenswert ist und auf welchem normativen Grund es steht. Teil Zwei wendet sich der schwierigeren Frage zu, *wie* eine Gesellschaft sich koordinieren könnte, um dorthin zu gelangen. Die Hauptordnungslogik, die wir übernehmen, ist Mariana Mazzucatos Mission Economy (Mazzucato, 2021): Statt Transformation der Aggregation von Marktsignalen zu überlassen oder sie auf top-down-Industriepolitik zu reduzieren, setzt ein Missionsrahmen konkrete, zeitlich begrenzte, ergebnisorientierte Ziele, die ambitioniert genug sind, um sektorübergreifende Mobilisierung zwischen öffentlichen Institutionen, privaten Unternehmen, Forschungsgemeinschaften und Zivilgesellschaft zu erfordern — alle in dieselbe Richtung ziehend. Das Apollo-„Moonshot"-Programm ist die kanonische Referenz; neuere Analogien sind die Horizon-Missionen der EU oder die Mission der Stadt Amsterdam, eine zirkuläre Wirtschaft zu werden. Missionen sind weder Prognosen noch Subventionen; sie sind *geteilte öffentliche Probleme, ausgedrückt als Gestaltungsaufträge*, um die herum sich Märkte, Forschungsagenden und regulatorische Instrumente neu ordnen. Für das Next Societal Operating System schlagen wir vier solche Missionen vor: **(1) die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft machen; (2) die ökonomische Architektur jenseits des BIP neu gestalten; (3) Demokratie und Governance für das dritte Jahrtausend erneuern; (4) sicherstellen, dass Forschung sich gemeinsam mit KI weiterentwickelt.** Jede ist für sich eine große Herausforderung; zusammengenommen beschreiben sie die sozioökonomische Ordnung, die ein humanistisches KI-Zeitalter braucht. ![](/assets/wiki/65082b9e9cfe6bc3.png)

Das vorliegende Dokument konzentriert die Tiefe seiner Behandlung auf die Missionen 1 und 2, wobei die Missionen 3 und 4 als begleitende Entwicklungslinien skizziert werden, die in späteren Arbeiten weiterentwickelt werden können. Die Asymmetrie ist bewusst gewählt. Mission 1, die sich der Entwicklung menschlichen Potenzials widmet, oder *Bildung* im Humboldtschen Sinn, ist *der Transformationsmotor* des gesamten Systems. Sie liefert den fruchtbaren Boden, auf dem Gedeihen möglich wird, und die Voraussetzung dafür, dass die anderen Missionen gelingen. Ohne eine Bevölkerung, die mit handlungsbezogener Kompetenz, Selbstwirksamkeit und unternehmerischer Vorstellungskraft ausgestattet ist, bleiben neu gestaltete Kennzahlen Abstraktionen, demokratische Erneuerungen scheitern, und KI-beschleunigte Forschung überholt das menschliche Urteilsvermögen, das sie eigentlich steuern soll. Mission 2, die sich mit der Etablierung der Ökonomie der wünschenswerten Zukunft/Zukünfte befasst, ist der zweite Brennpunkt, weil hier die Next Economy tatsächlich „lebt". Wenn wir nicht festlegen können, wofür wir *anstelle* des BIP optimieren und wie Wertschöpfung, Investition, Preisbildung und Rechnungslegung die Hüterschaft für menschliches und planetares Gedeihen anerkennen sollen, bleibt die Next Economy ein Slogan statt eines Systems. Die Missionen 3 und 4 sind nicht weniger wichtig, da sie das institutionelle Gerüst (Demokratie, Governance, Wissensproduktion) formen, das die Missionen 1 und 2 über die Zeit hinweg ehrlich hält, werden hier aber als Skizzen behandelt, die die Community einladen, sie mitzuentwickeln.

**WOHIN ALS NÄCHSTES**

**→** [*Welche Gestaltungsprinzipien halten die Next Economy zusammen?*](/compendium/what-design-principles-hold-the-next-societal-operating-system-together)

**→** [*Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?*](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

**→** [*Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

**→** [*Mission 3 — Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium)

**→** [*Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?*](/compendium/mission-4-how-should-research-co-evolve-with-ai)`,
  },
  "compendium/what-design-principles-hold-the-next-societal-operating-system-together": {
    title: "Welche Gestaltungsprinzipien halten das Next Societal Operating System zusammen?",
    markdown: `Der Wandel zur Next Economy versteht sich am besten als Portfolio-Verschiebung: weg von der Optimierung für Profitextraktion, hin zur Optimierung für menschliches Gedeihen. Vier Gestaltungsprinzipien halten das System zusammen.

**Bildung als primärer Transformationsmotor.** Kein Sektor unter anderen, sondern das dezentrale Trainingsfeld für Handlungsfähigkeit, das Systemfähigkeiten wie Peer-Production-Kompetenz und unternehmerische Handlungsfähigkeit definiert. Investition in menschliche Fähigkeit ist die Investition mit der höchsten Rendite, die eine Gesellschaft tätigen kann.

**Dezentral, aber interoperabel.** Lokale Autonomie erzeugt Resilienz; offene Standards ermöglichen Zusammenarbeit und Skalierbarkeit ohne monopolisierte Engpässe. Das Internet selbst ist der Machbarkeitsbeweis (Open Knowledge Foundation, 2025). Plurality erweitert dieses Prinzip von Technologie auf Governance und Kultur (Weyl & Tang, 2023).

**Commons + geteilte Güter + private Entfaltung.** Manche Güter funktionieren am besten als Commons oder öffentlich-private Partnerschaften (Bildung, Gesundheit, digitale Kerninfrastruktur). Manche Güter können geteilt werden, um Verschwendung zu reduzieren (Werkzeuge, Fahrzeuge). Privateigentum bleibt wesentlich, wo es Identität, Kultur und individuelle Kreativität ausdrückt.

**Governance, die maschinenlesbar, aber menschlich legitimiert ist.** Regeln sollten maschinenlesbar sein und konsistent ausgeführt werden, während die Verantwortung für Entscheidungen menschlich bleibt. Auditierbarkeit, Nachvollziehbarkeit, Anfechtbarkeit und Teilhabe sind nicht verhandelbare Bedingungen für demokratische Legitimität in einem KI-fähigen Governance-System.

**Regenerativ und relational von Grund auf.** Ein Next Societal Operating System vermeidet nicht bloß Schaden; es stellt aktiv die sozialen und ökologischen Grundlagen wieder her, von denen es abhängt, und bleibt innerhalb von Raworths (2017) sozialen und planetaren Grenzen, statt sie zu überschreiten. Es behandelt auch die Qualität von Beziehungen — zu sich selbst, zu anderen und zu zukünftigen Generationen — als Kerninfrastruktur statt als Nebenprodukt. Langfristige, generationenübergreifende Hüterschaft (Krznaric, 2020) ist daher eine Gestaltungsbedingung, kein Nachgedanke: Institutionen werden teilweise danach beurteilt, ob sie die Optionen derer erweitern oder verengen, die nach uns kommen.

Diese Prinzipien liefern den Boden für vier große Herausforderungen im Geist des Mission-Economy-Denkens (Mazzucato, 2021).

**WOHIN ALS NÄCHSTES**

**→** [*Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären „Geschäft" der Gesellschaft?*](/compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society)

**→** [*Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

**→** [*Mission 3 — Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium)

**→** [*Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?*](/compendium/mission-4-how-should-research-co-evolve-with-ai)`,
  },
  "compendium/mission-1-how-do-we-make-human-potential-development-the-primary-business-of-society": {
    title: "Mission 1 — Wie machen wir die Entwicklung menschlichen Potenzials zum primären \"Geschäft\" der Gesellschaft?",
    markdown: `In einer vollständig KI-fähigen Wirtschaft ist die zentrale produktive Arbeit nicht mehr die Erzeugung von Outputs. Sie besteht darin, fähige, selbstgesteuerte Menschen hervorzubringen. Das klingt offensichtlich, aber die meisten Bildungssysteme verhalten sich immer noch wie Zertifikatsfabriken, die für einen industriellen Arbeitsmarkt konzipiert wurden.

Die Next Economy (und das Next Societal Operating System) braucht eine andere Schlüsselkennzahl: *Human Agency Capacity per capita* — Handlungsfähigkeit pro Kopf. Das bedeutet, Lernumgebungen und Angebote so zu gestalten, dass sie Selbstwirksamkeit, selbstgesteuerte Lernfähigkeit und unternehmerische Kompetenz als Standard-Mindsets und -Verhaltensweisen aufbauen. Der Capability Approach (Sen, 1999; Nussbaum, 2011) und das humanistische KI-Rahmenwerk (Senges et al., 2025) liefern den normativen Boden: *Bildung* (Bildung als lebenslange Kultivierung des ganzen Menschen) ist die Institution, die am direktesten dafür verantwortlich ist, zu erweitern, was Menschen sein und tun können.

### Warum ist Bildung die Schlüsselmission des KI-Zeitalters? Und wie machen wir Handlungsfähigkeit zu Europas entscheidender Fähigkeit im KI-Zeitalter?

Europas KI-Debatte dreht sich fast ausschließlich um das Angebot. Rechenleistung, Kapital, Frontier-Labs, Industriepolitik. All das ist notwendig, nichts davon ist hinreichend. Ein Kontinent kann jede GPU auf dem Markt kaufen und trotzdem verlieren, wenn er zu wenige Menschen und Institutionen hat, die handeln können, während KI alles um sie herum beschleunigt: zu wenige, die initiieren, urteilen, bauen, regieren können. Diese Fähigkeit ist der knappe Input des KI-Zeitalters. Bildung ist der Ort, an dem sie entsteht oder verloren geht. Deshalb kommt Mission 1 zuerst.

Der Punkt ist nicht, Bildung zu einem Instrument geopolitischer Konkurrenz zu machen. Es geht darum anzuerkennen, dass die Souveränität einer Gesellschaft letztlich auf der Handlungsfähigkeit ihrer Menschen und Institutionen beruht. Ohne diese Handlungsfähigkeit bleibt Infrastruktur träge, Regulierung wird theatralisch, und Werte verlieren ihren Träger.

In jeder anderen Domäne, die dieser Ansatz berührt, ist die Wahl zwischen Augmentation und Automatisierung eine Frage der Outputs. Wenn KI menschliche Arbeit in einer Fabrik oder einer Kanzlei ersetzt, verlieren wir Arbeitsplätze oder Qualität, und wir können über den Kompromiss streiten. In der Bildung wirkt dieselbe Wahl eine Ebene tiefer. Sie entscheidet, ob die Fähigkeit zu handeln überhaupt entsteht. ![](/assets/wiki/9a211262b4e32b4a.png)

Selbstwirksamkeit entsteht durch Meisterschaftserfahrungen: Herausforderungen, denen man sich tatsächlich stellt, Probleme, die tatsächlich gelöst werden, Projekte, die tatsächlich abgeschlossen werden (Bandura, 1997). Die Gefahr ist nicht, dass KI Lernende faul macht. Sie ist leiser und ernster als das. Eine schlecht gestaltete KI-Lernumgebung entfernt den produktiven Kampf, durch den sich Selbstwirksamkeit, Initiative und Urteilsvermögen bilden. Sie entfernt ihn unsichtbar, während der oder die Lernende formal auf Kurs bleibt und sich produktiv fühlt. Aufsätze entworfen, Probleme gelöst, Projekte geplant von der Maschine, bevor sich überhaupt Kompetenz gebildet hat. Das Ergebnis ist ein Abschluss mit Zertifikaten und ohne die Fähigkeit zu beginnen.

**Eine Regel sollte daher jede Gestaltungsentscheidung in dieser Mission leiten: KI muss ein Gerüst für Handlungsfähigkeit werden, kein Ersatz für die Erfahrungen, durch die Handlungsfähigkeit entsteht.**

Dasselbe Fehlermuster skaliert. [Europe2031](https://www.google.com/url?q=https://europe2031.ai/&sa=D&source=editors&ust=1782050018709350&usg=AOvVaw18Y9oCObz81a8rTBQElky5) benennt es auf der Ebene eines Kontinents: Eine Gesellschaft kann jedes Verfahren intakt halten, ihre Wahlen, ihre Gerichte, ihre Universitäten, und trotzdem die Fähigkeit verlieren, ihre eigene Zukunft zu gestalten. Oblomowismus funktioniert bei einer Person und bei einer ganzen Gesellschaft auf dieselbe Weise. Beide beginnen am selben Ort zu zerfallen: wo die Handlungsfähigkeit wachsen sollte und es still und leise nie tat.

Deshalb ist Mission 1 der Transformationsmotor des Next Societal Operating System. Neu gestaltete Kennzahlen (Mission 2) bleiben träge Zahlen, solange Menschen nicht danach handeln können. Erneuerte demokratische Instrumente (Mission 3) scheitern ohne Bürger:innen, die Belege abwägen und öffentlich ihre Meinung ändern können. KI-beschleunigte Forschung (Mission 4) überholt das menschliche Urteilsvermögen, wenn sich dieses Urteilsvermögen nicht zuvor irgendwo gebildet hat. Jede andere Mission in diesem Ansatz setzt voraus, was nur diese Mission hervorbringt.

Zugleich verliert die verantwortliche Institution ihr traditionelles Produkt. Wenn KI die Prüfungen bestehen kann, die menschliche Kompetenz zertifizieren, trennen sich Zertifizierung und Fähigkeit. Die Prüfung mag immer noch etwas Wissenswertes testen. Aber sie kann unabhängige menschliche Fähigkeit nicht mehr zertifizieren, es sei denn, die Bewertung verifiziert auch Prozess, Urteilsvermögen, Transfer und Handlungsfähigkeit. Die meisten Bildungsinstitutionen laufen noch wie Zertifikatsfabriken, gebaut für einen industriellen Arbeitsmarkt, optimiert für genau den Output, den KI gerade billig gemacht hat: reproduzierbare Leistung.

### Was ist die Next-Education-Mission?

KI-Sättigung ist eine Frage von Jahren, nicht Jahrzehnten, daher läuft unsere Mission auf zwei Horizonten: einem strategischen Bereitschaftshorizont für die Institutionen, die jetzt entscheiden, und einem generationalen Horizont für die Menschen, die noch geformt werden.

**Bis 2031 hat Europa Human Agency Capacity zu einer strategischen Fähigkeit gemacht.** Jede Schule, Universität, öffentliche Verwaltung und jedes große Weiterbildungssystem nutzt KI, um menschliche Initiative zu erweitern, statt sie zu ersetzen. Jeder öffentliche KI-Einsatz in Bildung und Ausbildung besteht ein Agency-Audit. Und Europa veröffentlicht Handlungsfähigkeits-Indikatoren neben Lese-, Rechen- und KI-Kompetenz.

**Bis 2035 verlässt jeder junge Mensch die formale Bildung, nachdem er mindestens ein echtes Projekt mit Wirkung über das Klassenzimmer hinaus initiiert und abgeschlossen hat.**

Wegpunkte innerhalb dieses Fensters:

**›** **Bis 2027:** Prototypen für Agency-Audits werden in Schulen, Universitäten und öffentlichen KI-Ausbildungsprogrammen erprobt.

**›** **Bis 2028:** praktische Fähigkeit im Umgang mit Frontier-KI wird zur beruflichen Anforderung für leitende Entscheidungsträger:innen im öffentlichen Sektor: Regulierungsbehörden, Richter:innen, Beschaffungsverantwortliche, Universitätsleitungen und andere Führungspersonen des öffentlichen Lebens, deren Entscheidungen den Einsatz von KI prägen.

**›** **Bis 2029:** öffentliche Beschaffung von KI-Lern- und Trainingswerkzeugen erfordert sowohl ein Human-Agency-Audit als auch ein Audit strategischer Abhängigkeit.

### Was meinen wir mit Human Agency Capacity?

Die **psychologische Ebene** ist die Disposition zu handeln: Selbstwirksamkeit, Autonomie, Kompetenz und Verbundenheit (Deci & Ryan, 2000), sowie eine Wachstumsorientierung gegenüber der eigenen Fähigkeit. Validierte Instrumente für all das existieren bereits (Bandura, 1997).

Die **Verhaltensebene** ist das Handeln selbst: initiieren, durchhalten, abschließen, reflektieren, zusammenarbeiten und das Gelernte in einen Kontext übertragen, in dem es nie gelehrt wurde. Diese Ebene zeigt, ob die Disposition real ist. ![](/assets/wiki/86b50e0b08de75c6.png)

Die **Ergebnisebene** ist die Spur, die Handlungsfähigkeit in der Welt hinterlässt: real abgeschlossene Projekte, gegründete Unternehmungen, geleistete zivilgesellschaftliche Beiträge, verfolgtes selbstgesteuertes Lernen, bewältigte berufliche Übergänge, gestartete Community-Initiativen.

Zusammen gelesen, beginnen die drei Ebenen etwas zu werden, das ein System pilotieren, verfolgen und verbessern kann. Die Instrumente sind nicht das Problem; sie zusammenzustellen und sich zu verpflichten, sie zu zählen, ist es. Der Learning Compass der OECD nennt studentische Agency und Co-Agency bereits als Ziele der Bildung für 2030 (OECD, 2019).

Gezählt gehört der Index auf das Beyond-GDP-Dashboard von Mission 2, neben Gesundheits-, ökologische und Wohlbefindensindikatoren (Stiglitz, Sen & Fitoussi, 2009; Sen, 1999; Nussbaum, 2011). Human Agency Capacity pro Kopf ist die Form gesellschaftlichen Reichtums, die Bildung produziert, und die erste neue Messgröße, die das Dashboard in bedeutsamem Maßstab pilotieren kann, weil die Instrumente validiert sind und die Institutionen, um sie zu betreiben, bereits existieren.

### Wie verhindern wir, dass KI das Lernen aushöhlt, das sie berührt?

Ein Instrument trägt diese Mission, nennen wir es das **Agency-Audit**. Für jedes KI-System, das in einem Lern- oder Arbeitskontext eingesetzt wird, wird gemessen, was es mit dem Menschen macht, der es nutzt.

Zuerst kommt das **menschliche Handlungsfähigkeits-Delta**. Initiieren Lernende nach einem Semester mit dem Tool mehr oder weniger? Halten sie länger durch oder geben sie früher auf? Können sie jetzt ohne das Tool etwas, das sie vorher nicht konnten, oder können sie jetzt nicht mehr ohne es auskommen? Dieselbe Technologie erzeugt beide Ergebnisse. Ein KI-Tutor, gebaut als Coach innerhalb eines echten Projekts, baut Fähigkeit auf. Dasselbe Modell, gebaut als Antwortmaschine, entfernt den produktiven Kampf, aus dem Fähigkeit wächst. Das Audit trennt Augmentation von Automatisierung genau an dem Punkt, an dem der Unterschied am meisten zählt.

Europe2031 fügt eine zweite Messgröße hinzu, und sie ist diejenige, die diese Mission zu Souveränitätspolitik macht. Das **strategische Handlungsfähigkeits-Delta** fragt, ob der Einsatz Europas eigene institutionelle Kompetenz, Autonomie und Einflussmöglichkeiten erhöht oder die Abhängigkeit von externen Plattformen, Modellen, Dateninfrastrukturen und geschlossenen Systemen vertieft.

Diese Abhängigkeit lässt sich prüfen. Versteht die Institution das System gut genug, um es zu steuern? Kann sie Anbieter wechseln, ohne ihre Daten, Workflows und angesammelte Kompetenz zu verlieren? Sind Standards offen, Schnittstellen portabel und Ergebnisse anfechtbar? Sammelt sich Lernen innerhalb der Institution an, oder nur innerhalb der Anbieterbeziehung? Schafft der Beschaffungsvertrag Ausstiegsoptionen oder Lock-in? Baut der Einsatz lokale Expertise auf, oder lagert er Urteilsvermögen hinter eine Benutzeroberfläche aus?

Beide Deltas laufen über die gesamte Oberfläche: KI-Tutoren, Schulplattformen, Universitätswerkzeuge, Trainingssysteme im öffentlichen Sektor, Weiterbildungsprogramme. Das Agency-Audit ist die konkrete, messbare Form der Frage, die dieser Ansatz immer wieder stellt: Erweitert KI menschliche Fähigkeit, und für wen? Mit einem hinzugefügten Nebensatz: Erweitert sie Europas Fähigkeit, oder die von jemand anderem?

### Welche bestehenden Modelle zeigen, dass die Mission machbar ist?

Kein Land betreibt dies bisher im nationalen Maßstab. Das ist der Grund, warum es eine Mission ist: Missionen benennen, was noch nicht existiert, und verpflichten sich, es zu bauen. Aber es gibt funktionierende Modelle auf jeder Ebene der Selektivität, was den naheliegenden Einwand von vornherein entkräftet: dass handlungsbasierte Bildung nur für die ohnehin schon Handlungsfähigen funktioniert.

**›** **École 42** betreibt kostenlose Peer-to-Peer-Softwareschulen in vielen Ländern, ohne Lehrer:innen, ohne Vorlesungen und ohne festen Lehrplan, nur Peer-Review und echte Ergebnisse.

**›** **Alemannenschule Wutöschingen**, Gewinnerin des Deutschen Schulpreises, ist eine öffentliche Schule in einer kleinen Stadt, die am Eingang niemanden selektiert: keine festen Klassen, keine Noten, keine Lehrbücher, Schüler:innen gestalten ihre eigenen Lernwege mit Lernbegleiter:innen.

**›** **Minerva University und Olin College** belegen das Modell am selektiven, anspruchsvollen Ende, mit aktiven Lernseminaren, echten Projekten von Anfang an und übertragbarem Denken, das höher geschätzt wird als Stoffvermittlung.

**›** **CODE University of Applied Sciences**: eine staatlich akkreditierte deutsche Hochschule, aufgebaut um projektbasiertes Lernen, selbstgesteuerte Forschung und Unternehmensgründung.

Das Muster über alle vier hinweg ist ein einziger Schritt. Lernen wird als Produktion behandelt, nicht als Konsum. Echte Projekte, schnelles Feedback, Peer-Learning, öffentliche Konsequenzen, stetig wachsende Autonomie. Keines davon ist ein abschließender nationaler Beweis. Jedes ist ein Beleg dafür, dass das Modell den Kontakt mit der Realität übersteht, in einer Dorfschule ebenso wie an einem selektiven College.

Der Einwand verdient trotzdem eine direkte Antwort. Kegans Forschung legt nahe, dass die meisten Erwachsenen unter heutigen Bedingungen nie die selbstverfassende Stufe erreichen (Kegan, 1994). So gelesen, besagt diese Zahl, dass die Mission hoffnungslos ist. Richtig gelesen, besagt sie, dass die Mission groß ist. Kegans Stufen beschreiben, was Umgebungen hervorbringen, nicht, womit Menschen geboren werden; Meisterschaftserfahrungen, Vorbilder und soziale Bestätigung sind Gestaltungsvariablen (Bandura, 1997). Die bindende Beschränkung liegt selten bei den Schüler:innen allein; sie liegt in der Lernarchitektur um sie herum. Die Alemannenschule ist wichtig, weil sie jedes Kind in ihrem Einzugsgebiet aufnimmt. ![](/assets/wiki/c60745323c4000a0.png)

Und die Ökonomie hat sich gerade zugunsten der Mission bewegt. Bloom (1984) zeigte, dass Einzelunterricht klassischen Unterricht um zwei Standardabweichungen übertrifft — ein Ergebnis, das sich kein Schulbudget je leisten könnte zu skalieren. KI macht Meisterschaftslernen zum ersten Mal in der Geschichte erschwinglich. Ob sie als Coach oder als Antwortmaschine ankommt, ist nicht durch die Technologie festgelegt. Es ist eine Gestaltungsentscheidung, die Gesellschaften treffen.

### Wessen Handlungsfähigkeit bauen wir auf, und für welche Art von Europa?

Die unverblümte Form des institutionellen Arguments: Ein Europa, dessen Regulierungsbehörden, Richter:innen, Beamt:innen, Universitätsleitungen und Beschaffungsverantwortliche Frontier-KI nicht kompetent nutzen können, wird Frontier-KI nicht gut regieren. Man kann nicht regulieren, urteilen oder kaufen, was man nie bedient hat. Weiterbildungsprogramme fassen das unter „Kompetenzlücke". Es ist eine Handlungsfähigkeitslücke, und sie ist dringend auf eine Weise, wie es der generationale Horizont nicht ist, weil diese Menschen jetzt entscheiden. Sie zu schließen, ist [*Bildung*](https://www.google.com/url?q=https://en.wikipedia.org/wiki/Bildung&sa=D&source=editors&ust=1782050018717719&usg=AOvVaw26CuTp5uZU9de4BuZjIR8l) über die gesamte Lebensspanne, kein Zertifikatskurs. Eine Implikation führt direkt in Mission 3: deliberative Demokratie setzt Bürger:innen voraus, die ein ausgewogenes Briefing kritisch lesen und öffentlich ihre Meinung ändern können. Das ist eine erlernbare Fähigkeit, was sie zu einer Curriculumsfrage macht.

Und nicht nur Europa. Während wir unsere Anthropologie in Ubuntu verankern, können wir unsere Mission nicht an Europas Grenzen enden lassen. Europa ist der erste Ort, an dem wir diese Mission umsetzen, nicht ihre Grenze. Während Staaten um Energie und Mineralien konkurrieren, ist der Input, der sich wirklich verzinst, menschliche Fähigkeit, und Europas Antwort auf das KI-Zeitalter kann keine Festung sein. Sie muss eine Koalition sein: gemeinsam aufgebaute Fähigkeitsinstitutionen, lokale Eigentümerschaft, geteilte Einflussmöglichkeiten, mit Mittelmächten und insbesondere über die euro-afrikanische Beziehung hinweg.

Der Test für jede solche Partnerschaft ist derselbe, den dieses Kompendium durchgängig anwendet. Erweitert sie Fähigkeiten auf beiden Seiten, oder extrahiert sie menschliches Potenzial in den KI-Stack von jemand anderem? Das ist wieder das strategische Handlungsfähigkeits-Delta, nun im Maßstab von Kontinenten. Ubuntu gibt die einzige dauerhafte Antwort: Ich bin, weil wir sind. Eine Fähigkeit, die so aufgebaut ist, dass eine Seite besitzt und die andere abhängig ist, ist keine Partnerschaft.

**WOHIN ALS NÄCHSTES**

**→** [*Welches Mindset brauchen Menschen, um neben KI zu gedeihen?*](/compendium/what-mindset-do-humans-need-to-thrive-alongside-ai)

**→** [*Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?*](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)

**→** [*Was sind die fünf Ebenen des Transformation Stack?*](https://next.ieb.net/s/compendium/doc/what-are-the-five-layers-of-the-transformation-stack-AgsZaa7bSI)`,
  },
  "compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp": {
    title: "Mission 2 — Wie gestalten wir die ökonomische Architektur jenseits des BIP neu?",
    markdown: `Das BIP ist ein nützliches Rechenwerkzeug, aber ein zunehmend schwacher strategischer Kompass in einer Welt, in der viele digitale Güter sich Grenzkosten nahe null annähern, in der globale Kapitalmärkte in unfassbaren Größenordnungen und Geschwindigkeiten operieren und in der die Hauptrisiken systemisch sind. Die Next Economy braucht einen weiterentwickelten operativen Rahmen — einen, der sowohl philosophisch fundiert als auch für Unternehmensführungen praktisch überzeugend ist.

*Oikonomia*, was die Griechen als die Kunst guter Haushaltsführung betrachteten, ist keine Nostalgie. Es ist eine Rahmung für unser fehlendes Kontrollsystem. Aristoteles' Unterscheidung zwischen *Oikonomia* und *Chrematistik* (Vermögensanhäufung als Selbstzweck) identifiziert genau den kategorialen Fehler der zeitgenössischen Ökonomik. Drei konvergierende Rahmenwerke machen das operativ: ![](/assets/wiki/3aa4be84fb316847.png)

**›** Das **Donut-Modell** (Raworth, 2017) definiert den sicheren und gerechten Raum zwischen der Pflege des sozialen Fundaments und dem Nicht-Überschreiten der ökologischen Obergrenze.

**›** Die **Gemeinwohl-Ökonomie** (Felber, 2010) übersetzt dies in Unternehmensführung: Kapital ist ein Werkzeug, nicht das Ziel.

**›** **Commons-Peer-Production und -Governance** (Ostrom, 1990; Benkler, 2006) zeigt, dass geteilte Ressourcen über Jahrhunderte hinweg nachhaltig geschaffen und verwaltet werden können, ohne Privatisierung oder staatliche Kontrolle. Für die Fälle, die zwischen Markt und Commons fallen, bietet Marktdesign ein ergänzendes Werkzeug: Alvin Roths mit dem Nobelpreis gewürdigte Arbeit zu Matching-Märkten (Roth, 2015) zeigt, dass gut spezifizierte Domänen — der Nierentausch ist das kanonische Beispiel — fair und im großen Maßstab zugeteilt werden können, ohne Preis als entscheidendes Signal zu nutzen. Ihre Kraft ist real, aber begrenzt: Sie funktioniert, wo sich das Problem präzise definieren lässt, nicht als allgemeiner Ersatz für Beratung über Ziele.

Zwei Bewegungen zeigen, wie diese Philosophie bereits in der Unternehmenspraxis übernommen wird, ohne kommerziellen Ehrgeiz zu opfern. Conscious Capitalism (Mackey & Sisodia, 2013) argumentiert, dass Wirtschaft von Natur aus gut ist und dass ihr höchster Ausdruck auf vier Grundsätzen ruht: ein höherer Zweck jenseits des Profits, Stakeholder-Integration, bewusste Führung und eine bewusste Kultur. Unternehmen wie Patagonia, Costco, Southwest Airlines und The Container Store, die nach diesen Prinzipien operieren, haben ihre Branchen finanziell konstant übertroffen und dabei das Vertrauen und die Loyalität aufgebaut, die wettbewerbsfähige Burggräben auf Basis von Intransparenz nicht replizieren können. Beautiful Business (Morris, 2022; Leberecht, 2015) rahmt jedes Unternehmen als eine „fundamentale kreative Reise", deren Kraft auf Integrität, Neugier, Eleganz, Liebe als Bindegewebe und magnetischer Differenzierung ruht. Das sind keine weichen Werte; es sind genau die Fähigkeiten, die KI nicht zur Ware machen kann.

### Wohin verschiebt sich Wert in der KI-Wirtschaft?

 ![](/assets/wiki/b0763a37c673dba2.png)

Märkte um menschliche Lebensbereiche herum zu organisieren — statt um traditionelle Branchen — macht deutlich, wo sich die Wertschöpfung der Next Economy konzentrieren wird. Aufbauend auf Jacobides, Cennamo & Gawers (2018) Theorie von Ökosystemen als eigenständiger Governance-Form, zusammengehalten durch Modularität und nicht-generische Komplementaritäten, kartiert das Ecosystemizer-Framework (Kawohl & Krechting, 2022) zehn Lebensbereiche, und Tabelle 1 unten bewertet ihre relativen Entwicklungspfade in einer KI-gesättigten Wirtschaft: In einfachen Worten ist ein Ökosystem hier eine Menge voneinander abhängiger Produkte und Dienstleistungen, die gemeinsam Wert schaffen und die keine einzelne Firma vollständig besitzt oder kontrolliert — weshalb es aufschlussreicher ist, menschliche Lebensbereiche zu kartieren als traditionelle Branchen.

| Ökosystem-Domäne | Relevanz/Jobs in der Next Economy | Verschiebung des Geschäftsmodells |
|:------------------|:-----------------------------------|:-----------------------------------|
| Gesundheit & Wohlbefinden | Steigend (Alterung + Prävention + KI-Triage) | Behandlungstransaktionen zu Präventionsplattformen + menschlicher Pflege |
| Entfaltung von Potenzial (Bildung) | Stark steigend | Neue Abschlüsse zu Fähigkeitsprodukten: Meisterschaftsnachweise, Ausbildungen, Communitys |
| Persönliche Sicherheit (digital + gesellschaftlich) | Stark steigend | Punktlösungen zu kontinuierlicher Absicherung, Identität, Auditierbarkeit |
| Unterhaltung | Stark steigend | Inhalte (KI/Video/Spiele) zu Live-Shows und realen Erlebnissen |
| Persönliche Mobilität | Gemischt: Effizienz steigt, Arbeit sinkt | Eigentum zu geteilten Flotten, Orchestrierung, Routing |
| Industrie | Output steigt, Arbeit sinkt | Lineare Produktion zu flexiblen, lokalisierten, zirkulären Systemen |
| Wohnen | Gemischt | Architektur, Immobilien, Möbel, Renovierung |
| Konsum | Gemischt | Lebensmittel, Mode, Personal Tech — Verschiebung Qualität > Quantität |
| Beziehungen & Community | Steigend | Matching & Vermittlung zu Mitgliedschaft, Zugehörigkeit, verifizierter Sicherheit |
| Glaube / Achtsamkeit / Sinn | Steigend | Inhalte zu Praxisgemeinschaften, Ritualen, begleiteter Entwicklung |
| Nachhaltigkeit (übergreifend) | Steigend (harte Grenze) | Greentech und ESG-Reporting zu messbarer Zirkularität und regenerativem Betrieb |

Tabelle 1 — Next-Economy-Szenario-Prognose

Das Muster über alle Domänen hinweg: Wert wandert vom Output-Volumen (durch KI verbilligt) hin zu Vertrauen, Fürsorge, kreativer Orchestrierung, Vorstellungskraft und Erlebnis. All diese Aspekte erfordern unreduzierbar menschliche Fähigkeiten — die Qualitäten, von denen sowohl Conscious Capitalism als auch Beautiful Business seit langem argumentieren, dass sie auch die Quellen dauerhaften Wettbewerbsvorteils sind.

Für etablierte Unternehmen hat der Übergang eine vierstufige Logik:

**1.** Identifiziere die Stärken und Schwächen deines aktuellen Geschäftsmodells angesichts der Aussichten der Next Economy. (Wo profitierst du von Lock-in, Intransparenz oder externalisierten Kosten?)

**2.** Definiere deinen Nordstern für 2050 und passe dein Geschäft an die Hüterschaft für die Next Economy an oder erfinde es neu.

**3.** Bewege dich von Produkten zu Ökosystemen. Orchestriere Interoperabilität und Partnerkapazität, statt sie zu horten.

**4.** Energetisiere und schule deine Stakeholder, damit sie die Transformationsreise annehmen.

**WOHIN ALS NÄCHSTES**

**→** [*Wie übersetzt sich „Gedeihen" in Unternehmenskennzahlen?*](https://next.ieb.net/s/compendium/doc/how-does-flourishing-translate-into-business-metrics-4H63nsgFjf) *(Teil Drei) — die Übersetzung der Beyond-GDP-Logik auf Unternehmensebene.*

**→** [*Welcher Transformations-Archetyp passt zu meiner Organisation?*](https://next.ieb.net/s/compendium/doc/which-transition-archetype-fits-my-organisation-In9QshIJbm) *(Teil Drei) — wenn du den Weg entlang des Wertewandels Unternehmen für Unternehmen suchst.*

**→** [*Mission 3 — Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?*](/compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium) *(Teil Zwei) — die Governance-Ebene, die mit der ökonomischen Schritt halten muss.*

### Wie verändert sich die Rolle des Geldes in der Next Economy?

Jahrhundertelang diente Geld als der wirksamste Koordinationsmechanismus der Menschheit. Als Recheneinheit, Tauschmittel und Wertaufbewahrungsmittel baute Finanzkapital die industrielle Welt auf, hob Milliarden aus der Armut und trieb beispiellose technologische Innovation voran. In der heutigen Wirtschaft ist die Maximierung der finanziellen Rendite der logische Nordstern für jedes Unternehmen.

Das entscheidende Merkmal eines freien Marktes ist jedoch seine Fähigkeit, sich an veränderte Realitäten anzupassen. Die Next Economy ist keine Ablehnung der Marktdynamik; vielmehr ist sie die rationale Antwort des Marktes auf die tiefgreifende Verschiebung der Knappheit, die durch künstliche Intelligenz ausgelöst wird.

**Von der Erfolgsbilanz zur Infrastruktur des Gedeihens.** Da KI und Automatisierung die Grenzkosten von Intelligenz, Analyse und Routineproduktion gegen null treiben, betreten wir ein Zeitalter beispiellosen Überflusses in Bereichen, die früher stark begrenzt waren. Wenn Standard-Kopfarbeit zur Ware wird, verliert Geld sein Monopol als ultimativer Differenzierer von Wert. ![](/assets/wiki/c7b1163d8e7b2e78.png)

In der Next Economy reift die Rolle des Geldes. Es wandelt sich von der *ultimativen Erfolgsmessgröße* (der Decke) zur *essenziellen Infrastruktur der Stabilität* (dem Boden).

Wir erkennen an, dass Geld strikt notwendig bleibt. Es ist der Treibstoff, der den Wirtschaftsmotor am Laufen hält. Aber genauso wenig, wie ein Logistikunternehmen nur existiert, um Treibstoff zu horten, existiert ein Next-Economy-Unternehmen nicht allein, um Kapital zu horten. Geld wird als vitales Mittel zu einem höheren Zweck anerkannt: die Entfaltung menschlichen Potenzials und die Hüterschaft komplexer, resilienter Ökosysteme.

**Die Marktdynamik des Übergangs.** *Warum sollten profitgetriebene etablierte Unternehmen die Rolle des Geldes in ihren Organisationen freiwillig ändern?* Die Antwort ist keine moralische Verpflichtung; es ist Wettbewerbsvorteil. Der Übergang zur Next Economy wird bereits im Lauf der Zeit durch kollektives Interesse und positive Marktdynamik vorangetrieben.

**1.** **Die Talentmarkt-Prämie:** Da KI grundlegende Fähigkeiten demokratisiert, verschiebt sich der eigentliche Engpass für Unternehmenserfolg zu einzigartig menschlichen Eigenschaften: Vertrauen, Natalität (die Fähigkeit, wirklich Neues zu initiieren), komplexe Orchestrierung und tiefe Empathie. Die Menschen, die diese höchst hebelwirksamen Fähigkeiten besitzen, werden ihre begrenzte Zeit nicht rein gegen maximierte finanzielle Vergütung eintauschen, besonders sobald ihre grundlegende Stabilität gesichert ist. Sie werden sich zu Organisationen hingezogen fühlen, die die reichsten Umgebungen für Fähigkeitsentfaltung und Gedeihen bieten. Unternehmen, die Geld weiterhin als einzigen Motivationshebel behandeln, erleiden eine schwere Abwanderung von Spitzentalenten an Next-Economy-Konkurrenten.

**2.** **Der Innovationsimperativ:** Wenn Unternehmen sich allein auf finanzielle Extraktion konzentrieren, optimieren sie für das Bekannte und ersticken die psychologische Sicherheit, die für bahnbrechende Innovation nötig ist. Indem sie Kapital als Investition in menschliches Gedeihen behandeln, statt als zu extrahierende Dividende, schaffen Next-Economy-Unternehmen die Bedingungen für langfristige, nichtlineare Innovation. Sie übertreffen etablierte Firmen nicht durch Margendruck, sondern indem sie völlig neue Märkte erfinden.

**3.** **Ökosystem-Resilienz als Risikominderung.** Kluges Kapital scheut systemisches Risiko. Die starre Maximierung kurzfristigen Profits externalisiert oft Kosten auf Gesellschaft und Umwelt und schafft fragile Lieferketten und volatile Märkte. Investor:innen und Marktführer:innen erkennen zunehmend, dass die Ausrichtung von Kapital auf kollektive menschliche und ökologische Interessen die rationalste Form langfristigen Risikomanagements ist.

**Der pragmatische Weg nach vorn.** Für etablierte Unternehmen und konservative Führungskräfte erfordert der Übergang zur Next Economy keine Aufgabe der treuhänderischen Pflicht. Er erfordert, sie zu erhöhen.

Der Kapitalismus entwickelt sich weiter. Die Organisationen, die das nächste Jahrhundert dominieren werden, sind jene, die verstehen, dass Geld nicht mehr das Produkt der Maschine ist. Der wahre Output, die ultimative Quelle von Wertschöpfung und Wettbewerbsvorteilen im KI-Zeitalter, ist eine gedeihende, tief fähige und hoch vertrauenswürdige menschliche Belegschaft. Indem Führungskräfte Finanzkapital neu ausrichten, um Humankapital zu dienen, können sie die positive Marktdynamik der Next Economy nutzen und sicherstellen, dass ihre Organisationen nicht nur profitabel, sondern zutiefst relevant bleiben.

**WOHIN ALS NÄCHSTES**

**→** [*Wie übersetzt sich „Gedeihen" in Unternehmenskennzahlen?*](https://next.ieb.net/s/compendium/doc/how-does-flourishing-translate-into-business-metrics-4H63nsgFjf)

**→** [*Wohin verschiebt sich Wert in der KI-Wirtschaft?*](/compendium/mission-2-how-do-we-redesign-economic-architecture-beyond-gdp)`,
  },
  "compendium/mission-3-how-do-we-upgrade-democracy-and-governance-for-the-third-millennium": {
    title: "Mission 3 — Wie erneuern wir Demokratie und Governance für das dritte Jahrtausend?",
    markdown: `Kapazität im öffentlichen Sektor — insbesondere die Fähigkeit, öffentlich-private Partnerschaften als Missionen mitzugestalten und mitzuführen — wird zur strategischen Priorität in einer vollständig KI-fähigen Wirtschaft. Sie wird zum Unterschied zwischen geteiltem Wohlstand und gescheiterten Staaten. Wenn Rules as Code und Rulemapping Bürokratie schneller und Entscheidungen gerechter machen, werden Regierungsfunktionen wie Genehmigungen, Compliance, Leistungsverwaltung, Beschaffung, Justiz und Teilhabe wichtiger, nicht weniger wichtig.

### Demokratische Teilhabe erneuern

Mehrere Instrumente haben sich als Mittel bewährt, um Entscheidungsqualität und Bürger:innenbeteiligung zu verbessern:

**›** **Liquid Democracy** — die Delegation von Stimmen an vertrauenswürdige Personen zu bestimmten Themen — kann informierte Entscheidungsdichte und Teilhabe gleichzeitig erhöhen. Die Umsetzung von Liquid Feedback durch die deutsche Piratenpartei ab 2010, Taiwans digitaler Konsultationsprozess vTaiwan (der mit über 200.000 Teilnehmenden erfolgreich die Regulierung von Uber und der Plattformökonomie mitgestaltete) und mehrere akademische Analysen von Liquid-Delegation-Mechanismen zeigen, dass der Ansatz bei korrekter Umsetzung den Informationsgehalt von Politik und die Bürger:innenbeteiligung erhöht (Blum & Zuber, 2016; Ford, 2002).

**›** **Quadratic Voting** (Lalley & Weyl, 2018) reduziert extremistische Mehrheitsentscheidungen, indem es mehrfachen Stimmen progressive Kosten zuweist und Minderheitspräferenzen angemessenes Gewicht gibt.

**›** **Deliberative Demokratie** — zufällig ausgewählte, informierte Bürger:innen, die zusammenkommen, um ihre Ansichten zu teilen — hat in mehr als einem Dutzend Ländern gezeigt, dass informierte zivile Selbstbestimmung klügere Entscheidungen hervorbringt als parlamentarisches Kuhhandeln. Stanfords Deliberative Democracy Lab, geleitet von James Fishkin und Alice Siu, hat über 150 Deliberative-Polling-Experimente in mehr als 50 Ländern durchgeführt und dabei durchgängig signifikante Entpolarisierung und differenziertere politische Präferenzen nach der Deliberation festgestellt. In den wegweisenden „America in One Room"-Experimenten verdoppelte sich die Zufriedenheit mit der Demokratie unter republikanischen Teilnehmenden von 24 % auf 50 % nach einem Wochenende strukturierter Deliberation (Fishkin et al., 2021). Eine Folgestudie aus 2024 bestätigte, dass diese Einstellungsänderungen über die Deliberationsveranstaltung hinaus Bestand haben (Fishkin et al., 2024). ![](/assets/wiki/f2c77683a400e37c.png)

Ein kritischer Ermöglicher all dieser partizipativen Ansätze ist die Qualität und Ausgewogenheit der Informationen, die Teilnehmende erhalten. Fishkins Methode beruht zentral auf sorgfältig ausbalancierten Briefing-Materialien — Dokumenten, die die stärksten Argumente für und gegen jede politische Option darstellen, von allen Parteien auf Genauigkeit und Fairness geprüft, bevor sie verteilt werden. Wikipedias Neutral-Point-of-View(NPOV)-Richtlinie bietet ein skalierbares Modell, um sich auf faktische „Grundwahrheiten" zu einigen, die als Basislinie in propagandaanfälligem Online-Diskurs dienen können. NPOV-artige Briefing-Normen über Medien und zivilgesellschaftliche Räume hinweg weiterzuentwickeln und zu institutionalisieren, ist eines der mächtigsten strukturellen Instrumente, um den Einfluss algorithmischer Polarisierung und Desinformation auf kollektive Entscheidungsfindung zu verringern. Es lohnt sich, den Anspruch klar auszusprechen: Das Ziel ist nicht bloß, Bürger:innen zu konsultieren, sondern von Teilhabe zu echter kollaborativer, mitgestaltender Entscheidungsfindung überzugehen, bei der Betroffene helfen, die Optionen zu formen, statt nur auf sie zu reagieren.

Plurality (Weyl & Tang, 2023) erweitert dies weiter: richtig gestaltete digitale Technologie kann Vielfalt echte Stimme geben, statt sie zu majoritärem Kompromiss oder Winner-takes-all-Szenarien zu verflachen. Die architektonischen Zutaten sind: vielfältige Communitys, die über offene Standards interoperieren, an gemeinsamen Herausforderungen zusammenarbeiten, ohne lokale Eigenheit aufzugeben. Das ist das politische Analogon zum dezentral-aber-interoperabel-Paradigma, das für Technologiearchitektur diskutiert wurde.

### Rules as Code: Recht ausführbar machen

Rules as Code ist ein progressives Innovationsprojekt der OECD und vieler Länder, das darauf abzielt, maschinenlesbare Kodifizierungen von Gesetzen, Richtlinien und Verwaltungsverfahren zu schaffen, um die Effizienz und Wirksamkeit von Bürokratie zu erhöhen. Frühe Umsetzungen in Deutschland, Frankreich, den Niederlanden, Neuseeland, Australien und Singapur zeigen automatisierte Compliance-Prüfung, transparente Entscheidungssysteme und substanzielle Effizienzgewinne. Gerechte Steuerverteilung, Sozialleistungsentscheidungen in nahezu Echtzeit und Mechanismen wie Tobin-Steuern auf Finanztransaktionen zur Finanzierung globaler Gemeingüter werden durch diese Infrastruktur praktisch erreichbar (OECD, 2020). In Deutschland hat die Bundesagentur für Sprunginnovationen (SPRIND) in „Rulemapping" investiert, um verworrene Regulierung in navigierbare, maschinenlesbare Struktur zu verwandeln. ![](/assets/wiki/96fe9d1eee186055.png)

Die rechtlichen und Governance-Anforderungen dieser Mission sind nicht verhandelbar: *Auditierbarkeit* und menschliche Rechenschaftspflicht für jede Regelanwendung; *Nachvollziehbarkeit* (Bürger:innen müssen verstehen können, warum eine Entscheidung geschah); *Anfechtbarkeit* (ein erschwinglicher Weg, Ergebnisse anzufechten); und *Teilhabe* an Regelerstellung und Governance im großen Maßstab. Diese müssen andere Missionsziele überstimmen.

**WOHIN ALS NÄCHSTES**

**→** [*Wie sollte sich Technologie zur menschlichen Intelligenz verhalten?*](/compendium/how-should-technology-relate-to-human-intelligence)

**→** [*Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?*](/compendium/mission-4-how-should-research-co-evolve-with-ai)

**→** [*Welchen Widerstand sollte ich erwarten, und wie begegne ich ihm?*](https://next.ieb.net/s/compendium/doc/what-resistance-should-i-expect-and-how-do-i-address-it-kHdzYOGQwk)`,
  },
  "compendium/mission-4-how-should-research-co-evolve-with-ai": {
    title: "Mission 4 — Wie sollte Forschung sich gemeinsam mit KI weiterentwickeln?",
    markdown: `Wenn transformative KI die Next Economy vollständig ermöglicht hat, wird Forschung sowohl zum größten Hebel als auch zur größten Risikofläche. Wie besprochen, wird sich die ökonomische Agenda über Wachstum hinaus erweitert haben; wir werden eine Forschungsagenda mit entscheidenden Themen wie Vermögensverteilung, Machtkonzentration, Informationsintegrität, Sicherheit und den Übergangsdynamiken haben, die gesellschaftliche Krisen auslösen können.

### Duale Finanzierungsarchitektur

Für große, langfristige Probleme — Klimaanpassung, Vorsorge im Bereich öffentliche Gesundheit, resiliente Infrastruktur, Neugestaltung von Bildungssystemen —, die geduldiges Kapital und Koordination erfordern, ergeben missionsgetriebene öffentlich-private Partnerschaftsinvestitionen am meisten Sinn. Das ist nicht Staat gegen Markt; es ist ein öffentlich-privates Portfolio (Mazzucato, 2013).

Offene Wissenschaft und geteilte Forschungsinfrastruktur werden zur Standardwahl, wenn KI-Systeme zu einem Kernforschungssubstrat werden, da der Zugang zu Rechenleistung, Daten und Evaluationswerkzeugen bestimmt, wer Erkenntnisse produzieren kann. Eine öffentliche und interoperable KI-Forschungsinfrastruktur — die Rechenkredite, geteilte Benchmarks, offene Repositorien und Replizierbarkeitsanforderungen bietet — ist essenziell für Forschung zu Fragen von politischem und systemischem Interesse. Das von Romer (1990) etablierte Prinzip gilt weiterhin: Wissen ist nicht-rivalisierend; je mehr es geteilt wird, desto mehr Wert schafft es.

### Wie arbeiten Forschende mit KI?

KI beschleunigt Literaturkartierung, Hypothesenbildung, Simulation und Teile des Experimentierens. Aber das erhöht die Prämie auf epistemische Disziplin, statt sie zu verringern: Reproduzierbarkeit, die Sicherung der Datenintegrität und die Governance von Modellverhalten. Forschung im Next Societal Operating System ähnelt weniger einsamer Genie-Arbeit und mehr Mensch-KI-Koproduktion innerhalb gut geführter kollaborativer Pipelines, im Einklang mit der Peer-Production-Logik von Plurality.

Die unersetzliche Rolle der menschlichen Forscherin oder des menschlichen Forschers ist teleologisch und kontextuell: *Was ist die richtige Frage? Welche Werte leiten die Suche? Was sind die Implikationen eines Befunds für reale Menschen und Communitys?* Das ist das Organ der Natalität, das KI nicht ersetzen kann. Es ist auch verkörpert und situiert: Eine forschende Person spürt die Bedeutung für bestimmte Menschen und Orte auf eine Weise, wie es ein Modell nicht tut — ein weiterer Grund, warum die Wahl der Frage nicht vollständig delegiert werden kann.

**WOHIN ALS NÄCHSTES**

**→** [*Was kann KI nicht leisten, und warum ist das wichtig?*](/compendium/what-can-ai-not-do-and-why-does-that-matter) *(Teil Eins) — die teleologische Rolle der menschlichen Forschenden ist ein spezifischer Fall der dort genannten unreduzierbaren menschlichen Fähigkeiten.*

**→** [*Warum ist menschliches Gedeihen ein Wettbewerbsvorteil und kein karitatives Add-on?*](https://next.ieb.net/s/compendium/doc/why-is-human-flourishing-a-competitive-advantage-not-a-charitable-add-on-xtZZGwJuZw) *(Teil Drei) — epistemische Disziplin und Urteilsvermögen sind genau die Fähigkeiten, die KI im großen Maßstab nicht zur Ware machen wird.*

**→** [*Was passiert, wenn wir das wirklich tun? — Freiheit in Schöpfung verwandeln*](https://next.ieb.net/s/compendium/doc/what-happens-if-we-actually-do-this-turning-freedom-into-creation-GUxsIyoAmA) *(Teil Drei) — die Forschungsagenda ist der Ort, an dem die Bildungs-Erneuerungs- und die demokratischen Teilhabe-Fäden letztlich zusammenlaufen.*`,
  },
  "compendium/part-3-playbooks": {
    title: "Teil 3: Playbooks",
    markdown: `*Playbook für die Next-Economy-Mission*`,
  },
  "compendium/references": {
    title: "Quellen",
    markdown: `Agüera y Arcas, B. (2025). What is intelligence? MIT Press.

Arendt, H. (1958). The human condition. University of Chicago Press.

Agrawal, A., Brynjolfsson, E., & Korinek, A. (2025). A research agenda for the economics of transformative AI. NBER Working Paper 34256.

Aristotle. Politics. Oxford University Press, 1998.

Baecker, D. (2007). Studien zur nächsten Gesellschaft. Suhrkamp.

Baecker, D. (2018). 4.0 oder Die Lücke die der Rechner lässt. Merve Verlag.

Bandura, A. (1997). Self-efficacy: The exercise of control. Freeman.

Beckert, J. (2016). Imagined futures: Fictional expectations and capitalist dynamics. Harvard University Press.

Benkler, Y. (2006). The wealth of networks. Yale University Press.

Blum, C., & Zuber, C. I. (2016). Liquid Democracy: Potentials, problems and perspectives. Journal of Political Philosophy, 24(2), 162–182.

Bregman, R. (2017). Utopia for realists. Little, Brown.

Bridle, J. (2022). Ways of being. Farrar, Straus and Giroux.

Castells, M. (1996). The rise of the network society. Blackwell.

Castells, M. (2009). Communication power. Oxford University Press.

Centola, D. (2018). How behavior spreads: The science of complex contagions. Princeton University Press.

Coyle, D. (2014). GDP: A brief but affectionate history. Princeton University Press.

Deci, E. L., & Ryan, R. M. (2000). The "what" and "why" of goal pursuits. Psychological Inquiry, 11(4), 227–268.

Dennett, D. C. (2017). From bacteria to Bach and back. W. W. Norton.

Engelbart, D. (1962). Augmenting human intellect: A conceptual framework. Stanford Research Institute.

European Commission (2021) The communities of practice playbook

Felber, C. (2010). Die Gemeinwohl-Ökonomie. Deuticke.

Fishkin, J. S. (2018). Democracy when the people are thinking. Oxford University Press.

Fishkin, J., Siu, A., Diamond, L., & Bradburn, N. (2021). Is deliberation an antidote to extreme partisan polarization? American Political Science Review, 115(4), 1464–1481.

Fishkin, J., Bolotnyy, V., Lerner, J., Siu, A., & Bradburn, N. (2024). Can deliberation have lasting effects? American Political Science Review.

Ford, B. (2002). Delegative democracy. Unpublished manuscript, MIT.

Frankl, V. E. (1959). Man's search for meaning. Beacon Press.

Gedeon, S. (2024). Entrepreneurial Life Design. Springer.

Goncharov, I. (1859/1915). Oblomov. Various editions.

Hooks, B. (2001). All About Love: New Visions. Harper Perennial.

Hooks, B. (2004). The will to change: Men, masculinity, and love. Atria Books.

Illich, I. (1973). Tools for conviviality. Harper & Row.

Inayatullah, S. (2023). The futures triangle: Origins and iterations. World Futures Review, 15(2-4), 112-121.

Jacobides, M. G., Cennamo, C., & Gawer, A. (2018). Towards a theory of ecosystems. Strategic Management Journal, 39(8).

Kawohl, J., & Krechting, D. (2022). Ecosystemize your business. DBU.

Kegan, R. (1994). In over our heads. Harvard University Press.

Krznaric, R. (2020). The good ancestor: How to think long term in a short-term world. The Experiment.

Wenger, E. (1998). Communities of practice: Learning, meaning, and identity. Cambridge University Press.

Lalley, S. P., & Weyl, E. G. (2018). Quadratic voting. AEA Papers and Proceedings, 108, 33–37.

Leberecht, T. (2015). The business romantic. Harper Business.

MacKenzie, D. (2006). An engine, not a camera: How financial models shape markets. MIT Press.

Mackey, J., & Sisodia, R. (2013). Conscious capitalism. Harvard Business Review Press.

Mazzucato, M. (2013). The entrepreneurial state. Anthem Press.

Mazzucato, M. (2021). Mission economy. Allen Lane.

Morris, S. (2022). The beautiful business. Conscious Capitalism Press.

Nussbaum, M. C. (2011). Creating capabilities. Harvard University Press.

OECD. (2020). Cracking the code: Rulemaking for humans and machines. OECD Publishing.

Open Knowledge Foundation Deutschland. (2025). From software to society.

Ostrom, E. (1990). Governing the commons. Cambridge University Press.

Pinker, S. (2018). Enlightenment now. Viking.

Polak, F. (1955). The image of the future. Elsevier.

Raworth, K. (2017). Doughnut economics. Chelsea Green.

Rawls, J. (2001). Justice as fairness: A restatement. Harvard University Press.

Rawls, J. (2005). Political liberalism: Expanded edition. Columbia University Press.

Robson, D. (2022). The expectation effect. Henry Holt.

Romer, P. M. (1990). Endogenous technological change. Journal of Political Economy, 98(5), S71–S102.

Rosa, H. (2005). Beschleunigung: Die Veränderung der Zeitstrukturen in der Moderne. Suhrkamp.

Rosa, H. (2019). Resonance: A sociology of our relationship to the world. Polity.

Roth, A. E. (2015). Who gets what — and why. Houghton Mifflin Harcourt.

Rüger, S. (2026). Communities in the age of AI: Weaving the human thread. LinkedIn Pulse.

Schulz von Thun, F. (2021). Erfülltes Leben: Eine kleine Philosophie des guten Lebens. Hanser.

Seligman, M. E. P. (2011). Flourish. Free Press.

Sen, A. (1999). Development as freedom. Anchor Books.

Senges, M., Ilves, M., Dolderer, M., & Gürtler, D. (2025). AI to unleash our human potential. Institute of Electronic Business, UdK Berlin. SSRN: 5501838.

Senges, M., & Maisch, B. (forthcoming). Mindset Alchemy. In Entrepreneurial Life Design. Springer.

SPRIND (Federal Agency for Disruptive Innovation). (2024). Rulemapping.

Tutu, D. (1999). No future without forgiveness. Doubleday.

UNESCO. (2026). Education financing benchmarks and guidance. UNESCO.

Weyl, E. G., & Tang, A. (2023). Plurality: The future of collaborative technology and democracy.

Wheatley, M., & Frieze, D. (2006). Using emergence to take social innovation to scale. The Berkana Institute.

Wright, E. O. (2010). Envisioning real utopias. Verso.

Zuboff, S. (2019). The age of surveillance capitalism. PublicAffairs.`,
  },
};
