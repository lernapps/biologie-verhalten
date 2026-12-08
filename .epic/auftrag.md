# Auftrag: lernapps/apps#416

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Verhalten der Tiere

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie Tiere miteinander kommunizieren, welches Verhalten angeboren ist und wie Tiere durch Erfahrung lernen.

| | |
|---|---|
| Explainer | Strang-App `biologie/umwelt` (Strang „Lebewesen in ihrer Umwelt“) |
| Stufen | 5-6, 7-8 |
| Kapitel · Bausteine | 2 · 3 |

## Didaktik
**Beobachten wie Verhaltensforscher**: Videos von Tieren werden beobachtet, protokolliert und gedeutet (beschreiben, nicht vermenschlichen). Eine wiederkehrende Figur ist ein Hund (Ausdrucksverhalten, Lernen), dazu Bienen, Stichlinge und Graugänse. Die Reiz-Reaktions-Kette wird auf Tiere übertragen.

## Abgrenzung
Hier geht es um Verhalten. Nicht hier: Merkmale und Angepasstheit der Tiere im Körperbau (#406), Reiz-Reaktions-Kette, Nerven und Sucht beim Menschen (#412), Beziehungen zwischen Arten im Ökosystem (#415).

## Kapitel

### 1 · Wie Tiere sich verständigen (5-6)
Ich kann an Beispielen beschreiben, wie Tiere mit Lauten, Gesten, Düften und Tänzen kommunizieren.

*Führt das Beobachtungsprotokoll ein: Ein Hund zeigt Freude, Angst, Drohung; die Kinder deuten die Signale. Der Bienentanz wird nachgespielt und entschlüsselt.*

Bausteine: [Kommunikation bei Tieren](https://lernapps.net/apps/map/biologie/c/tierkommunikation/)

Ausnahme: `tierkommunikation` steht allein in 5-6. Er gehört zum Verhalten, nicht zu einem Kapitel des Ökosystems; die nächsten Bausteine liegen in 7-8. Darum ein kleines Kapitel.

### 2 · Angeboren oder gelernt? (7-8)
Ich kann angeborenes Verhalten von gelerntem unterscheiden und Lernen durch Konditionierung erklären.

*Greift das Protokoll auf: Versuche mit Attrappen (Stichling, Silbermöwe) zeigen Schlüsselreize. Dann lernt der Hund aus dem ersten Kapitel: klassische Konditionierung (Pawlow) und Lernen am Erfolg (Clicker-Training) als Simulation.*

Bausteine: [Angeborenes Verhalten](https://lernapps.net/apps/map/biologie/c/angeborenes-verhalten/) · [Lernen durch Konditionierung](https://lernapps.net/apps/map/biologie/c/konditionierung/)

## Begründete Ausnahmen
Der Strang hat nur drei Bausteine zum Verhalten in zwei Stufen. Sie passen in kein Ökosystem-Bild, darum ein kleiner eigener Explainer.

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/umwelt`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 3 Bausteine.
- `lernapps check` meldet keine Fehler.
