# learnStuff – Lern-Apps 🧮🔬

Fünf Lern-Apps mit gemeinsamer Technik, gemeinsamen Credits und einem gemeinsamen Avatar:

| App | Fach | Adresse |
|---|---|---|
| **TermQuest** 🧮 | Mathe: Selbstdiagnosebogen „Terme II“ | `/` |
| **ZellQuest** 🔬 | Bio 8: Checkliste Klassenarbeit „Zellen“ | `/bio/` |
| **ArguQuest** ✍️ | Deutsch: Thesen, Argumente, Zitiertechnik | `/deutsch/` |
| **TermQuest II** 📈 | Mathe 8b: Selbstdiagnosebogen „Terme II und (lineare) Funktionen“ | `/funktionen/` |
| **ChemQuest** 🧪 | Chemie 8: Checkliste zur 1. Klassenarbeit | `/chemie/` |
| **FrancoQuest** 🥐 | Französisch: Bild beschreiben, Verneinung, passé composé + imparfait | `/franzoesisch/` |

# TermQuest 🧮 – Terme II

Eine Lern-App für Schülerinnen und Schüler (ca. 12–13 Jahre) zu allen zehn Punkten des
Selbstdiagnosebogens **„Terme II“**: erklären, üben, testen.

## Starten

Keine Installation nötig – einfach `index.html` im Browser öffnen (Doppelklick genügt).
Oder als kleine Webseite ausliefern, z. B.:

```bash
python3 -m http.server 8000   # dann http://localhost:8000 öffnen
```

Funktioniert auf Computer, Tablet und Handy. Der Fortschritt wird nur lokal im Browser gespeichert.

## Was ist drin?

| # | Thema (aus dem Bogen) | Lernen | Üben |
|---|---|---|---|
| 1 | Variable, Term, Gleichung, Gleichungskette | Begriffe, „=“-Zähltrick | Zuordnen (Multiple Choice) |
| 2 | Kommutativ- & Assoziativgesetz | animierte Beispiele | Gesetz erkennen, Fachbegriffe |
| 3 | Rechenbaum, Wortform, Termschreibweise | Zufallsbeispiele in allen 3 Formen | Baum ↔ Term ↔ Wortform, Termart |
| 4 | Wert eines Terms | Regler zum Einsetzen | Zahl eingeben |
| 5 | Gleichartige Terme zusammenfassen | Farbtrick | Term eingeben |
| 6 | Produkte vereinfachen | Sortieren, Potenzen, Vorzeichen | Term eingeben |
| 7 | Minusklammern | Schritt-für-Schritt-Animation | Term eingeben |
| 8 | Distributivgesetz (ausmultiplizieren/ausklammern) | Flächenmodell | Term eingeben, größter Faktor |
| 9 | Produkte von Summen | 4-Felder-Rechteck | Term eingeben |
| 10 | Terme mit Abbildungen (Fläche, Volumen) | Figuren & Quader | Term zur Figur eingeben |

* **Selbsteinschätzung** mit den vier Spalten des Bogens pro Thema, plus Buchverweise vom Bogen.
* **Großer Test** mit 2 Fragen pro Thema. Die Auswertung vergleicht das Ergebnis mit der Selbsteinschätzung.
* **XP, Level, Sterne, Serien** 🔥 zur Motivation.
* **Feedback:** Jede Aktion hat einen Ton (Web Audio, keine Dateien) und einen visuellen Effekt
  (Konfetti, Wackeln, Pulsieren, schwebende Punkte). Ton lässt sich oben rechts ausschalten.
  Erklärungen und Fragen können vorgelesen werden (Sprachausgabe des Browsers, Deutsch).
* Bei Term-Aufgaben wird **mathematisch** geprüft: `4b + 3a` ist genauso richtig wie `3a + 4b`.
  Ist ein Term gleichwertig, aber noch nicht fertig vereinfacht, gibt es ein „Fast!“ mit Hinweis statt „falsch“.
  Eingabe per Tastatur (`3a^2`, `3a²`, `2(x-1)`) oder Bildschirmtasten.
* Alle Aufgaben werden zufällig erzeugt – es gibt immer neue.
* **Avatar & Shop:** Für jedes abgeschlossene Quiz gibt es Credits 🪙 (5 pro Punkt + Sterne-Bonus).
  Damit kauft man Oberteile, Hüte, Brillen, Extras, Haarfarben und Hintergründe. Aussehen (Haut, Frisur, Haarfarbe) ist kostenlos.
