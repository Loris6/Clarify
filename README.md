# Clarify

Clarify ist eine eigenständige KI, die im Browser denkt – ohne Konto und ohne Verbindung zu anderen KIs oder Anbietern.
Nur wenn Clarify etwas nicht weiß, schlägt es bei **Wikipedia** nach. Das lässt sich im ⋯-Menü oben rechts ausschalten.
Deine Chats und alles, was sich Clarify merkt, bleiben auf deinem Gerät.

## So sieht es aus

- Man sieht nur den **Chat** und das **Eingabefeld** (dunkles Design wie bei ChatGPT, Aufbau wie bei Gemini).
- **Oben links** ist ein leicht durchsichtiger Kreis mit dem Icon des Chats. Ein Tippen darauf öffnet alle Chats.
- Daneben stehen die **Überschrift** und eine **kurze Zusammenfassung**, die Clarify selbst schreibt.
- **Oben rechts** ist eine Pille mit zwei Knöpfen: **Neuer Chat** und **⋯** (Internetsuche, Icon ändern, Gedächtnis, Chat kopieren, Chat löschen).
- Jeder Chat hat ein eigenes Icon im Stil der DB-Linien-Icons: über **280 Icons** in **30 Farben**. Clarify wählt ein passendes aus, man kann es aber selbst ändern.
- Unter jeder Antwort: **kopieren, gut/schlecht, vorlesen, neu antworten**. Unter deiner Nachricht: **kopieren, bearbeiten**.
- Das **+** im Eingabefeld öffnet die Werkzeuge: Bild, Test, Aufgaben, Text, Plan, Zusammenfassen, Websuche, Erklären, Rechnen, Übersetzen.
- Jede Antwort erscheint **Buchstabe für Buchstabe**. Der Stopp-Knopf zeigt sie sofort ganz.

## Was Clarify kann

- **Tests** mit Note (Mathe, Bruchrechnung, Gleichungen, Prozent, Englisch, Biologie, Geschichte, Physik, Chemie, Deutsch, Informatik, Weltall, Hauptstädte, Allgemeinwissen), aus deinem eigenen Text oder aus einem Wikipedia-Artikel
- **Arbeitsblätter** zum Üben, mit „Prüfen“ und „Lösungen zeigen“
- **Bilder** malen: Landschaften, Meer, Berge, Städte, Weltall, Tiere, abstrakte Kunst
- **Texte**: Gedichte, Haikus, Geschichten, Märchen, E-Mails, Bewerbungen, Einladungen, Referate
- **Pläne** und Checklisten zum Abhaken
- **Zusammenfassen**: langen Text einfügen
- **Rechnen**, Gleichungen lösen, Einheiten umrechnen
- **Im Internet suchen**: „Suche Eiffelturm“, „Wer war Marie Curie?“ – mit Bild, Quelle und weiteren Artikeln
- **Erklären**, übersetzen, Witze, Zitate, Ideen, Würfel, Passwörter
- **Merken**: „Merke dir: Mein Lieblingsessen ist Pizza“

## Öffnen

`index.html` im Browser öffnen. Man muss nichts installieren und keine Konsole benutzen.

## Die Dateien

| Datei | Was drinsteht |
| --- | --- |
| `index.html` | Der Aufbau der Seite |
| `stil.css` | Das Aussehen. Jede Regel steht ausführlich untereinander, die Farben stehen oben in der Liste |
| `js/wissen.js` | Das Wissen: Erklärungen, Testfragen, Vokabeln, Witze … |
| `js/werkzeuge.js` | Tests, Aufgaben, Bilder, Texte, Rechner, Zusammenfassungen |
| `js/gehirn.js` | Versteht deine Nachricht und entscheidet, was Clarify tut |
| `js/icons.js` | Alle Icons (DB-Linienstil) und Farben |
| `js/internet.js` | Die Suche bei Wikipedia |
| `js/app.js` | Die Oberfläche: Chat, Menüs, Buchstaben-Animation |

## Clarify schlauer machen (auch am iPad, direkt auf GitHub)

Öffne `js/wissen.js` auf GitHub, tippe auf den Stift und ergänze zum Beispiel:

```js
{
	k: ["delfin", "delfine"],
	t: "Delfine",
	a: "Delfine sind Säugetiere, die im Meer leben …",
},
```

Speichern („Commit changes“) – fertig.

## Ein eigenes Icon zeichnen

In `js/icons.js` steht jedes Icon als kurze Anleitung auf einem 48×48-Raster, zum Beispiel:

```js
herz: "p M24 41C10 31 5 24 5 16a9 9 0 0 1 19-4 9 9 0 0 1 19 4c0 8-5 15-19 25z; !p M30 14a5 5 0 0 1 5 5",
```

Teile werden mit `;` getrennt. `c` = Kreis, `r` = Rechteck, `l` = Linie, `p` = Pfad. Ein `!` davor malt das Teil in der Farbe des Chats. Alle Zeichen stehen oben in der Datei erklärt.
