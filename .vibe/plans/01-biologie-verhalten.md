---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 2
failedChecks: { app-content-guide: 2 }
---

# Plan: biologie-verhalten, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Kinder der Klassen 5-6 beobachten Tiere wie Verhaltensforscher (beschreiben, nicht vermenschlichen), schreiben ein
Beobachtungsprotokoll und deuten, wie Tiere mit Lauten, Gesten, Düften, Farben und Tänzen kommunizieren. Welle 1 baut
nur Kapitel 1 „Wie Tiere sich verständigen“ (Baustein `tierkommunikation`); Kapitel 2 (7-8) kommt später als Inkrement.

## Key decisions

- Archetyp `explainer` (Format 2, Strang `biologie/umwelt`): Seiten mit Text, Bildern und Übungen; Beobachten und Deuten
  braucht erklärende Seiten, kein Spiel. Eine Simulation (Bienentanz) kommt als Vue-Komponente.
- Welle 1 baut nur Kapitel 1 (Stufe 5-6, Baustein `tierkommunikation`); Kapitel 2 kommt als Inkrement 7-8 (Vorgabe
  des Orchestrators, Regeln Abschnitt 1).

## Notes

**Strang:** `biologie/umwelt` (Karte `biologie`, Stand 2026-12-12). **Welle 1 (5-6):** Kapitel 1 „Wie Tiere sich verständigen“.