* **Frag Claude:** Unter jeder Quizfrage gibt es einen Chat mit Claude und Knöpfe mit typischen Fragen zum Thema.
  Die Knöpfe antworten mit fest hinterlegten Erklärungen (ohne KI, immer verfügbar).
  Solange eine Aufgabe nicht beantwortet ist, gibt Claude nur Tipps und verrät die Lösung nicht.

## Claude einrichten – und wo der API-Key NICHT hingehört

**Niemals einen API-Key ins Repository legen** (auch nicht als `key.txt`): Das Repository und die
GitHub-Pages-Seite sind öffentlich, jede Datei ist für alle abrufbar.

* **Eine Familie:** Ein Elternteil öffnet ⚙️ oben rechts und trägt den Key ein. Er wird nur im Browser
  dieses Geräts gespeichert. In der Anthropic Console ein niedriges Ausgabenlimit setzen.
* **Klasse / mehrere Kinder:** Den Proxy aus [`proxy/`](proxy/README.md) betreiben (Key liegt dort als Secret)
  und seine Adresse in `js/config.js` bei `proxyUrl` eintragen.

Die App lädt das offizielle Anthropic-SDK zur Laufzeit von jsDelivr (Version in `js/config.js`).

# ZellQuest 🔬 – Zellen & Mikroskop

Zur **Checkliste Klassenarbeit Bio 8a**. Neun Themen – genau die Zeilen der Checkliste (inkl. Buchverweise),
Selbsteinschätzung mit den Spalten „…noch nicht (gut)“ / „…sicher“, eine **Klassenarbeit-Probe** und ein **Glossar**
mit Karteikarten (die Checkliste empfiehlt, eines anzulegen).

| # | Thema | Lernen | Üben |
|---|---|---|---|
| 1 | Was ist eine Zelle? | Einzeller/Vielzeller, Kennzeichen des Lebens, Größen | Auswahl, Richtig/Falsch, Reihenfolge, Zahl |
| 2 | Bestandteile des Mikroskops | antippbares Mikroskop, Lichtweg, Vergrößerung | Teil antippen, markiertes Teil benennen, Vergrößerung rechnen |
| 3 | Vorgehen beim Mikroskopieren | Schritte, Nasspräparat, Regeln | Schritte ordnen, Regeln begründen |
| 4 | Zellen skizzieren | Skizzenregeln, beschriftete Zellen | „Was fehlt in der Skizze?“, Mehrfachauswahl |
| 5 | Zellbestandteile benennen | Zellen zum Antippen, Vergleichstabelle | Teil antippen, markierten Teil benennen |
| 6 | Funktionen erklären | „Zelle als Fabrik“, Funktionsliste | Funktion ↔ Bestandteil |
| 7 | Zelltyp erkennen & begründen | Detektiv-Fragen, Fallen, Detektiv-Spiel | Zelltyp aus Bild/Beschreibung, Begründung wählen |
| 8 | Bakterien vs. Tier-/Pflanzenzelle | Pro-/Eukaryoten, Unterschiede, Gemeinsamkeiten | Richtig/Falsch, Mehrfachauswahl, Antippen |
| 9 | Aufgaben rund um Zellen | Lerntipps, typische Aufgaben, Größe berechnen | Anwenden, Rechnen + Mix aus allen Themen |

Die Inhalte entsprechen dem üblichen Stoff der 7./8. Klasse. **Mit Heft, Buch und den Its-learning-Materialien
abgleichen** – die App kennt diese Unterlagen nicht.

# ArguQuest ✍️ – Thesen & Zitate

Zur **Deutsch-Checkliste** aus dem Hausaufgabenheft (Deutscharbeit):
Feststellung und These unterscheiden (Kennzeichen) · selbst Thesen formulieren · Thesen wider- und belegen ·
Zitiertechnik beherrschen (Buch S. 287 – Seitenzahl bitte prüfen).

Die vier Punkte sind auf acht Themen verteilt, damit jede Fähigkeit eigene Übungen bekommt:

| # | Thema | Üben |
|---|---|---|
| 1 | Feststellung oder These? | Einordnen, Kennzeichen erkennen, These im Text antippen |
| 2 | Thesen formulieren | gute These wählen, Fehler finden, **eigene Thesen schreiben** |
| 3 | Argument & Beleg | Rolle erkennen, Beleg-Arten, Verknüpfungswörter, Reihenfolge |
| 4 | Thesen belegen | Teile im Absatz antippen, Scheinargumente erkennen, **Argument schreiben** |
| 5 | Thesen widerlegen | Gegenargumente, Widerlegungen wählen und **schreiben** |
| 6 | Richtig zitieren | korrektes Zitat wählen, Zeile antippen, Fehler finden |
| 7 | Zitate kürzen & einbauen | […], [Ergänzung], ‚Zitat im Zitat‘, vgl., Zitat einbauen |
| 8 | Fit für die Deutscharbeit | Zitat als Beleg, ganze Argumentation, Mix aus allen Themen |

