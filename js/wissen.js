/* =========================================================
   Clarify – Wissen
   Alles, was Clarify "weiß", steht in dieser Datei.
   Du kannst hier ganz einfach neue Einträge ergänzen.
   Es gibt keine Verbindung zum Internet: alles bleibt hier.
   ========================================================= */

/* ---------- Lexikon: Erklärungen ----------
   k = Suchwörter, t = Titel, a = Erklärung, m = Merksatz (optional) */
const LEXIKON = [
  {k:['photosynthese','fotosynthese'],t:'Photosynthese',a:'Bei der Photosynthese stellen Pflanzen, Algen und manche Bakterien mit der Energie des Sonnenlichts Traubenzucker (Glucose) her. Dafür nehmen sie Kohlenstoffdioxid aus der Luft und Wasser aus dem Boden auf. Das passiert im Blattgrün, dem Chlorophyll, in den Chloroplasten. Als Abfallprodukt entsteht Sauerstoff – den wir zum Atmen brauchen.',m:'6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂'},
  {k:['zelle','zellen','zellbiologie'],t:'Die Zelle',a:'Die Zelle ist die kleinste Einheit des Lebens. Jedes Lebewesen besteht aus mindestens einer Zelle, der Mensch aus vielen Billionen. Wichtige Teile sind die Zellmembran (Hülle), das Zellplasma, der Zellkern mit der Erbinformation und die Mitochondrien, die Energie liefern. Pflanzenzellen haben zusätzlich eine Zellwand, Chloroplasten und eine große Vakuole.'},
  {k:['mitochondrien','mitochondrium'],t:'Mitochondrien',a:'Mitochondrien sind die „Kraftwerke der Zelle“. In ihnen wird bei der Zellatmung aus Zucker und Sauerstoff der Energieträger ATP gewonnen. Sie haben eine eigene kleine Erbinformation und eine doppelte Membran.'},
  {k:['dna','dns','erbgut','gene','gen'],t:'DNA',a:'Die DNA (deutsch: DNS) ist das Molekül, in dem die Erbinformation aller Lebewesen gespeichert ist. Sie hat die Form einer verdrehten Strickleiter, der Doppelhelix. Die „Sprossen“ bestehen aus vier Basen: Adenin, Thymin, Guanin und Cytosin. Ein Abschnitt der DNA, der eine bestimmte Information trägt, heißt Gen.'},
  {k:['evolution','darwin','selektion'],t:'Evolution',a:'Evolution ist die allmähliche Veränderung von Lebewesen über viele Generationen. Charles Darwin erklärte sie mit der natürlichen Selektion: Lebewesen, die besser an ihre Umwelt angepasst sind, überleben häufiger und geben ihre Merkmale öfter an Nachkommen weiter. So entstehen über lange Zeit neue Arten.'},
  {k:['immunsystem','abwehr','antikörper'],t:'Das Immunsystem',a:'Das Immunsystem schützt den Körper vor Krankheitserregern wie Viren und Bakterien. Weiße Blutkörperchen erkennen Eindringlinge und bekämpfen sie. Bestimmte Zellen bilden Antikörper und merken sich Erreger – deshalb wird man von manchen Krankheiten nur einmal krank. Impfungen nutzen genau dieses Gedächtnis.'},
  {k:['virus','viren','bakterien','bakterium'],t:'Viren und Bakterien',a:'Bakterien sind winzige, eigenständige Lebewesen aus einer Zelle. Viele sind nützlich, etwa in unserem Darm, manche machen krank. Viren sind noch viel kleiner und keine richtigen Lebewesen: Sie können sich nur vermehren, indem sie in fremde Zellen eindringen. Antibiotika helfen gegen Bakterien, aber nicht gegen Viren.'},
  {k:['herz','blutkreislauf','kreislauf'],t:'Herz und Blutkreislauf',a:'Das Herz ist ein Hohlmuskel, der ungefähr 60- bis 80-mal pro Minute schlägt. Es pumpt Blut durch zwei Kreisläufe: Im Lungenkreislauf nimmt das Blut Sauerstoff auf, im Körperkreislauf bringt es den Sauerstoff zu allen Organen. Arterien führen vom Herzen weg, Venen zum Herzen hin.'},
  {k:['klimawandel','erderwärmung','klimakrise'],t:'Klimawandel',a:'Der Klimawandel ist die langfristige Erwärmung der Erde. Hauptursache ist der Mensch: Beim Verbrennen von Kohle, Öl und Gas entsteht CO₂, das als Treibhausgas Wärme in der Atmosphäre zurückhält. Folgen sind zum Beispiel steigende Meeresspiegel, schmelzende Gletscher und häufigere Hitzewellen und Unwetter.'},
  {k:['treibhauseffekt','treibhausgas','treibhausgase'],t:'Treibhauseffekt',a:'Gase wie Kohlenstoffdioxid, Methan und Wasserdampf lassen Sonnenlicht durch, halten aber einen Teil der Wärme zurück, die die Erde abstrahlt – wie das Glas eines Gewächshauses. Ohne diesen natürlichen Effekt wäre es auf der Erde etwa −18 °C kalt. Mehr Treibhausgase verstärken ihn und erwärmen das Klima.'},
  {k:['schwerkraft','gravitation','anziehungskraft'],t:'Schwerkraft',a:'Die Schwerkraft (Gravitation) ist die Kraft, mit der sich Massen gegenseitig anziehen. Sie hält uns auf der Erde, lässt Äpfel fallen und hält den Mond auf seiner Bahn. Auf der Erde beschleunigt sie fallende Gegenstände mit etwa 9,81 m/s². Isaac Newton beschrieb sie als Erster mathematisch.'},
  {k:['licht','lichtgeschwindigkeit'],t:'Licht',a:'Licht ist eine elektromagnetische Welle. Im Vakuum ist es fast 300.000 Kilometer pro Sekunde schnell – nichts ist schneller. Vom Sonnenlicht braucht ein Strahl ungefähr 8 Minuten bis zur Erde. Weißes Licht besteht aus allen Regenbogenfarben.'},
  {k:['atom','atome','proton','neutron','elektron'],t:'Das Atom',a:'Atome sind die Bausteine aller Stoffe. Ein Atom besteht aus einem winzigen Kern aus Protonen (positiv) und Neutronen (neutral) und einer Hülle aus Elektronen (negativ). Die Zahl der Protonen bestimmt, um welches chemische Element es sich handelt.'},
  {k:['strom','elektrizität','spannung','stromkreis'],t:'Elektrischer Strom',a:'Elektrischer Strom ist die gerichtete Bewegung von elektrischen Ladungen, meist Elektronen. Damit Strom fließt, braucht es einen geschlossenen Stromkreis und eine Spannung (gemessen in Volt). Die Stromstärke misst man in Ampere, den Widerstand in Ohm.',m:'Ohmsches Gesetz: U = R · I'},
  {k:['magnet','magnetismus','magnetfeld'],t:'Magnetismus',a:'Magnete haben einen Nord- und einen Südpol. Gleiche Pole stoßen sich ab, verschiedene ziehen sich an. Auch die Erde ist ein riesiger Magnet – deshalb zeigt eine Kompassnadel nach Norden. Strom erzeugt ein Magnetfeld, und ein bewegter Magnet kann Strom erzeugen.'},
  {k:['energie','energieerhaltung'],t:'Energie',a:'Energie ist die Fähigkeit, Arbeit zu verrichten, Wärme abzugeben oder Licht auszusenden. Sie kann nicht entstehen oder verschwinden, sondern nur von einer Form in eine andere umgewandelt werden – zum Beispiel von Bewegungsenergie in elektrische Energie. Gemessen wird sie in Joule.'},
  {k:['schall','ton','töne'],t:'Schall',a:'Schall sind Schwingungen, die sich als Welle durch Luft, Wasser oder feste Stoffe ausbreiten. In Luft ist Schall etwa 343 Meter pro Sekunde schnell. Im luftleeren Weltall gibt es keinen Schall. Wie hoch ein Ton klingt, hängt von der Frequenz ab, gemessen in Hertz.'},
  {k:['wasserkreislauf'],t:'Der Wasserkreislauf',a:'Die Sonne lässt Wasser aus Meeren, Seen und Pflanzen verdunsten. Der Wasserdampf steigt auf, kühlt ab und bildet Wolken. Als Regen oder Schnee fällt das Wasser zurück, sammelt sich in Flüssen und Grundwasser und fließt wieder ins Meer. Der Kreislauf beginnt von vorn.'},
  {k:['vulkan','vulkane','lava','magma'],t:'Vulkane',a:'Vulkane entstehen dort, wo heißes, geschmolzenes Gestein (Magma) aus dem Erdinneren an die Oberfläche dringt. Tritt es aus, heißt es Lava. Die meisten Vulkane liegen an den Grenzen der Erdplatten, zum Beispiel rund um den Pazifik im sogenannten Feuerring.'},
  {k:['erdbeben','beben','plattentektonik','erdplatten'],t:'Erdbeben und Plattentektonik',a:'Die äußere Hülle der Erde besteht aus großen Platten, die sich wenige Zentimeter pro Jahr bewegen. Verhaken sich zwei Platten und lösen sich plötzlich, entsteht ein Erdbeben. Gemessen wird die Stärke mit der Magnitude, früher oft Richterskala genannt.'},
  {k:['sonnensystem','planeten','planet'],t:'Das Sonnensystem',a:'Unser Sonnensystem besteht aus der Sonne und allem, was sie umkreist: acht Planeten, ihre Monde, Zwergplaneten wie Pluto, Asteroiden und Kometen. Die Planeten in Reihenfolge: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.',m:'Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.'},
  {k:['sonne'],t:'Die Sonne',a:'Die Sonne ist ein Stern – eine riesige Kugel aus heißem Gas, vor allem Wasserstoff und Helium. In ihrem Kern verschmelzen Atomkerne, dabei wird enorm viel Energie frei. An der Oberfläche ist sie etwa 5.500 °C heiß. Ihr Licht braucht rund 8 Minuten bis zur Erde.'},
  {k:['mond'],t:'Der Mond',a:'Der Mond ist der einzige natürliche Begleiter der Erde und etwa 384.000 Kilometer entfernt. Er leuchtet nicht selbst, sondern wird von der Sonne angestrahlt – daher die Mondphasen. Seine Anziehungskraft verursacht Ebbe und Flut. 1969 betraten Menschen ihn zum ersten Mal.'},
  {k:['schwarzes loch','schwarze löcher'],t:'Schwarze Löcher',a:'Ein Schwarzes Loch ist ein Bereich im All, in dem die Masse so dicht zusammengepresst ist, dass nichts entkommen kann – nicht einmal Licht. Viele entstehen, wenn sehr große Sterne am Ende ihres Lebens in sich zusammenstürzen. Im Zentrum unserer Milchstraße sitzt ein riesiges Schwarzes Loch.'},
  {k:['urknall','big bang','universum'],t:'Der Urknall',a:'Nach heutigem Wissen begann das Universum vor etwa 13,8 Milliarden Jahren mit dem Urknall. Damals war alles extrem heiß und dicht. Seitdem dehnt sich das Universum aus und kühlt ab; aus dem Gas entstanden Sterne, Galaxien und Planeten.'},
  {k:['demokratie'],t:'Demokratie',a:'Demokratie bedeutet „Herrschaft des Volkes“. Die Bürgerinnen und Bürger bestimmen in freien, geheimen Wahlen, wer regiert. Wichtige Merkmale sind Gewaltenteilung, Meinungs- und Pressefreiheit, Grundrechte und unabhängige Gerichte.'},
  {k:['gewaltenteilung','legislative','exekutive','judikative'],t:'Gewaltenteilung',a:'Die Staatsgewalt wird auf drei Bereiche aufgeteilt, die sich gegenseitig kontrollieren: Die Legislative macht die Gesetze (Parlament), die Exekutive führt sie aus (Regierung, Verwaltung, Polizei) und die Judikative spricht Recht (Gerichte).'},
  {k:['grundgesetz','verfassung'],t:'Das Grundgesetz',a:'Das Grundgesetz ist die Verfassung der Bundesrepublik Deutschland und trat am 23. Mai 1949 in Kraft. Es regelt die Grundrechte und den Aufbau des Staates. Artikel 1 lautet: „Die Würde des Menschen ist unantastbar.“'},
  {k:['europäische union','eu'],t:'Die Europäische Union',a:'Die EU ist ein Zusammenschluss von 27 europäischen Staaten (Stand 2024). Sie arbeiten in Wirtschaft und Politik eng zusammen, es gibt einen gemeinsamen Binnenmarkt und in vielen Ländern den Euro als Währung. Wichtige Organe sind das Europäische Parlament, der Rat und die Kommission.'},
  {k:['französische revolution'],t:'Die Französische Revolution',a:'Die Französische Revolution begann 1789 mit dem Sturm auf die Bastille in Paris. Das Volk lehnte sich gegen den absoluten König und die Vorrechte von Adel und Kirche auf. Ihre Ideen – Freiheit, Gleichheit, Brüderlichkeit – prägen moderne Demokratien bis heute.'},
  {k:['erster weltkrieg','1. weltkrieg'],t:'Der Erste Weltkrieg',a:'Der Erste Weltkrieg dauerte von 1914 bis 1918. Auslöser war das Attentat auf den österreichischen Thronfolger in Sarajevo. Millionen Soldaten starben, vor allem im Stellungskrieg. Der Krieg endete mit der Niederlage Deutschlands und dem Versailler Vertrag.'},
  {k:['zweiter weltkrieg','2. weltkrieg','weltkrieg'],t:'Der Zweite Weltkrieg',a:'Der Zweite Weltkrieg begann am 1. September 1939 mit dem deutschen Überfall auf Polen und endete in Europa am 8. Mai 1945, in Asien im September 1945. Über 60 Millionen Menschen starben. Das nationalsozialistische Deutschland ermordete im Holocaust etwa sechs Millionen Jüdinnen und Juden.'},
  {k:['mauerfall','berliner mauer','wiedervereinigung','deutsche einheit'],t:'Mauerfall und Deutsche Einheit',a:'Die Berliner Mauer trennte von 1961 bis 1989 Ost- und West-Berlin. Nach friedlichen Protesten in der DDR fiel sie am 9. November 1989. Am 3. Oktober 1990 wurde Deutschland wiedervereinigt – dieser Tag ist heute Feiertag.'},
  {k:['römer','römisches reich','rom','antike'],t:'Das Römische Reich',a:'Das Römische Reich entstand aus der Stadt Rom und beherrschte zu seiner größten Ausdehnung um 117 n. Chr. den ganzen Mittelmeerraum. Die Römer bauten Straßen, Aquädukte und Städte und prägten Recht, Sprache und Architektur Europas. Das Weströmische Reich endete 476 n. Chr.'},
  {k:['mittelalter','ritter','burg'],t:'Das Mittelalter',a:'Das Mittelalter ist die Zeit von etwa 500 bis 1500 n. Chr. Die Gesellschaft war in Stände geordnet: Klerus, Adel und Bauern. Typisch sind Burgen, Ritter, Klöster und wachsende Städte mit Handwerkern und Händlern.'},
  {k:['industrielle revolution','industrialisierung','dampfmaschine'],t:'Industrielle Revolution',a:'Die Industrielle Revolution begann um 1760 in England. Mit Erfindungen wie der verbesserten Dampfmaschine entstanden Fabriken, in denen Waren in großen Mengen hergestellt wurden. Viele Menschen zogen vom Land in die Städte. Arbeit, Verkehr und Gesellschaft veränderten sich grundlegend.'},
  {k:['internet','www','world wide web'],t:'Das Internet',a:'Das Internet ist ein weltweites Netz aus Computern, die über gemeinsame Regeln (Protokolle wie TCP/IP) Daten austauschen. Das World Wide Web, also die Webseiten, ist nur ein Teil davon – genauso wie E-Mail oder Videotelefonie.'},
  {k:['computer','prozessor','cpu'],t:'Der Computer',a:'Ein Computer verarbeitet Daten nach festen Anweisungen, den Programmen. Wichtige Teile sind der Prozessor (rechnet), der Arbeitsspeicher (merkt sich kurz etwas), der Speicher (bewahrt Daten dauerhaft auf) sowie Ein- und Ausgabegeräte. Intern arbeitet er nur mit 0 und 1.'},
  {k:['künstliche intelligenz','ki','ai'],t:'Künstliche Intelligenz',a:'Künstliche Intelligenz (KI) sind Computerprogramme, die Aufgaben lösen, für die man sonst menschliches Denken braucht – etwa Sprache verstehen, Bilder erkennen oder Entscheidungen treffen. Viele moderne KIs lernen aus großen Datenmengen. Clarify ist eine kleine, regelbasierte KI: Sie arbeitet mit festem Wissen und Regeln direkt auf deinem Gerät.'},
  {k:['algorithmus','algorithmen'],t:'Algorithmus',a:'Ein Algorithmus ist eine genaue Schritt-für-Schritt-Anleitung, um ein Problem zu lösen. Ein Kochrezept ist im Grunde ein Algorithmus. Computer brauchen Algorithmen, weil sie nur das tun, was man ihnen eindeutig vorgibt.'},
  {k:['programmieren','programmierung','code','programmiersprache'],t:'Programmieren',a:'Programmieren heißt, einem Computer in einer Programmiersprache Anweisungen zu geben. Beliebte Sprachen sind zum Beispiel Python, JavaScript und Java. Clarify selbst ist in HTML, CSS und JavaScript geschrieben – Sprachen, die jeder Browser versteht.'},
  {k:['html','css','javascript'],t:'HTML, CSS und JavaScript',a:'HTML beschreibt den Inhalt und Aufbau einer Webseite (Überschriften, Texte, Knöpfe). CSS bestimmt das Aussehen (Farben, Schriften, Abstände). JavaScript macht die Seite lebendig und reagiert auf Eingaben. Alle drei laufen direkt im Browser – ohne Installation.'},
  {k:['inflation','teuerung'],t:'Inflation',a:'Inflation bedeutet, dass die Preise allgemein steigen und man sich für das gleiche Geld weniger kaufen kann. Gemessen wird sie meist als Prozentsatz pro Jahr. Die Europäische Zentralbank strebt für den Euroraum etwa 2 Prozent an.'},
  {k:['bruch','brüche','bruchrechnung','bruchrechnen'],t:'Bruchrechnung',a:'Ein Bruch beschreibt einen Teil eines Ganzen: Der Zähler steht oben, der Nenner unten. Zum Addieren bringt man Brüche auf einen gemeinsamen Nenner und addiert dann die Zähler. Beim Multiplizieren rechnet man Zähler mal Zähler und Nenner mal Nenner. Teilen heißt: mit dem Kehrwert malnehmen.',m:'Beispiel: 1/2 + 1/3 = 3/6 + 2/6 = 5/6'},
  {k:['prozent','prozentrechnung'],t:'Prozentrechnung',a:'Prozent heißt „von Hundert“. 25 % sind also 25 von 100, das ist ein Viertel. Den Prozentwert berechnest du so: Grundwert × Prozentsatz ÷ 100. Beispiel: 20 % von 150 € sind 150 × 20 ÷ 100 = 30 €.',m:'W = G · p / 100'},
  {k:['pythagoras','satz des pythagoras'],t:'Satz des Pythagoras',a:'In jedem rechtwinkligen Dreieck gilt: Die Fläche des Quadrats über der längsten Seite (Hypotenuse) ist so groß wie die Flächen der Quadrate über den beiden anderen Seiten (Katheten) zusammen.',m:'a² + b² = c²  ·  Beispiel: 3² + 4² = 5²'},
  {k:['pi','kreiszahl','kreis'],t:'Die Kreiszahl π',a:'π (Pi) ist das Verhältnis vom Umfang eines Kreises zu seinem Durchmesser – bei jedem Kreis gleich, ungefähr 3,14159. Damit berechnest du den Umfang U = 2·π·r und die Fläche A = π·r².'},
  {k:['primzahl','primzahlen'],t:'Primzahlen',a:'Eine Primzahl ist eine natürliche Zahl größer als 1, die nur durch 1 und sich selbst teilbar ist. Die ersten sind 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Die 2 ist die einzige gerade Primzahl. Es gibt unendlich viele Primzahlen.'},
  {k:['wortarten','nomen','verb','adjektiv'],t:'Wortarten',a:'Die wichtigsten Wortarten im Deutschen: Nomen (Hund, Freude) werden großgeschrieben und haben einen Artikel. Verben (laufen, denken) sagen, was jemand tut. Adjektive (schnell, rot) beschreiben Eigenschaften. Dazu kommen u. a. Artikel, Pronomen, Präpositionen und Konjunktionen.'},
  {k:['satzglieder','subjekt','prädikat','objekt'],t:'Satzglieder',a:'Das Subjekt fragt man mit „Wer oder was?“, das Prädikat mit „Was tut …?“. Objekte ergänzen den Satz: Akkusativobjekt („Wen oder was?“), Dativobjekt („Wem?“). Satzglieder lassen sich mit der Umstellprobe finden.'},
  {k:['metapher','metaphern','stilmittel'],t:'Metapher',a:'Eine Metapher ist ein Bild in der Sprache: Ein Wort wird in übertragener Bedeutung benutzt, ohne „wie“. Beispiel: „Sie hat ein Herz aus Stein.“ Mit „wie“ wäre es ein Vergleich: „Sie ist kalt wie Stein.“'},
  {k:['ozonschicht','ozon'],t:'Die Ozonschicht',a:'Die Ozonschicht liegt in etwa 15 bis 35 Kilometern Höhe und filtert einen großen Teil der gefährlichen UV-Strahlung der Sonne. Bestimmte Chemikalien (FCKW) haben sie geschädigt; seit sie verboten sind, erholt sie sich langsam.'},
  {k:['regenbogen'],n:'Regenbogen',t:'Wie ein Regenbogen entsteht',a:'Wenn die Sonne hinter dir steht und vor dir Regentropfen in der Luft sind, wird das Sonnenlicht in jedem Tropfen gebrochen und gespiegelt. Dabei wird das weiße Licht in seine Farben zerlegt: Rot, Orange, Gelb, Grün, Blau, Indigo und Violett.'},
  {k:['himmel blau','warum ist der himmel blau','himmelsfarbe'],n:'Himmelsfarbe',t:'Warum der Himmel blau ist',a:'Sonnenlicht enthält alle Farben. Trifft es auf die Luftteilchen, wird blaues Licht viel stärker in alle Richtungen gestreut als rotes. Dieses gestreute Blau sehen wir überall am Himmel. Abends ist der Weg durch die Luft länger, das Blau wird weggestreut – deshalb wird der Himmel rot und orange.'},
  {k:['jahreszeiten'],n:'Jahreszeiten',t:'Wie Jahreszeiten entstehen',a:'Die Erdachse ist um etwa 23,4 Grad geneigt. Auf ihrem Weg um die Sonne ist deshalb mal die Nordhalbkugel, mal die Südhalbkugel stärker zur Sonne geneigt. Dort fallen die Strahlen steiler ein und die Tage sind länger – es ist Sommer. Mit dem Abstand zur Sonne hat das nichts zu tun.'},
  {k:['ebbe','flut','gezeiten'],t:'Ebbe und Flut',a:'Die Gezeiten entstehen vor allem durch die Anziehungskraft des Mondes, die das Wasser der Meere zu sich zieht. Dadurch bilden sich zwei Flutberge auf der Erde. Da sich die Erde dreht, wechseln Ebbe und Flut ungefähr alle sechs Stunden.'},
  {k:['schlaf','schlafen'],t:'Schlaf',a:'Im Schlaf erholt sich der Körper, und das Gehirn sortiert das Gelernte des Tages. Jugendliche brauchen etwa 8 bis 10 Stunden, Erwachsene 7 bis 9. Regelmäßige Schlafzeiten und wenig Bildschirmlicht am Abend helfen beim Einschlafen.'},
  {k:['ernährung','gesund essen','gesunde ernährung'],t:'Gesunde Ernährung',a:'Eine ausgewogene Ernährung besteht vor allem aus Gemüse, Obst und Vollkornprodukten, ergänzt durch Eiweiß aus Hülsenfrüchten, Milchprodukten, Fisch oder Fleisch. Wasser ist das beste Getränk. Zucker, Salz und stark verarbeitete Lebensmittel sollte man nur in Maßen essen.'},
  {k:['lerntipps','besser lernen','wie lerne ich'],n:'Lernen',t:'So lernst du besser',a:'Lerne lieber öfter kurz als einmal lang – verteilt über mehrere Tage. Erkläre den Stoff in eigenen Worten oder teste dich selbst; das bringt mehr als nur Lesen. Mach Pausen, schlaf genug und lerne Schwieriges zuerst, solange du frisch bist.',m:'Tipp: Lass Clarify einen Test zu deinem Thema erstellen.'},
  {k:['clarify'],t:'Clarify',a:'Ich bin Clarify – eine KI, die komplett auf deinem Gerät läuft. Ich habe keine Verbindung zu Servern oder anderen KIs. Ich kann Tests, Bilder, Aufgaben, Texte, Pläne und Zusammenfassungen erstellen, rechnen, erklären und mir Dinge merken.'}
];

