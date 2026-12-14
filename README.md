# Clarify

Clarify ist eine eigenständige KI, die komplett im Browser läuft.
**Keine API, kein Server, keine Verbindung zu anderen KIs oder Anbietern.**
Alles, was du schreibst und was Clarify sich merkt, bleibt auf deinem Gerät.

## Was Clarify kann

- **Tests** mit Note (Mathe, Bruchrechnung, Gleichungen, Prozent, Englisch, Biologie, Geschichte, Physik, Chemie, Deutsch, Informatik, Weltall, Hauptstädte, Allgemeinwissen) – oder aus deinem eigenen Text bzw. deinen eigenen Fragen
- **Arbeitsblätter** zum Üben, mit „Prüfen“ und „Lösungen zeigen“
- **Bilder** malen: Landschaften, Meer, Berge, Städte, Weltall, Tiere, abstrakte Kunst – mit Farben und Tageszeiten
- **Texte**: Gedichte, Haikus, Geschichten, Märchen, E-Mails, Bewerbungen, Einladungen, Referate
- **Pläne** und Checklisten zum Abhaken
- **Zusammenfassen**: langen Text einfügen – Clarify liefert Überschrift, Kernaussagen und Stichpunkte
- **Rechnen**, Gleichungen lösen (auch quadratische), Einheiten umrechnen
- **Erklären**, übersetzen, Witze, Zitate, Ideen, Würfel, Passwörter
- **Merken**: „Merke dir: Mein Lieblingsessen ist Pizza“

Über jedem Chat formuliert Clarify automatisch eine **Überschrift** und eine **kurze Zusammenfassung**.
Jede Antwort erscheint **Buchstabe für Buchstabe** – jeder Buchstabe blendet schnell von unsichtbar zu sichtbar ein.

## Öffnen

Die Datei `index.html` im Browser öffnen – fertig. Es muss nichts installiert werden und keine Konsole geöffnet werden.

## Die Dateien (alles in einfachem HTML, CSS und JavaScript)

| Datei | Was drinsteht |
| --- | --- |
| `index.html` | Der Aufbau der Seite |
| `stil.css` | Das Aussehen (Farben ganz oben änderbar) |
| `js/wissen.js` | Das Wissen: Erklärungen, Fragen für Tests, Vokabeln, Witze … |
| `js/werkzeuge.js` | Tests, Aufgaben, Bilder, Texte, Rechner, Zusammenfassungen |
| `js/gehirn.js` | Versteht deine Nachricht und entscheidet, was Clarify tut |
| `js/app.js` | Die Oberfläche: Chats, Überschrift, Buchstaben-Animation |

## Clarify schlauer machen (auch am iPad, direkt auf GitHub)

Öffne `js/wissen.js` auf GitHub, tippe auf den Stift zum Bearbeiten und ergänze zum Beispiel:

```js
{k:['delfin','delfine'],t:'Delfine',a:'Delfine sind Säugetiere, die im Meer leben …'},
```

oder eine neue Testfrage in einem Fach:

```js
{q:'Wie viele Herzen hat ein Oktopus?',a:'Drei',f:['Eins','Zwei','Vier']},
```

Speichern („Commit changes“) – fertig.