Material: 12 Streitfragen mit je 3 Pro- und 3 Contra-Argumenten (jeweils mit Beleg und Widerlegung),
36 Sätze zum Einordnen und zwei eigens geschriebene Texte mit Zeilennummern zum Zitieren.

**Schreibaufgaben** (neuer Fragetyp `write`) werden nicht automatisch bewertet: Das Kind vergleicht
selbst mit Kriterien und Musterlösungen (Selbstkontrolle) und kann – falls eingerichtet – Claude um Feedback bitten.

# TermQuest II 📈 – Terme & Funktionen

Zum Selbstdiagnosebogen **„Terme II und (lineare) Funktionen“** (Klasse 8b), ein Thema pro Zeile des Bogens
plus die Wiederholungsthemen (Bruchrechnung, rationale Zahlen, Quadratzahlen, Gleichungen):

| # | Thema | Üben |
|---|---|---|
| 1 | Terme vereinfachen | Aufgaben aus TermQuest (wiederverwendet) |
| 2 | Binomische Formeln | ausmultiplizieren, **faktorisieren** (muss ein Produkt sein), Formel erkennen, typische Fehler |
| 3 | Klammerterme umformen | gemischte Terme wie 3x − 4(3x + 2), (x + 2)² − (x − 1)(x + 1) |
| 4 | Quadratische Ergänzung | fehlende Zahl, fehlendes Glied (±2ab beide richtig) |
| 5 | Pascal’sches Dreieck | Lücke füllen, (a ± b)ⁿ, Koeffizienten |
| 6 | Änderungsrate | Differenzenquotient aus Punkten, aus Graph, im Sachzusammenhang |
| 7 | Term aufstellen | Anfangsbestand + Änderungsrate · x (Kerze, Handytarif, Tank …) |
| 8 | Funktion oder nicht? | Wertetabelle, Pfeildiagramm, Graph (Senkrechten-Test), Alltag |
| 9 | Wiederholung | Brüche, rationale Zahlen, Quadratzahlen, Gleichungen |

Neu im gemeinsamen Kern: Term-Aufgaben mit `factored: true` (Ergebnis muss ein Produkt sein),
`accept: […]` (mehrere richtige Lösungen) und `solution` (angezeigte Lösung). Der Parser versteht jetzt alle
hochgestellten Ziffern (a⁴, x¹⁰), die Tastatur hat eine ^-Taste.

# ChemQuest 🧪 – Teilchen & Aggregatzustände

Zur **Checkliste zur 1. Klassenarbeit Chemie 8**, ein Thema pro Zeile, Selbsteinschätzung mit 😀 😐 ☹️:

| # | Thema | Üben |
|---|---|---|
| 1 | Sicherheit im Chemieraum | Fehler erkennen, echte Regeln wählen, Sicherheitseinrichtungen und -zeichen |
| 2 | Gefahrensymbole | alle 9 GHS-Piktogramme: Bedeutung, Name, Symbol wählen; **Labormemory** |
| 3 | Teilchenmodell | Kernaussagen, typische Fehlvorstellungen |
| 4 | Aggregatzustände & Übergänge | Übergänge benennen, Pfeil im Diagramm antippen, Alltagsbeispiele, Energie |
| 5 | Zustände im Teilchenmodell | **bewegte** Teilchenbilder zuordnen, Gefäß antippen |
| 6 | Phänomene erklären | Luftballon mit Alkohol, Diffusion, Ausdehnung … mit Erklärung schreiben |
| 7 | Schmelz-Siedekurve lesen | Temperaturen ablesen, Abschnitt antippen, Zustand bei einer Temperatur |
| 8 | Schmelz-Siedekurve zeichnen | Kurve mit **Schiebereglern** einstellen (neuer Fragetyp `sliders`), passende Kurve wählen |
| 9 | Stoffeigenschaften | Eigenschaft zum Versuch, Steckbrief-Rätsel, Eigenschaften aller Metalle |

Die Gefahrenpiktogramme sind vereinfacht nachgezeichnet. Die Sicherheitsregeln sind allgemein üblich –
mit dem Arbeitsblatt „Sicherheitsbestimmungen“ der Schule abgleichen.

# FrancoQuest 🥐 – Bild beschreiben & Vergangenheit

Zur **Französisch-Arbeit** (Themen laut Hausaufgabenheft: Bild beschreiben, Verneinung, passé composé + imparfait)
und zur Mindmap „Décrire une image“ (Vocabulaire thématique, Buch S. 323):