/* ---------- Länder und Hauptstädte ---------- */
const LAENDER = [
  ['Deutschland','Berlin'],['Frankreich','Paris'],['Italien','Rom'],['Spanien','Madrid'],['Portugal','Lissabon'],
  ['Österreich','Wien'],['Schweiz','Bern'],['Niederlande','Amsterdam'],['Belgien','Brüssel'],['Polen','Warschau'],
  ['Tschechien','Prag'],['Dänemark','Kopenhagen'],['Schweden','Stockholm'],['Norwegen','Oslo'],['Finnland','Helsinki'],
  ['Griechenland','Athen'],['Ungarn','Budapest'],['Irland','Dublin'],['Großbritannien','London'],['Türkei','Ankara'],
  ['Russland','Moskau'],['Ukraine','Kiew'],['Kroatien','Zagreb'],['Rumänien','Bukarest'],['Bulgarien','Sofia'],
  ['USA','Washington, D.C.'],['Kanada','Ottawa'],['Mexiko','Mexiko-Stadt'],['Brasilien','Brasília'],['Argentinien','Buenos Aires'],
  ['Chile','Santiago de Chile'],['Peru','Lima'],['Ägypten','Kairo'],['Kenia','Nairobi'],['Südafrika','Pretoria'],
  ['Marokko','Rabat'],['Nigeria','Abuja'],['China','Peking'],['Japan','Tokio'],['Südkorea','Seoul'],
  ['Indien','Neu-Delhi'],['Thailand','Bangkok'],['Indonesien','Jakarta'],['Australien','Canberra'],['Neuseeland','Wellington'],
  ['Island','Reykjavík'],['Luxemburg','Luxemburg'],['Slowakei','Bratislava'],['Slowenien','Ljubljana'],['Vietnam','Hanoi']
];

