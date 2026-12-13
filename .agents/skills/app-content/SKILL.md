---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Biologie, Klasse 5-6 (Welle 1), später 7-8. Keine Lehrplan-Bindung; Ordnung aus der Lernlandkarte (`biologie`, Strang
`biologie/umwelt`) und den KMK-Bildungsstandards Biologie (2024). Kapitel 2 (7-8: `angeborenes-verhalten`, `konditionierung`) kommt
als Inkrement.

## Competencies

- Kapitel `verstaendigung` „Wie Tiere sich verständigen“: `tierkommunikation` · „Ich kann an Beispielen beschreiben, wie Tiere mit Lauten,
  Duftstoffen, Farben oder Bewegungen miteinander kommunizieren.“ Alle Seiten üben diese Kompetenz.
  - `src/verstaendigung/das-brauchst-du.yaml`: Recap `biologie/wirbeltierklassen` (kein Setting, kein Protokoll).
  - `beobachten.yaml`: beschreiben und deuten; Ohren, Haare im Nacken, Rute, Körperhaltung. Übungen: `beschreibung-oder-deutung`, `wedeln-vergleich`, `stummelschwanz`, `schlappohren` (Bau → Funktion), `haare-erklaeren`.
  - `spielen-oder-drohen.yaml`: Maul, Spielverbeugung, ein Signal reicht nicht, Deutung offen lassen. Übungen: `zeichnung-beschreiben`, `hund-zaun`, `ohren-allein`, `langes-fell`, `beobachtung-deutung`.
  - `sehen-und-hoeren.yaml`: Laute, Haltung, Farbe (Graugans, Stichling), Tierkarten. Übungen: `signal-schilf`, `stichling-truebe`, `sender-empfaenger`, `gans-protokoll`, `gans-wache`.
  - `duefte.yaml`: Duft, Hundenase, Ameisenspur. Übungen: `ameisen-leer`, `mops-nase`, `duft-oder-ruf`, `pfosten-deutung`.
  - `bienentanz.yaml`: Rund- und Schwänzeltanz. Komponenten `BienentanzModell` (zum Ausprobieren) und `BienentanzAblesen` (Übung), Übungen `sonne-wandert`, `tanzsprache-deutung`, `wabe-oben`.
- Kapitel 2 (7-8, `angeborenes-verhalten`, `konditionierung`) fehlt noch.

## Content structure

Jede Seite: `ziel` · `einstieg` (Beobachten, erst beschreiben) · `erklaerung` (je Teil Bau → Aufgabe → Grund, Bild mit Legende, Definitionen,
Merke) · `uebung` (4+ Übungen) · `ausblick`. Geschichte: Klasse 6b (Jona, Selin, Mia, Frau Berg) und Frau Bergs
Hund Mika. Das **Beobachtungsprotokoll** (Beobachtung, Deutung, Signalart) wächst als Liste in einer `note` (Zeilen 1 bis 10; nicht als Tabelle, bei 360 px
scrollt sie). Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung: `.vibe/research/struktur-funktion.md`. Wo die Wissenschaft eine Deutung offen lässt, bleibt sie offen
(Darwins Hund, Gans, Pfosten): „was sieht man, was schließt man daraus, wie sicher ist das“.

## Terminology

Beschreiben (was ich sehe) und Deuten (was es heißen könnte) werden auf jeder Seite getrennt. Wörter: Beobachtung, Deutung, Signal,
Sender, Empfänger, Protokoll, Duftstoff, Bienentanz (nicht „Bienensprache“; einmal erwähnt: „Tanzsprache“ ist keine Sprache mit Wörtern). Nicht
vermenschlichen („Mika lächelt“ ist eine Deutung). Du-Anrede, Dezimalkomma, Einheiten mit Leerzeichen.

## Exercise patterns

- Fälle statt Zuordnungen: neue Beobachtungen deuten, Vorhersage begründen, Bau → Funktion an einem neuen Fall (Stummelschwanz, Schlappohren, langes Fell, Trübe), offene Aufgaben (`open-task`) mit Sicherheit der Deutung, Bienentanz ablesen (Komponente `BienentanzAblesen`).
- Vor dem Commit Längen und Positionen der richtigen Option prüfen: kein Skript im Repo, aber die richtige Option darf nicht die längste sein und nicht oft an Platz 1 stehen.
- Falsche Optionen sind echte Fehlvorstellungen; richtige Option nicht die längste, nicht immer an Platz 1 (Nachtrag 4, `.epic/regeln.md`).

## Figures

Darwin-Zeichnungen (gemeinfrei, Commons), Fotos von iNaturalist (CC0/CC BY mit `author`), Foto mit Schema Bienentanz (Tautz/Kleinhenz, CC BY 2.5, Commons). Die Zeichnungen der Karte und der Wabe im Modell sind SVG in den Komponenten (`BienentanzModell.vue`, `BienentanzAblesen.vue`), Beschriftung über Props.
Beschriftung über `labelled-figure` und Legende, kein Text im Bild. Alt-Texte beschreiben, was man sehen soll. Nachweis in `src/images/`
und auf der Medienübersicht.

## Sources

Klexikon „Bienen“, „Hunde“ (Fakten); Menzel, „100 Jahre Schwänzeltanz“, Biologie in unserer Zeit 54 (2024), CC BY-SA 4.0 (Rundtanz unter etwa
100 m, Dauer wächst mit Entfernung); Darwin 1872. Weitere Quellen stehen in `src/app.yaml`.

## Adding a chapter or round

1. Neues Kapitel in `src/<kapitel>/chapter.yaml`, in `chapters` von `src/app.yaml`. 2. Seiten wie `src/verstaendigung/beobachten.yaml`
(gleiche Abschnitts-Ids). 3. Kompetenz aus der Karte (Kapitel 2: `angeborenes-verhalten`, `konditionierung`). 4. Protokoll-Zeilen aus
Kapitel 1 wieder aufgreifen. 5. Tabelle in `.vibe/research/struktur-funktion.md` ergänzen. 6. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Datei `chapter.yaml`).
7. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Wedeln ist kein Zeichen von Freude; Freude oder Anspannung zeigt erst die Haltung des ganzen Körpers.
- Die Darwin-Zeichnung „Figure 6“ zeigt einen Hund in unterwürfiger Haltung, nicht Angst; im Text „macht sich klein“ sagen.
- Übungen: richtige Option nicht die längste, nicht immer an Platz 1; Wörter der Frage nicht in der richtigen Option (Nachtrag 4).
- Protokoll bei 360 px als Liste in einer `note`, nicht als Tabelle mit drei Spalten (sie scrollt seitlich).