| # | Thema | Üben |
|---|---|---|
| 1 | Le tableau – Wortschatz | Sätze der Mindmap, Nomen mit Artikel, Satzbau |
| 2 | Où est quoi? | **zufällig erzeugte Bilder**: Position antippen, „Qu'est-ce qu'il y a à gauche ?“, Lückensätze |
| 3 | Couleurs & ambiance | Farben mit Angleichung, Licht, Stimmung, parce que / parce qu' |
| 4 | Décrire une image | Aufbau, typische Fehler, freie Bildbeschreibung mit Musterlösung |
| 5 | La négation | ne … pas/plus/jamais/rien/personne, pas de, Verneinung im passé composé |
| 6 | Le passé composé | avoir/être, Partizipien, Angleichung (Formen werden aus Verbtabellen erzeugt) |
| 7 | L'imparfait | Bildung über die nous-Form, être → ét-, -ger/-cer |
| 8 | Passé composé ou imparfait ? | Lückensätze, Regeln, Signalwörter |

Neu im Kern: Fragetyp `text` (Freitext mit Accent-Tastatur; fehlende Accents gelten als „fast richtig“)
und 🔊-Knöpfe, die französische Sätze mit französischer Stimme vorlesen (wenn der Browser eine hat).
Das Gemälde aus dem Buch ist nicht enthalten – geübt wird an selbst erzeugten Emoji-Bildern.

## Aufbau (alle Apps)

`js/app.js` ist die gemeinsame Lern-App (Navigation, Quiz mit allen Fragetypen, Shop, Chat).
Was fachspezifisch ist, steht in einer Fach-Datei: `js/subject-terme.js` bzw. `bio/subject.js`.
Ein neues Fach braucht nur einen eigenen Ordner mit `index.html`, Themen-Datei und `subject.js`.

```
bio/index.html   ZellQuest-Seite
bio/cells.js     Zell- und Mikroskop-Diagramme (SVG, antippbar)
bio/topics.js    Inhalte, Aufgaben, Glossar, Fragen-Knöpfe
bio/subject.js   Fach-Konfiguration ZellQuest
js/subject-terme.js  Fach-Konfiguration TermQuest
```

Fragetypen: Auswahl (`mc`), Zahl (`num`), Term (`term`), Diagramm antippen (`hotspot`),
Mehrfachauswahl (`multi`), Reihenfolge (`order`), Schreibaufgabe mit Selbstkontrolle (`write`), Schieberegler-Zeichnung (`sliders`), Freitext (`text`).
Gemeinsam genutzt: `js/glossary.js` (Glossar-Seite für jedes Fach).

## Aufbau TermQuest

```
index.html
css/style.css
js/mathterm.js   Term-Parser, Normalform, Prüfung auf Gleichwertigkeit/Vereinfachung
js/sound.js      Töne (Web Audio) und Vorlesen (speechSynthesis)
js/fx.js         Konfetti & Animationen
js/visuals.js    Zufall, Rechenbäume und Figuren als SVG
js/topics.js     Inhalte und Aufgaben-Generatoren der 10 Themen
js/app.js        Navigation, Quiz, Fortschritt, Shop, Einstellungen
js/avatar.js     Avatar (SVG) und Shop-Artikel
js/tutor.js      Chat mit Claude, Fragen-Knöpfe mit Antworten
js/config.js     Einstellungen für den Tutor (kein Key!)
proxy/           optionaler Proxy, der den Key sicher hält
tests/           node tests/mathterm.test.js · node tests/generators.test.js
```

## Tests

```bash
node tests/mathterm.test.js     # Parser & Prüfung
node tests/generators.test.js   # erzeugt 15.000+ Aufgaben und prüft, dass jede Musterlösung akzeptiert wird
node tests/bio.test.js          # erzeugt 18.000+ Bio-Aufgaben und prüft sie
node tests/deutsch.test.js      # prüft jede Zitat-Angabe gegen den Text und erzeugt 19.000+ Deutsch-Aufgaben
node tests/funktionen.test.js   # erzeugt 16.000+ Aufgaben und rechnet Brüche, Gleichungen, Änderungsraten nach
node tests/chemie.test.js       # erzeugt 14.000+ Chemie-Aufgaben, prüft Stoffdaten und dass Teilchen sich nie überlappen
node tests/franzoesisch.test.js # prüft Konjugationen gegen bekannte Formen und erzeugt 13.000+ Französisch-Aufgaben
# Browser-Test (beide Apps): Server starten, dann
python3 -m http.server 8765 &
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/bio/
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/deutsch/
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/funktionen/
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/chemie/
NODE_PATH=$(npm root -g) node tests/e2e.js http://localhost:8765/franzoesisch/
```