/* ---------- Planeten ---------- */
const PLANETEN = [
  {n:'Merkur',i:'der kleinste Planet und der Sonne am nächsten. Ein Jahr dauert dort nur 88 Tage.'},
  {n:'Venus',i:'der heißeste Planet (über 460 °C), weil ihre dichte Atmosphäre Wärme einschließt.'},
  {n:'Erde',i:'unser Heimatplanet und der einzige bekannte Ort mit Leben.'},
  {n:'Mars',i:'der „rote Planet“. Seine Farbe kommt von Eisenoxid – also Rost.'},
  {n:'Jupiter',i:'der größte Planet. Über 1.300 Erden würden in ihn hineinpassen.'},
  {n:'Saturn',i:'berühmt für seine Ringe aus Eis und Gestein.'},
  {n:'Uranus',i:'ein Eisriese, der fast auf der Seite liegend um die Sonne rollt.'},
  {n:'Neptun',i:'der äußerste Planet mit den stärksten Winden im Sonnensystem.'}
];

/* ---------- Chemische Elemente ---------- */
const ELEMENTE = [
  ['Wasserstoff','H'],['Helium','He'],['Kohlenstoff','C'],['Stickstoff','N'],['Sauerstoff','O'],['Natrium','Na'],
  ['Magnesium','Mg'],['Aluminium','Al'],['Silicium','Si'],['Schwefel','S'],['Chlor','Cl'],['Kalium','K'],
  ['Calcium','Ca'],['Eisen','Fe'],['Kupfer','Cu'],['Zink','Zn'],['Silber','Ag'],['Gold','Au'],['Quecksilber','Hg'],
  ['Blei','Pb'],['Uran','U'],['Neon','Ne'],['Zinn','Sn'],['Platin','Pt']
];