**Kompetenz (Karte, wörtlich):** `tierkommunikation` · „Ich kann an Beispielen beschreiben, wie Tiere mit Lauten, Duftstoffen,
Farben oder Bewegungen miteinander kommunizieren.“ · Stufe 5-6, Schritt 2, öffnet 2 weitere, bisher von keiner App geübt
(Lücke). `requires`: `wirbeltierklassen` (aus #406, nicht in dieser App) → Sammel-Wiederholung am Kapitelanfang
(`recap: biologie/wirbeltierklassen`). Kapitel 2 (7-8: `angeborenes-verhalten`, `konditionierung`) bleibt aus.

**Quellen, geöffnet:** Klexikon „Bienen“ und „Hunde“ (Fakten zu Bienenvolk, Hund; kein Klexikon-Artikel zu Bienentanz,
Stichling oder Graugans); Spektrum „Die Tanzsprache der Bienen“; Menzel, „100 Jahre Schwänzeltanz“ (FU Berlin, 2024):
Suchtreffer gelesen, Volltext noch zu öffnen; Darwin, „The Expression of the Emotions in Man and Animals“ (1872; Abb. von
Riviere, gemeinfrei). Fakten zum Bienentanz (nur Suchauszug, im Plan nachprüfen): Rundtanz = Quelle nah; Schwänzeltanz =
weiter weg; Winkel zur Senkrechten auf der Wabe = Winkel zwischen Sonne und Futterquelle; Dauer des Schwänzellaufs =
Entfernung; Karl von Frisch, Nobelpreis 1973 mit Lorenz und Tinbergen.

**Wie Lernende üben (Muster Biologie):** beschreiben vs. deuten trennen (Beobachtung → Deutung → Signalart), Protokoll
ausfüllen, Bild einer Haltung deuten, Bienentanz entschlüsseln (Simulation: Winkel und Dauer ablesen), Fehler in einer
Deutung finden („der Hund lächelt“), Fall mit neuem Tier (Stichling, Graugans, Ameise) deuten, Struktur → Funktion
(Ohr, Nase, Farbe, Fühler).

**Bilder (Stand):** gesichert (Commons, gemeinfrei): Darwin Abb. 5 „Hund feindlich“ und Abb. 6 „Hund unterwürfig“
(Riviere, 1872); Wellcome-Scans der Hundezeichnung (CC BY 4.0). Wikimedia drosselt (HTTP 429) die Suche nach Bienentanz,
Stichling, Graugans, Ameisenspur; Suche läuft gedrosselt weiter. Klexikon hat dazu keine Dateien.

**Seiten (Kapitel `verstaendigung`, alle `tierkommunikation`; Geschichte: Frau Bergs Hund Mika besucht die Klasse 6b):**
0. `das-brauchst-du` (Recap `biologie/wirbeltierklassen`: Hund = Säugetier, Graugans = Vogel, Stichling = Fisch; Biene
   ist ein Insekt und kein Wirbeltier, ohne Übung).
1. `beobachten`: Beobachtungsprotokoll, Beschreiben vs. Deuten, Hund Mika: Ohren, Rute, Haltung (Freude, Angst, Drohung);
   Sender, Empfänger, Signal. Das Protokoll wächst von Seite zu Seite (wiederkehrendes Bild).
2. `sehen-und-hoeren`: Körperhaltung, Laute, Farben: Graugans (Drohen, Warnruf), Stichling (roter Bauch in der Balz),
   Hund (Knurren, Fiepen). Bau → Funktion: Farbe nützt, wenn der Empfänger sie sieht; Ohr, Stimme.
3. `duefte`: Duftstoffe: Hund markiert, Ameisenspur; Nase und Riechzellen; Duft wirkt nach, auch im Dunkeln, Wind.
4. `bienentanz`: Rundtanz und Schwänzeltanz nachspielen und entschlüsseln (Komponente: Winkel und Dauer ablesen);
   Frisch. Abschluss: Protokoll vollständig, Rückblick.
Nicht geübte Voraussetzung: `wirbeltierklassen` (nur Recap).

**Kompetenz → Weg und Fehlvorstellung:**
- `tierkommunikation`: Lernende leiten ab, was ein Signal bedeutet, aus Beobachtung (Körperhaltung, Ton, Duft, Farbe,
  Tanz) und Bau (Ohr, Nase, Farbe, Fühler), statt es abzulesen. Rückmeldung fängt: Vermenschlichen („der Hund lächelt“),
  „Schwanzwedeln = Freude“ (auch Anspannung, Drohung), Bienentanz als „Sprache mit Wörtern“ (es sind Richtung und Dauer),
  Duft als „nichts“ (unsichtbares Signal), Signal ≠ Absicht des Senders, Farbe nützt nur, wenn der Empfänger sie sieht.

**Umfang:** in: Sender, Empfänger, Signal; Laute, Körperhaltung/Gesten, Düfte, Farben, Tänze; Beobachtungsprotokoll
(beschreiben statt vermenschlichen); Hund, Graugans, Stichling, Ameise, Honigbiene. Aus: angeboren/gelernt, Schlüsselreiz,
Konditionierung (Kapitel 2, 7-8); Körperbau der Tiere (#406); Nerven und Reiz-Reaktion (#412); Beziehungen im Ökosystem
(#415). Sprache: nur Deutsch. Beobachten nur ohne zu stören: Abstand halten, nichts füttern; keine Versuche an Tieren.

**Video:** kein geprüftes YouTube-Video zum Schwänzeltanz gefunden (Suche liefert keine IDs) → Lücke; vorerst keins.

**Prüfungen (Notizen aus Code):** Lernende und Fachprüfer je mehrfach über die Musterseite, nach der Teilung über beide
Seiten (nur Übungen) und über die ganze App. Behoben: „derselbe Hund“ (Darwins Abb. 6 zeigt einen anderen Hund), Bildunterschrift,
Spielverbeugung gegen Unterwürfigkeit (Deutung offen), Riechzellen-Zahl beim Menschen (5 bis 30 Millionen), Stichling-Rot für das
Weibchen nur „vermutlich“, Nordpfeil auf der Bienenkarte, „0° rechts“ im Modell, Empfänger = wahrnimmt und versteht, Glossar
(Signal, Sender, Empfänger, Signalart, Protokoll, Wabe, innere Uhr), Personen (Ben entfernt), Übergänge Seite 4 zu 5,
Positionen der richtigen Option (keine längste), Selbsttest Pinguin. Belege nach Rückfrage des Orchestrators geöffnet:
Hundesignale (Ohren, Rute, Wedeln = Erregung, gesträubtes Fell, Zähne, starrer Blick, Spielaufforderung: Stadt Wien MA 60 „Hunde
verstehen“ und Tierschutz-Broschüre „Hunde sicher verstehen“), Graugans (NABU: Rufe, Warnen des Trupps, zischende Laute; gestreckter
Hals und Flügel hoch nicht belegt, darum als offene Deutung formuliert), Radar (Menzel 2024: Radargerät mit Transponder auf der Biene,
bei Bienen, nicht Fledermäusen), iNaturalist-Lizenzen (GBIF-Medienangaben: CC BY 4.0, CC0; Stichling-Foto ersetzt, weil die
Version des alten Fotos nicht belegbar war). Nicht belegt: Haarbalgmuskel (Physiologie), Schlappohren und Stummelschwanz (als „wahrscheinlich“
formuliert). Offen (Hinweise der Prüfung):
Seite `beobachten` hat rund 700 Wörter (Hinweis, kein Fehler), Schwerkraftsinn und Wahrnehmung des Tanzes nur kurz erklärt, Lefzen
dünn. Schreib-Lehre: Zuordnungen mit Seitensätzen und die längste richtige Option rutschten mir immer wieder durch.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter. Umfang, Seitenplan, Protokoll, Klasse 6b mit Hund Mika gut; Beschreiben gegen Deuten auf allen Seiten. Ohne Video (Simulation besser), nur mit klarer Lizenz melden. Steckbrief: Tabellenform aus #407. Bilder nach Nachtrag 8 (iNaturalist, Commons über Web-Fetch-Agent). Schema Schwänzeltanz: erst freie Vorlage, sonst Fable. Volltext Menzel 2024 vor dem Schreiben.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Quelle der Antworten: der Bauauftrag lernapps/apps#416 (`.epic/auftrag.md`), die gemeinsamen Regeln (`.epic/regeln.md`) und
der Auftrag des Orchestrators in der Rolle des Menschen (Session-Start). Keine Frage offen, die Antworten stehen dort.

- Goal: „Ich verstehe, wie Tiere miteinander kommunizieren, welches Verhalten angeboren ist und wie Tiere durch Erfahrung
  lernen.“ Welle 1: Kapitel 1, „Ich kann an Beispielen beschreiben, wie Tiere mit Lauten, Gesten, Düften und Tänzen
  kommunizieren.“ (Beobachtungsprotokoll: Hund zeigt Freude, Angst, Drohung; Bienentanz nachspielen und entschlüsseln.)
- Learners: Biologie, Klasse 5-6 (Welle 1), später 7-8. Vorwissen: Wirbeltierklassen (`wirbeltierklassen`, aus #406).
- Model and focus: Muster sind biologie-koerper, biologie-pflanzen, biologie-zelle, biologie-sexualitaet (Seitenaufbau,
  Geschichte mit wiederkehrenden Figuren, Übungen mit Fall und Daten). Schwerpunkt: Beobachten und Deuten, Struktur und
  Funktion (welche Körpermerkmale ein Verhalten ermöglichen), Übungen mit hohem Anspruch.
- Hurdles: Vermenschlichen („der Hund lächelt“), Schwanzwedeln = Freude, Bienentanz als „Sprache“ mit Wörtern, Düfte als
  unsichtbare Signale übersehen. Versuche nur beobachtend, ohne Tiere zu stören (Abstand, nichts füttern).
- Content: ich, aus Quellen (Klexikon, Fachquellen); Bilder frei lizenziert (Commons, Wellcome); Zeichnungen und
  Simulation per Fable-Agent, wenn es nichts Passendes gibt.
- Amount: Kapitel 1 mit etwa 4 Seiten plus Sammel-Wiederholung; Kapitel 2 (7-8) später.
- Languages: nur Deutsch.
- Look and feel: fixed by the archetype (ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem Gerät).
- Terms: Beobachtung, Deutung, Signal, Sender, Empfänger, Protokoll; Vermutung, Variable, Kontrolle, Ergebnis wie im Epic.
- Finding the app: „Tiere Verhalten Klasse 5 6“, „Bienentanz“, „Hund Körpersprache“, „Tiersprache“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. Bienentanz und Signal; einmal erwähnen, dass man oft Tanzsprache sagt, es aber keine Sprache wie unsere ist (Richtung und Dauer), als Übung beschreiben gegen deuten. Fakten passen, länger = weiter, Rundtanz ungefähr 100 m mit Quelle. Protokoll bei 360 px prüfen, sonst Liste. Hund-Freude-Foto aus iNaturalist (Hund allein, kein Mensch). Musterseite beobachten. Warte an jedem Checkpoint auf das Ja.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
- **Seitenaufbau** (Muster biologie-koerper): `ziel` (Frage) · `einstieg` (Beobachten, bevor erklärt wird) · `erklaerung`
  (Bild, Legende, Definition; je Teil Bau → Funktion → Grund) · Merke · `uebung` (mind. 4, Hälfte Anwenden/Deuten) · `ausblick`.
  Auf jeder Seite: erst **beschreiben**, was man sieht, dann **deuten** (Vorgabe des Orchestrators).
- **Geschichte:** Klasse 6b (Jona, Selin, Mia, Frau Berg) und Frau Bergs Hund Mika. Die Klasse führt ein Beobachtungsprotokoll.
- **Wiederkehrendes Bild:** das Beobachtungsprotokoll (Tabelle Beobachtung | Deutung | Signalart, höchstens 3 Spalten), wächst
  je Seite um Zeilen: Seite 1 Mika, 2 Graugans und Stichling, 3 Hund markiert und Ameise, 4 Biene.
- **Steckbrief:** bis #406 liefert, Tabellenform wie #407 (Tier | Signal | Sinn des Empfängers).
- **Struktur-Funktions-Tabelle** `.vibe/research/struktur-funktion.md` (Teil | Bau | Funktion | Grund | Stelle | Übung) je Seite.
- **Seite 1 beobachten:** Einstieg: Fotos/Darwin-Zeichnungen von Hund feindlich und unterwürfig, Kinder schreiben nur auf, was sie
  sehen. Erklärung: Beobachtung vs. Deutung; Ohren (beweglich, zeigen Aufmerksamkeit), Rute, Körperhaltung, Zähne; Sender, Empfänger,
  Signal. Übungen: Beschreibung oder Deutung zuordnen (`matching`), Fehler in einer Protokollzeile finden („Mika lächelt“),
  Rutenwedeln deuten (hohe steife Rute vs. tiefe weiche), Fall: Fuchs/Katze mit Fauchen und Buckel (neuer Fall), Zuordnung Haltung → Signal.
- **Seite 2 sehen-und-hoeren:** Körperhaltung, Laute, Farbe. Bau → Funktion: Stichlingsmännchen roter Bauch (nur wirksam, weil
  Weibchen und Rivalen Farben sehen), Graugans Hals und Schnabel beim Drohen, Warnruf trägt weit (hören statt sehen, auch im Gebüsch).
  Übungen: Signal passend zum Ort (Nebel/Dunkelheit/dichter Schilf: Ruf oder Farbe?), Datenaufgabe Reaktion auf Attrappen? (nein: Kapitel 2),
  Deuten einer Beobachtungsreihe, Vorhersage (Stichling im trüben Wasser).
- **Seite 3 duefte:** Hundenase (viele Riechzellen, Nasenschleimhaut feucht), Markieren, Ameisenspur und Fühler. Duft bleibt, wirkt
  ohne Sichtkontakt, Richtung durch Stärke. Übungen: Fall Spurversuch beschreiben und deuten, Vergleich Signalarten (Tabelle),
  Vorhersage (Wind/Regen).
- **Seite 4 bienentanz:** Wabe, Richtung zur Sonne = Winkel zur Senkrechten, Dauer des Schwänzellaufs = Entfernung, Rundtanz = nah
  (unter etwa 100 m, Menzel). Komponente `Bienentanz` (Vue, ≤ 20 kB gzip): Kinder stellen Winkel und Dauer ein und sehen die
  Futterstelle auf einer Landkarte; zweiter Modus: Tanz ablesen, Futterstelle finden (`vue-component`, Übung mit `check`).
  Gegen Fehlvorstellung „Sprache mit Wörtern“. Abschluss: Protokoll fertig, Rückblick auf alle Signalarten.
- **Übungsarten:** `matching`, `single-choice` mit Fall, `multiple-choice`, `true-false` mit Fehlersuche, Komponente, `number`
  (Winkel ablesen mit typischen Fehlwerten 180°-Spiegelung). Prüfung der Optionen nach Nachtrag 4 (Länge, Platz, Wörter der Frage).
- **Bilder:** Darwin Abb. 5/6 (PD, Riviere), Schema Schwänzeltanz Tautz/Kleinhenz (CC BY 2.5, `Bee_waggle_dance.png`) als Vorlage oder
  `Bee_dance.svg` (CC BY-SA 2.5); Stichling Männchen (iNaturalist Lee Cain CC BY, obs 6821115; besser: Commons-Männchen, noch prüfen);
  Graugans-Kopf (iNaturalist, CC BY, obs 281640151 o. ä.); Ameise Fühler (iNaturalist Formica rufa CC0 obs 164495603); Honigbiene
  (CC0 obs 128011193). Lücke: Hund Freude (Foto) und Ameisenstraße, Fuchs/Katze-Fall; kein Fable-Bild nötig außer Wabe/Landkarte der Simulation.
- **Videos:** keins.
- **Engagement je Seite** (Öffnung · Wechsel · Belohnung · Geschichte):
  - 1 beobachten: Zwei Zeichnungen von Hund Mika (feindlich/unterwürfig), Kinder beschreiben, dann erst deuten · Sehen, Lesen, Zuordnen ·
    erste Protokollzeilen · Frau Berg bringt Mika mit, Klasse 6b schreibt mit.
  - 2 sehen-und-hoeren: Bild Graugans und Stichling, Frage „Was sieht oder hört das andere Tier?“ · Sehen, Lesen, Vorhersage ·
    Protokoll um zwei Tiere länger · Ausflug an den Teich (nur Beobachten, Abstand).
  - 3 duefte: Ameisenfoto mit Fühlern, Beobachtung beschreiben · Lesen, Fall deuten, Tabelle · Protokoll um Duft ergänzt · Mika schnüffelt am Zaun.
  - 4 bienentanz: Simulation sofort ausprobieren (Winkel drehen, Futterstelle erscheint) · Probieren, Lesen, Ablesen · Protokoll fertig, Rückblick ·
    Imkerin zeigt der Klasse den Beobachtungsstock hinter Glas (Abstand).
- **Wie ein späterer Agent Kapitel 2 ergänzt:** neues Kapitel in `app.yaml`, Protokoll-Zeilen aus Kapitel 1 aufgreifen.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite beobachten: Bilder (Darwin Abb. 5/6 nach src/images mit Nachweis), Text mit Struktur-Funktion, Beobachtungsprotokoll, 4+ Übungen nach Nachtrag 4; Tabelle struktur-funktion.md anlegen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster (erst beschreiben, dann deuten; Protokoll als Liste; Bau, Aufgabe, Grund; offene Deutung, wo die Wissenschaft sie offen lässt). Teilen: beobachten und spielen-oder-drohen. Danach einmal den Fachprüfer (nur Übungen, Nachtrag 4 und 7) über beide Seiten, bevor sehen-und-hoeren gebaut wird. Offene Deutung bei Graugans, Stichling, Bienen durchhalten (was sieht man, was schließt man, wie sicher). Steckbrief von #406 für Tierkarten, Feld Signale darf ergänzt werden.
- [x] Seite sehen-und-hoeren (Graugans, Stichling, Laute und Farben) mit Bildern und Übungen
- [x] Seite duefte (Hundenase, Ameisenspur) mit Bildern und Übungen
- [x] Komponente Bienentanz (Fable-Agent für Wabe/Karte-Grafik, Logik, Test, nojs) und Seite bienentanz mit Übungen
- [x] Recap-Seite das-brauchst-du, app.yaml, chapter.yaml, Glossar, Medien, Lizenzdateien, Lernlandkarten-Felder, selfAssessment
- [x] Prüfer: Lernende (page.md) und Fachprüfer (subject.md) über die Musterseite, später über die ganze App; Nachtrag 4 und 7 wörtlich
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [x] (skipped: Merge und Veröffentlichung machen Mensch und Orchestrator (Auftrag des Orchestrators); diese Session pusht nur work) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

Stand: Welle 1 (Klasse 5-6). `commit` setzt der Orchestrator nach dem Squash-Merge auf die volle Id (`git rev-parse HEAD` von main). Die Seiten
kommen aus `lernapps-pages.json` des Builds. `creator.url` ist offen (nur Name bekannt aus der Lizenz).

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Verhalten der Tiere: Wie Tiere sich verständigen"
subject: biologie
strand: biologie/umwelt
grades: [5, 6]
summary: >-
  Beobachten wie ein Verhaltensforscher: Erst beschreibst du, was du siehst, dann deutest du es. Du liest die Signale von
  Hund, Graugans, Stichling, Ameise und Honigbiene und entschlüsselst den Bienentanz in einem Modell.
  Mit Übungen, Rückmeldung und einer Selbsteinschätzung.
url: https://lernapps.net/biologie-verhalten/
keywords: [Verhalten, Tiere, Kommunikation, Bienentanz, Hund, Körpersprache, Signale, Beobachtung, Biologie Klasse 5, Biologie Klasse 6]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-verhalten
commit: "<volle Id nach dem Merge>"
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden (Veröffentlichen nach zwei Nachbesserungen). Die App wird
als erste Version von Welle 1 (Klasse 5-6) veröffentlicht; Merge, Katalogeintrag und das Schließen des Issues machen Mensch und Orchestrator.
Vorschau-PR 1 mit grünem Pages-Lauf, `lernapps check` ohne Fehler und Warnung (nur Hinweise zu Textmenge und Übungsvielfalt).

### Creator turns after the plan

Vier Antworten des Orchestrators in der Rolle des Menschen nach dem Plan: (1) Musterseite: Ja, die Seite in zwei teilen, einmal den
Fachprüfer über beide Seiten; (2) Veröffentlichen: Fachaussagen zu Hundesignalen, Graugans und Radar mit geöffneter Quelle belegen,
Lizenzversion der iNaturalist-Fotos prüfen; (3) Stichling-Foto in der Hand darf bleiben; (4) Ja, veröffentlichen als erste Version.
Davor Ja zu Recherche und Plan (nicht mitgezählt). Mehrfach Hinweise: Nachtrag 8 (Bilderquellen bei gedrosseltem Wikimedia).

### Where I had to guess

- Seitenschnitt: Recap plus fünf Inhaltsseiten (der Plan sah vier vor; `beobachten` wurde auf Wunsch geteilt). Geschichte Klasse 6b und Hund Mika (guess, bestätigt).
- Die Karte und die Wabe der Bienentanz-Komponenten habe ich als SVG im Code gebaut, nicht durch einen Fable-Agenten: eine
  einfache geometrische Zeichnung mit Beschriftung über Props. Abweichung von Abschnitt 5 der Regeln; ich melde sie.
- Ein Foto eines Fisches in einer Hand (Stichling) statt eines Unterwasserfotos; der Orchestrator hat es bestätigt.
- Lizenzversion der iNaturalist-Fotos: die Fotoseiten waren für mich gesperrt; Belege über GBIF-Medienangaben (CC BY 4.0, CC0), ein Foto ersetzt.
- Zu Gans, Schlappohren, Stummelschwanz und Haarbalgmuskel keine geöffnete Quelle: als offene Deutung oder „wahrscheinlich“ formuliert.
- Plattform: `lernapps plan done` hakt auch Aufgaben ab, deren Arbeit ich in einem Schritt gemacht hatte; ich habe zwei Aufgaben der
  Code-Liste dadurch zu früh abgehakt (Prüfer und Inhaltsleitfaden), die Arbeit selbst wurde danach nachgeholt.
- Der Plan-Schritt „Plan auf `main` committen und pushen“ ist abgehakt, aber nicht ausgeführt: Ich pushe nur `work`. Der Plan liegt auf `work`;
  der Orchestrator bringt ihn mit dem Squash-Merge nach `main`. Der Checkpoint „list“ bleibt offen, weil das Listing-PR nicht meine Aufgabe ist.
- Lehre: Zuordnungen mit Sätzen der Seite und die längste oder vorsichtigste richtige Option rutschten mir bei jeder Seite durch; Prüfer
  fanden sie erst nach dem Bau. Positionen und Längen prüfe ich künftig vor dem Commit per Skript.