/* ---------- Vokabeln Deutsch – Englisch ---------- */
const VOKABELN = [
  ['Hund','dog'],['Katze','cat'],['Haus','house'],['Baum','tree'],['Buch','book'],['Schule','school'],['Freund','friend'],
  ['Wasser','water'],['Sonne','sun'],['Mond','moon'],['Stern','star'],['Auto','car'],['Fahrrad','bike'],['Stadt','city'],
  ['Straße','street'],['Fenster','window'],['Tür','door'],['Tisch','table'],['Stuhl','chair'],['Apfel','apple'],
  ['Brot','bread'],['Milch','milk'],['Käse','cheese'],['Fisch','fish'],['Vogel','bird'],['Pferd','horse'],
  ['Familie','family'],['Mutter','mother'],['Vater','father'],['Bruder','brother'],['Schwester','sister'],['Kind','child'],
  ['Zeit','time'],['Tag','day'],['Nacht','night'],['Woche','week'],['Jahr','year'],['Morgen','morning'],
  ['Arbeit','work'],['Geld','money'],['Welt','world'],['Land','country'],['Meer','sea'],['Berg','mountain'],
  ['Wald','forest'],['Blume','flower'],['Himmel','sky'],['Regen','rain'],['Schnee','snow'],['Wind','wind'],
  ['groß','big'],['klein','small'],['schnell','fast'],['langsam','slow'],['glücklich','happy'],['traurig','sad'],
  ['schön','beautiful'],['alt','old'],['neu','new'],['warm','warm'],['kalt','cold'],['laufen','run'],
  ['essen','eat'],['trinken','drink'],['schlafen','sleep'],['lesen','read'],['schreiben','write'],['sprechen','speak'],
  ['lernen','learn'],['spielen','play'],['sehen','see'],['hören','hear'],['denken','think'],['helfen','help'],
  ['Frage','question'],['Antwort','answer'],['Hallo','hello'],['danke','thank you'],['bitte','please'],['ja','yes'],
  ['nein','no'],['heute','today'],['morgen','tomorrow'],['gestern','yesterday'],['Liebe','love'],['Farbe','colour'],
  ['rot','red'],['blau','blue'],['grün','green'],['gelb','yellow'],['schwarz','black'],['weiß','white'],
  ['Herz','heart'],['Kopf','head'],['Hand','hand'],['Auge','eye'],['Zug','train'],['Flugzeug','plane'],
  ['Lehrer','teacher'],['Küche','kitchen'],['Garten','garden'],['Spiel','game'],['Musik','music'],['Essen','food']
];

/* ---------- Fragenkataloge für Tests ----------
   q = Frage, a = richtige Antwort, f = falsche Antworten, e = Erklärung (optional) */
const KATALOG = {
  biologie: {name:'Biologie', fragen:[
    {q:'Wo findet die Photosynthese in der Pflanzenzelle statt?',a:'In den Chloroplasten',f:['In den Mitochondrien','Im Zellkern','In der Vakuole']},
    {q:'Welches Gas geben Pflanzen bei der Photosynthese ab?',a:'Sauerstoff',f:['Kohlenstoffdioxid','Stickstoff','Methan']},
    {q:'Wie heißen die „Kraftwerke der Zelle“?',a:'Mitochondrien',f:['Ribosomen','Chloroplasten','Zellwände']},
    {q:'Wie viele Kammern hat das menschliche Herz?',a:'Vier',f:['Zwei','Drei','Sechs']},
    {q:'Welche Blutgefäße führen das Blut vom Herzen weg?',a:'Arterien',f:['Venen','Kapillaren','Lymphbahnen']},
    {q:'Welches ist das größte Organ des Menschen?',a:'Die Haut',f:['Die Leber','Die Lunge','Das Gehirn']},
    {q:'Wie viele Knochen hat ein erwachsener Mensch ungefähr?',a:'206',f:['106','312','520']},
    {q:'Welches Tier ist ein Säugetier?',a:'Der Wal',f:['Der Hai','Der Pinguin','Das Krokodil']},
    {q:'Wie nennt man Tiere, die nur Pflanzen fressen?',a:'Pflanzenfresser (Herbivoren)',f:['Fleischfresser (Karnivoren)','Allesfresser (Omnivoren)','Aasfresser']},
    {q:'Was enthält die Erbinformation eines Lebewesens?',a:'Die DNA',f:['Das Hämoglobin','Das Chlorophyll','Das Insulin']},
    {q:'Wer entwickelte die Evolutionstheorie der natürlichen Selektion?',a:'Charles Darwin',f:['Gregor Mendel','Isaac Newton','Albert Einstein']},
    {q:'Was haben Pflanzenzellen, Tierzellen aber nicht?',a:'Eine Zellwand',f:['Einen Zellkern','Eine Zellmembran','Mitochondrien']},
    {q:'Welche Insekten bilden Staaten mit einer Königin?',a:'Bienen',f:['Marienkäfer','Libellen','Schmetterlinge']},
    {q:'Wogegen helfen Antibiotika?',a:'Gegen Bakterien',f:['Gegen Viren','Gegen Allergien','Gegen Knochenbrüche']},
    {q:'Wie heißt der Prozess, bei dem eine Raupe zum Schmetterling wird?',a:'Metamorphose',f:['Photosynthese','Mitose','Mutation']}
  ]},
  geschichte: {name:'Geschichte', fragen:[
    {q:'In welchem Jahr fiel die Berliner Mauer?',a:'1989',f:['1961','1990','1945']},
    {q:'Wann wurde Deutschland wiedervereinigt?',a:'3. Oktober 1990',f:['9. November 1989','8. Mai 1945','23. Mai 1949']},
    {q:'Mit welchem Ereignis begann die Französische Revolution 1789?',a:'Sturm auf die Bastille',f:['Krönung Napoleons','Bau des Eiffelturms','Westfälischer Frieden']},
    {q:'Wann begann der Zweite Weltkrieg?',a:'1939',f:['1914','1933','1941']},
    {q:'Wann endete der Erste Weltkrieg?',a:'1918',f:['1914','1919','1923']},
    {q:'Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?',a:'Konrad Adenauer',f:['Willy Brandt','Helmut Kohl','Otto von Bismarck']},
    {q:'Welche Stadt war das Zentrum des Römischen Reiches?',a:'Rom',f:['Athen','Karthago','Konstantinopel']},
    {q:'Wer entdeckte 1492 Amerika für Europa?',a:'Christoph Kolumbus',f:['Vasco da Gama','Ferdinand Magellan','Marco Polo']},
    {q:'Wer erfand um 1450 den Buchdruck mit beweglichen Lettern?',a:'Johannes Gutenberg',f:['Martin Luther','Leonardo da Vinci','James Watt']},
    {q:'Wann betraten zum ersten Mal Menschen den Mond?',a:'1969',f:['1957','1975','1961']},
    {q:'Wie nennt man die Zeit von etwa 500 bis 1500 n. Chr.?',a:'Mittelalter',f:['Antike','Neuzeit','Steinzeit']},
    {q:'Wer veröffentlichte 1517 die 95 Thesen?',a:'Martin Luther',f:['Johannes Calvin','Karl der Große','Friedrich der Große']},
    {q:'In welchem Land begann die Industrielle Revolution?',a:'England',f:['Frankreich','Deutschland','USA']},
    {q:'Wann trat das Grundgesetz in Kraft?',a:'1949',f:['1945','1955','1990']},
    {q:'Welches Bauwerk ließen die alten Ägypter für ihre Pharaonen errichten?',a:'Pyramiden',f:['Aquädukte','Kolosseen','Burgen']}
  ]},
  physik: {name:'Physik', fragen:[
    {q:'Wie schnell ist Licht im Vakuum ungefähr?',a:'300.000 km pro Sekunde',f:['300 km pro Sekunde','30.000 km pro Stunde','3 Millionen km pro Sekunde']},
    {q:'In welcher Einheit misst man die elektrische Spannung?',a:'Volt',f:['Ampere','Ohm','Watt']},
    {q:'In welcher Einheit misst man die Kraft?',a:'Newton',f:['Joule','Pascal','Kelvin']},
    {q:'Wie lautet das Ohmsche Gesetz?',a:'U = R · I',f:['E = m · c²','F = m · a','P = U / I']},
    {q:'Bei wie viel Grad Celsius siedet Wasser auf Meereshöhe?',a:'100 °C',f:['90 °C','120 °C','80 °C']},
    {q:'Was breitet sich im Weltall NICHT aus?',a:'Schall',f:['Licht','Wärmestrahlung','Radiowellen']},
    {q:'Wie groß ist die Fallbeschleunigung auf der Erde etwa?',a:'9,81 m/s²',f:['1,62 m/s²','24,8 m/s²','3,7 m/s²']},
    {q:'Welcher Physiker stellte die Relativitätstheorie auf?',a:'Albert Einstein',f:['Isaac Newton','Marie Curie','Niels Bohr']},
    {q:'Was passiert mit gleichen Magnetpolen?',a:'Sie stoßen sich ab',f:['Sie ziehen sich an','Nichts','Sie werden heiß']},
    {q:'In welcher Einheit wird Energie gemessen?',a:'Joule',f:['Newton','Hertz','Volt']},
    {q:'Wie nennt man den Übergang von flüssig zu gasförmig?',a:'Verdampfen',f:['Kondensieren','Schmelzen','Erstarren']},
    {q:'Was misst man in Hertz?',a:'Die Frequenz',f:['Die Lautstärke','Die Temperatur','Den Druck']}
  ]},
  chemie: {name:'Chemie', fragen:[
    {q:'Was ist die chemische Formel von Wasser?',a:'H₂O',f:['CO₂','O₂','NaCl']},
    {q:'Welchen pH-Wert hat eine neutrale Lösung?',a:'7',f:['0','1','14']},
    {q:'Woraus besteht Kochsalz chemisch?',a:'Natriumchlorid',f:['Calciumcarbonat','Kaliumnitrat','Magnesiumsulfat']},
    {q:'Welches Teilchen im Atom ist negativ geladen?',a:'Das Elektron',f:['Das Proton','Das Neutron','Der Atomkern']},
    {q:'Wie nennt man Stoffe mit einem pH-Wert unter 7?',a:'Säuren',f:['Basen','Salze','Edelgase']},
    {q:'Welches Gas brauchen Feuer zum Brennen?',a:'Sauerstoff',f:['Stickstoff','Helium','Kohlenstoffdioxid']},
    {q:'Welches Element ist ein Edelgas?',a:'Neon',f:['Natrium','Eisen','Chlor']},
    {q:'Woraus besteht ein Diamant?',a:'Kohlenstoff',f:['Silicium','Quarz','Glas']},
    {q:'Wie heißt die Tabelle, in der alle Elemente geordnet sind?',a:'Periodensystem',f:['Elementkatalog','Atomliste','Stofftabelle']},
    {q:'Was entsteht, wenn Eisen rostet?',a:'Eisenoxid',f:['Eisenchlorid','Stahl','Eisensulfat']}
  ]},
  deutsch: {name:'Deutsch', fragen:[
    {q:'Welche Wortart ist „schnell“?',a:'Adjektiv',f:['Nomen','Verb','Präposition']},
    {q:'Welche Wortart ist „Freundschaft“?',a:'Nomen',f:['Adjektiv','Verb','Adverb']},
    {q:'Wie fragt man nach dem Subjekt?',a:'Wer oder was?',f:['Wen oder was?','Wem?','Wessen?']},
    {q:'Welcher Satz ist richtig geschrieben?',a:'Ich freue mich, dass du kommst.',f:['Ich freue mich das du kommst.','Ich freue mich, das du kommst.','Ich freue mich dass, du kommst.']},
    {q:'Was ist die Mehrzahl von „Baum“?',a:'Bäume',f:['Baume','Bäumen','Baums']},
    {q:'In welcher Zeitform steht „ich bin gelaufen“?',a:'Perfekt',f:['Präteritum','Präsens','Futur I']},
    {q:'Was ist eine Metapher?',a:'Ein sprachliches Bild ohne „wie“',f:['Ein Vergleich mit „wie“','Ein Reim am Zeilenende','Eine Übertreibung']},
    {q:'Welches Wort wird großgeschrieben?',a:'das Laufen (im Satz „Das Laufen macht Spaß“)',f:['laufen (im Satz „Wir laufen heim“)','schnell','und']},
    {q:'Welcher Artikel gehört zu „Mädchen“?',a:'das',f:['die','der','den']},
    {q:'Wie viele Fälle (Kasus) hat die deutsche Sprache?',a:'Vier',f:['Drei','Fünf','Sechs']},
    {q:'Was ist das Präteritum von „gehen“ (ich …)?',a:'ging',f:['gehte','gang','bin gegangen']},
    {q:'Welche Textsorte informiert sachlich über ein Ereignis?',a:'Bericht',f:['Gedicht','Märchen','Fabel']}
  ]},
  informatik: {name:'Informatik', fragen:[
    {q:'Mit welchen zwei Ziffern arbeitet ein Computer intern?',a:'0 und 1',f:['1 und 2','0 und 9','A und B']},
    {q:'Wie viele Bit hat ein Byte?',a:'8',f:['4','10','16']},
    {q:'Wofür steht „CPU“?',a:'Central Processing Unit',f:['Computer Power Unit','Central Program Utility','Control Panel Unit']},
    {q:'Was ist ein Algorithmus?',a:'Eine eindeutige Schritt-für-Schritt-Anleitung',f:['Ein Computervirus','Ein Bauteil im Computer','Eine Programmiersprache']},
    {q:'Welche Sprache beschreibt den Aufbau einer Webseite?',a:'HTML',f:['SQL','Excel','PDF']},
    {q:'Was ist ein sicheres Passwort?',a:'Lang, mit Buchstaben, Zahlen und Zeichen',f:['Der eigene Vorname','123456','Das Geburtsdatum']},
    {q:'Welches Gerät ist ein Eingabegerät?',a:'Tastatur',f:['Monitor','Drucker','Lautsprecher']},
    {q:'Was speichert Daten auch ohne Strom dauerhaft?',a:'SSD oder Festplatte',f:['Arbeitsspeicher (RAM)','Prozessor','Grafikkarte']},
    {q:'Wie viele Byte sind ungefähr ein Kilobyte?',a:'1.000',f:['100','10.000','1.000.000']},
    {q:'Was ist „Phishing“?',a:'Der Versuch, über gefälschte Nachrichten Daten zu stehlen',f:['Ein Programm zum Angeln','Eine Speicherart','Eine Spielekonsole']}
  ]},
  weltall: {name:'Weltall', fragen:[
    {q:'Welcher Planet ist der Sonne am nächsten?',a:'Merkur',f:['Venus','Mars','Erde']},
    {q:'Welcher ist der größte Planet unseres Sonnensystems?',a:'Jupiter',f:['Saturn','Neptun','Erde']},
    {q:'Welcher Planet wird „der rote Planet“ genannt?',a:'Mars',f:['Venus','Jupiter','Merkur']},
    {q:'Wie viele Planeten hat unser Sonnensystem?',a:'Acht',f:['Sieben','Neun','Zehn']},
    {q:'Wie lange braucht Sonnenlicht ungefähr bis zur Erde?',a:'8 Minuten',f:['8 Sekunden','8 Stunden','8 Tage']},
    {q:'Was ist die Sonne?',a:'Ein Stern',f:['Ein Planet','Ein Mond','Ein Komet']},
    {q:'Wie heißt unsere Galaxie?',a:'Milchstraße',f:['Andromeda','Orion','Sirius']},
    {q:'Welcher Planet hat die auffälligsten Ringe?',a:'Saturn',f:['Mars','Venus','Merkur']},
    {q:'Wie alt ist das Universum ungefähr?',a:'13,8 Milliarden Jahre',f:['4,5 Milliarden Jahre','6.000 Jahre','100 Milliarden Jahre']},
    {q:'Wer betrat 1969 als erster Mensch den Mond?',a:'Neil Armstrong',f:['Juri Gagarin','Buzz Aldrin','Alexander Gerst']}
  ]},
  allgemeinwissen: {name:'Allgemeinwissen', fragen:[
    {q:'Wie viele Kontinente gibt es?',a:'Sieben',f:['Fünf','Sechs','Acht']},
    {q:'Welcher ist der längste Fluss der Welt?',a:'Der Nil (je nach Messung auch der Amazonas)',f:['Der Rhein','Die Donau','Die Wolga']},
    {q:'Welcher ist der höchste Berg der Erde?',a:'Mount Everest',f:['K2','Mont Blanc','Kilimandscharo']},
    {q:'Welcher ist der größte Ozean?',a:'Pazifischer Ozean',f:['Atlantischer Ozean','Indischer Ozean','Arktischer Ozean']},
    {q:'Wer malte die „Mona Lisa“?',a:'Leonardo da Vinci',f:['Michelangelo','Vincent van Gogh','Pablo Picasso']},
    {q:'Wie viele Tage hat ein Schaltjahr?',a:'366',f:['365','364','360']},
    {q:'Welches ist das größte Land der Erde nach Fläche?',a:'Russland',f:['Kanada','China','USA']},
    {q:'Wer komponierte die „Neunte Sinfonie“ mit der „Ode an die Freude“?',a:'Ludwig van Beethoven',f:['Wolfgang Amadeus Mozart','Johann Sebastian Bach','Richard Wagner']},
    {q:'Wie viele Spieler hat eine Fußballmannschaft auf dem Feld?',a:'Elf',f:['Zehn','Neun','Zwölf']},
    {q:'In welcher Stadt steht der Eiffelturm?',a:'Paris',f:['Lyon','Brüssel','Rom']},
    {q:'Welche Farbe entsteht aus Blau und Gelb?',a:'Grün',f:['Lila','Orange','Braun']},
    {q:'Welches Tier ist das größte der Welt?',a:'Blauwal',f:['Afrikanischer Elefant','Giraffe','Pottwal']},
    {q:'Wie viele Minuten hat ein Tag?',a:'1.440',f:['1.240','1.600','960']},
    {q:'Welches Instrument hat 88 Tasten?',a:'Klavier',f:['Gitarre','Geige','Akkordeon']},
    {q:'Wie oft finden Olympische Sommerspiele statt?',a:'Alle vier Jahre',f:['Jedes Jahr','Alle zwei Jahre','Alle fünf Jahre']}
  ]}
};

/* ---------- Witze, Zitate, Ideen ---------- */
const WITZE = [
  'Treffen sich zwei Magneten. Sagt der eine: „Was soll ich heute bloß anziehen?“',
  'Warum können Geister so schlecht lügen? – Weil man durch sie hindurchsieht.',
  'Was macht ein Pirat am Computer? – Er drückt die Enter-Taste.',
  'Wie nennt man einen Bumerang, der nicht zurückkommt? – Stock.',
  'Sagt die Null zur Acht: „Schicker Gürtel!“',
  'Warum gehen Ameisen nicht in die Kirche? – Weil sie In-Sekten sind.',
  'Was ist grün und klopft an die Tür? – Ein Klopfsalat.',
  'Lehrerin: „Wer kann mir fünf Tiere aus Afrika nennen?“ – Schüler: „Vier Elefanten und ein Löwe.“',
  'Was sitzt auf dem Baum und schreit „Aha“? – Ein Uhu mit Sprachfehler.',
  'Warum guckt das Mathebuch so traurig? – Es hat zu viele Probleme.',
  'Wie nennt man ein Schaf ohne Beine? – Eine Wolke.',
  'Was ist orange und läuft durch den Wald? – Eine Wanderine.'
];

const ZITATE = [
  ['Der Weg ist das Ziel.','Konfuzius zugeschrieben'],
  ['Wer immer tut, was er schon kann, bleibt immer das, was er schon ist.','Henry Ford zugeschrieben'],
  ['Es ist nicht wenig Zeit, die wir haben, sondern es ist viel Zeit, die wir nicht nutzen.','Seneca'],
  ['Phantasie ist wichtiger als Wissen, denn Wissen ist begrenzt.','Albert Einstein'],
  ['Auch aus Steinen, die einem in den Weg gelegt werden, kann man Schönes bauen.','Johann Wolfgang von Goethe zugeschrieben'],
  ['Der beste Weg, die Zukunft vorauszusagen, ist, sie zu gestalten.','Willy Brandt zugeschrieben'],
  ['Man muss das Unmögliche versuchen, um das Mögliche zu erreichen.','Hermann Hesse'],
  ['Kleine Schritte sind besser als keine Schritte.','Sprichwort']
];

const IDEEN = {
  geschenk:['Ein selbst gestaltetes Fotobuch mit gemeinsamen Erinnerungen','Ein Gutschein für einen gemeinsamen Ausflug','Eine Pflanze mit einer persönlichen Karte','Ein Glas mit 52 Zetteln – ein schöner Gedanke für jede Woche','Ein Kochkurs oder Workshop zum Lieblingsthema','Eine Playlist mit Songs, die euch verbinden, plus Kopfhörer','Ein gutes Buch mit einer Widmung auf der ersten Seite','Ein Erlebnis statt eines Dings: Konzert, Kletterhalle, Escape-Room'],
  party:['Mottoparty mit einfacher Verkleidung (z. B. „Farben“ oder „80er“)','Pizza zum Selbstbelegen als Mitmach-Essen','Fotoecke mit Requisiten aus Pappe','Quiz über das Geburtstagskind','Karaoke- oder Tanz-Challenge','Picknick-Party im Park','Spieleabend mit Turnier und kleinen Preisen'],
  freizeit:['Einen neuen Ort in der Nähe zu Fuß erkunden','Ein Gericht kochen, das du noch nie gemacht hast','Ein Fotospaziergang mit einem Thema (z. B. „Kreise“)','Etwas reparieren oder ausmisten','Ein Hörbuch beim Spazierengehen hören','Einen echten Brief an jemanden schreiben, den du magst','Ein kleines Kunstprojekt: Zeichnen, Basteln, Collage','Sport ausprobieren, den du nicht kennst'],
  essen:['Ofengemüse mit Feta und Kräutern','Pasta mit Tomaten, Knoblauch und Basilikum','Bunte Bowl mit Reis, Gemüse und Hummus','Pfannkuchen – süß oder herzhaft','Linsensuppe mit Karotten','Wraps mit allem, was der Kühlschrank hergibt','Kartoffelsuppe mit Brot','Shakshuka: Eier in würziger Tomatensoße'],
  projekt:['Ein Kurzfilm mit dem Tablet','Ein eigenes Kochbuch mit Familienrezepten','Ein Insektenhotel bauen','Eine Umfrage in der Klasse auswerten und als Grafik zeigen','Eine kleine Webseite über dein Hobby','Ein Podcast mit drei Folgen','Ein Experiment zum Pflanzenwachstum'],
  reise:['Eine Städtereise mit dem Zug','Wandern mit Übernachtung in einer Hütte','Ein Tag am See mit Picknick','Radtour entlang eines Flusses','Zelten auf einem Campingplatz','Ein Museumstag mit Café-Pause'],
  sport:['Joggen in Intervallen: 1 Minute laufen, 1 Minute gehen','Yoga für 15 Minuten am Morgen','Radfahren zur Schule oder Arbeit','Seilspringen','Schwimmen','Ein Teamsport im Verein'],
  name:['Nova','Luma','Kiro','Mila','Fynn','Elio','Ivy','Juna','Taro','Lio','Ronja','Maxim']
};
