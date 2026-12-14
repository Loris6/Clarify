/* =========================================================
   Clarify – Icons
   Über 200 selbst gezeichnete Linien-Icons.
   Jedes Icon ist eine kurze Zeichen-Anleitung auf einem 48 × 48 Raster.

   So liest man eine Anleitung (Teile mit ";" getrennt):
     c x y r          Kreis
     f x y r          gefüllter Punkt
     e x y rx ry      Ellipse
     o x y rx ry grad gedrehte Ellipse
     r x y b h rund   Rechteck
     l x1 y1 x2 y2 …  Linie (auch mit mehreren Punkten)
     g x1 y1 x2 y2 …  geschlossene Form
     p …              freier SVG-Pfad
   Ein "!" davor bedeutet: in der Farbe zeichnen (sonst Grundfarbe).
   ========================================================= */

const ICON_LISTE = {
	// Verkehr
	zug: "r 11 4 26 35 10; p M16 11h16l-1 11H17z; !l 16 30 20 30; !l 28 30 32 30; l 17 39 14 44; l 31 39 34 44",
	zugseite: "p M4 32V20a8 8 0 0 1 8-8h22c5 0 10 6 10 12v8z; l 4 32 44 32; !l 10 18 16 18; !l 20 18 26 18; !l 30 18 36 18; c 12 37 3; c 34 37 3",
	tram: "r 12 10 24 30 6; l 24 4 24 10; l 18 4 30 4; r 16 15 16 9 2; !l 17 32 21 32; !l 27 32 31 32; l 16 40 13 44; l 32 40 35 44",
	bus: "r 9 6 30 32 5; l 9 24 39 24; l 15 12 33 12; !c 16 31 2; !c 32 31 2; l 14 38 14 43; l 34 38 34 43",
	ubahn: "c 24 24 19; !p M17 14v12a7 7 0 0 0 14 0V14",
	haltestelle: "l 24 44 24 22; c 24 13 9; !p M20 9v8m8-8v8m-8-4h8",
	schienen: "l 14 4 6 44; l 34 4 42 44; !l 12 12 36 12; !l 10 22 38 22; !l 8 32 40 32",
	fahrrad: "c 12 32 8; c 36 32 8; l 12 32 20 18 30 18 36 32; l 20 18 26 32 30 18; !l 16 13 22 13; l 30 18 28 12 33 12",
	roller: "c 10 34 6; c 38 34 6; p M10 34h14l6-14h6; l 30 20 27 12 22 12; !p M18 28h10",
	auto: "p M8 30v-6l5-9h22l5 9v6a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z; l 8 24 40 24; !c 15 28 1.8; !c 33 28 1.8; l 12 32 12 37; l 36 32 36 37",
	lkw: "r 4 12 26 22 2; p M30 18h8l6 8v8H30z; c 12 36 4; c 34 36 4; !l 30 26 44 26",
	flugzeug: "p M24 4c2 0 3 2 3 5v9l15 8v4l-15-4v8l5 4v3l-8-2-8 2v-3l5-4v-8L6 30v-4l15-8V9c0-3 1-5 3-5z; !l 24 10 24 15",
	schiff: "p M6 30h36l-5 10H11z; l 12 30 12 20 36 20 36 30; l 18 20 18 12 28 12 28 20; !p M4 45c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2",
	rakete: "p M24 4c7 6 9 14 7 26H17C15 18 17 10 24 4z; c 24 17 3.5; l 17 26 11 32 11 36 17 33; l 31 26 37 32 37 36 31 33; !l 21 36 21 41; !l 27 36 27 41; !l 24 36 24 44",
	ampel: "r 16 4 16 40 6; !c 24 13 3.5; c 24 24 3.5; c 24 35 3.5",
	parken: "r 6 6 36 36 6; !p M18 34V14h7a6 6 0 0 1 0 12h-7",
	ticket: "p M6 12h36v8a4 4 0 0 0 0 8v8H6v-8a4 4 0 0 0 0-8z; l 30 12 30 36; !l 12 20 22 20; l 12 27 20 27",
	sitz: "p M14 6v20a4 4 0 0 0 4 4h14l4 12; l 14 30 12 44; l 18 36 32 36; !c 24 12 4",
	koffer: "r 8 14 32 26 4; p M18 14V9h12v5; l 18 14 18 40; l 30 14 30 40; !l 8 30 40 30",
	rucksack: "p M14 14a10 10 0 0 1 20 0v26a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z; r 18 26 12 10 2; p M20 14v-6h8v6; !l 18 30 30 30",
	kinderwagen: "p M8 12h4l4 18h24c0-10-6-18-16-18v18; c 18 39 4; c 34 39 4; !l 16 24 40 24",
	rollstuhl: "c 26 7 3.5; l 26 12 26 26 36 26 40 36; !p M20 20a12 12 0 1 0 12 18",
	kompass: "c 24 24 19; l 24 5 24 9; l 24 39 24 43; l 5 24 9 24; l 39 24 43 24; !g 31 13 27 27 17 35 21 21",
	pin: "p M24 44S10 30 10 19a14 14 0 0 1 28 0c0 11-14 25-14 25z; !c 24 19 5",
	karte: "g 5 10 17 6 31 10 43 6 43 38 31 42 17 38 5 42; l 17 6 17 38; l 31 10 31 42; !l 21 21 27 27; !l 27 21 21 27",
	globus: "c 24 24 19; e 24 24 8 19; l 5 24 43 24; !l 8 14 40 14; !l 8 34 40 34",
	hotel: "l 4 12 4 40; l 4 30 44 30 44 40; l 4 24 44 24; l 44 24 44 30; !r 9 17 10 7 3",
	zelt: "g 4 40 24 6 44 40; l 24 6 24 40; !g 17 40 24 27 31 40",
	leuchtturm: "p M18 44l3-28h6l3 28z; r 18 10 12 6 1; l 20 10 24 4 28 10; !l 20 30 28 30; !l 32 12 42 9; !l 16 12 6 9",
	anker: "c 24 8 4; l 24 12 24 42; l 16 19 32 19; !p M6 28a18 16 0 0 0 36 0; l 6 28 10 31; l 42 28 38 31",

	// Häuser und Orte
	haus: "l 6 22 24 7 42 22; l 11 18 11 41 37 41 37 18; !r 20 28 8 13 1",
	hochhaus: "r 10 6 18 36 2; l 28 18 38 18 38 42 6 42; !l 15 12 17 12; !l 21 12 23 12; l 15 19 17 19; l 21 19 23 19; l 15 26 17 26; l 21 26 23 26; l 32 26 34 26; l 32 33 34 33",
	schule: "l 6 18 24 8 42 18; l 10 18 10 42 38 42 38 18; !r 20 30 8 12 1; c 24 22 3",
	fabrik: "p M4 42V22l10 6v-6l10 6v-6l10 6V6h8v36z; !r 10 34 6 4 1; !r 20 34 6 4 1",
	burg: "p M6 42V14h6v6h6v-6h12v6h6v-6h6v28z; !p M20 42V32a4 4 0 0 1 8 0v10",
	kirche: "l 24 4 24 12; l 20 7 28 7; l 12 22 24 12 36 22; r 14 22 20 22 1; !p M21 44v-8a3 3 0 0 1 6 0v8",
	bank: "l 4 16 24 6 44 16; l 4 16 44 16; l 10 20 10 36; l 19 20 19 36; l 29 20 29 36; l 38 20 38 36; !l 4 42 44 42",
	laden: "p M6 18l4-10h28l4 10; l 8 18 8 42 40 42 40 18; l 6 18 42 18; !r 14 26 10 16 1; r 28 26 8 7 1",

	// Lernen und Schule
	buch: "p M8 8h12a4 4 0 0 1 4 4v30a3 3 0 0 0-3-3H8z; p M40 8H28a4 4 0 0 0-4 4v30a3 3 0 0 1 3-3h13z; !l 12 16 19 16; !l 12 22 19 22",
	buchoffen: "p M24 12c-6-4-14-4-20-2v30c6-2 14-2 20 2 6-4 14-4 20-2V10c-6-2-14-2-20 2z; l 24 12 24 42; !l 9 18 19 18; !l 29 18 39 18",
	buecher: "r 6 10 8 32 1; r 16 6 8 36 1; p M27 12l7-2 7 30-7 2z; !l 6 18 14 18; !l 16 14 24 14",
	stift: "p M32 6l10 10-24 24H8V30z; l 28 10 38 20; !p M8 30v10h10",
	lineal: "p M6 30L30 6l12 12-24 24z; !l 14 26 18 30; l 19 21 21 23; !l 24 16 28 20; l 29 11 31 13",
	rechner: "r 10 4 28 40 4; !r 15 9 18 8 2; f 17 24 1.7; f 24 24 1.7; f 31 24 1.7; f 17 31 1.7; f 24 31 1.7; f 31 31 1.7; f 17 38 1.7; f 24 38 1.7; !f 31 38 1.7",
	klemmbrett: "r 9 8 30 36 4; r 17 4 14 8 3; !l 16 26 21 31 32 20",
	dokument: "p M12 4h16l10 10v30H12z; l 28 4 28 14 38 14; !l 17 22 31 22; l 17 29 31 29; l 17 36 26 36",
	notizblock: "r 9 8 30 36 3; l 16 4 16 11; l 24 4 24 11; l 32 4 32 11; !l 15 20 33 20; l 15 27 33 27; l 15 34 26 34",
	ordner: "p M4 12a3 3 0 0 1 3-3h10l4 5h20a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z; !l 4 20 44 20",
	abschluss: "g 24 8 44 18 24 28 4 18; p M12 22v10c6 5 18 5 24 0V22; !l 40 20 40 32",
	checkliste: "l 6 12 10 16 16 8; l 6 26 10 30 16 22; !l 22 12 42 12; !l 22 26 42 26; !l 22 38 42 38; c 10 38 3",
	tafel: "r 4 6 40 28 2; l 14 34 10 44; l 34 34 38 44; !l 10 14 22 14; !l 10 22 30 22; l 26 14 36 14",
	gehirn: "p M24 8a8 8 0 0 0-14 4 8 8 0 0 0-2 14 8 8 0 0 0 6 12 8 8 0 0 0 10 2z; p M24 8a8 8 0 0 1 14 4 8 8 0 0 1 2 14 8 8 0 0 1-6 12 8 8 0 0 1-10 2; !l 24 8 24 40; !l 14 20 19 20; !l 29 28 34 28",
	gluehbirne: "p M17 30c-4-3-7-7-7-13a14 14 0 0 1 28 0c0 6-3 10-7 13v4H17z; l 18 39 30 39; l 20 44 28 44; !p M24 10a7 7 0 0 1 7 7",
	uebersetzen: "r 4 6 22 22 3; p M9 22l6-12 6 12m-10-4h8; !r 22 20 22 22 3; !p M27 26h12m-6-2v2c0 6-3 10-6 12m4-7c2 3 5 5 8 6",
	prozent: "l 38 8 10 40; c 14 14 5; !c 34 34 5",
	euro: "p M34 10a14 14 0 1 0 0 28; !l 8 20 26 20; !l 8 28 24 28",
	formel: "p M28 6c-4 0-6 2-6 6v24c0 4-2 6-6 6; l 14 20 30 20; !l 32 28 42 38; !l 42 28 32 38",
	pi: "l 8 12 40 12; l 18 12 16 38; !p M30 12v20c0 4 2 6 6 6",
	dreieck: "g 24 6 44 40 4 40; !p M10 40v-6h6",
	zirkel: "c 24 8 3; l 24 11 12 42; l 24 11 36 42; !p M12 32c8 4 16 4 24 0",

	// Technik
	handy: "r 13 4 22 40 5; l 21 9 27 9; !l 21 38 27 38",
	tablet: "r 7 6 34 36 4; !c 24 37 1.6",
	laptop: "r 10 10 28 20 2; p M4 36h40l-3 4H7z; !l 15 25 21 19",
	monitor: "r 5 7 38 26 3; l 24 33 24 40; l 16 41 32 41; !l 11 27 17 27",
	tastatur: "r 4 14 40 22 3; f 11 21 1.4; f 17 21 1.4; f 23 21 1.4; f 29 21 1.4; f 35 21 1.4; f 11 27 1.4; f 37 27 1.4; !l 15 30 33 30",
	maus: "r 14 6 20 36 10; l 24 6 24 18; !l 24 11 24 14",
	kopfhoerer: "p M8 30v-6a16 16 0 0 1 32 0v6; !r 6 28 8 13 3; !r 34 28 8 13 3",
	mikrofon: "r 17 4 14 24 7; p M10 22a14 14 0 0 0 28 0; l 24 36 24 44; !l 22 12 26 12; !l 22 18 26 18",
	kamera: "p M6 14h8l3-5h14l3 5h8v26H6z; c 24 26 7; !c 24 26 3; !f 36 19 1.5",
	radio: "r 4 16 40 26 4; l 10 16 34 6; c 32 29 6; !l 10 24 22 24; !l 10 30 22 30; !l 10 36 22 36",
	fernseher: "r 4 12 40 28 4; l 16 4 24 12 32 4; !l 10 34 16 34",
	drucker: "r 4 18 40 16 3; p M12 18V6h24v12; r 12 28 24 14 1; !f 37 24 1.6; !l 17 34 31 34",
	wlan: "p M6 18a26 26 0 0 1 36 0; p M12 25a17 17 0 0 1 24 0; !p M18 32a8 8 0 0 1 12 0; !f 24 39 2.2",
	batterie: "r 4 14 36 20 4; l 42 21 42 27; !r 9 19 15 10 2",
	stecker: "l 18 4 18 12; l 30 4 30 12; p M12 12h24v8a12 12 0 0 1-24 0z; l 24 32 24 44; !l 20 21 28 21",
	power: "p M16 10a16 16 0 1 0 16 0; !l 24 4 24 22",
	code: "l 15 14 5 24 15 34; l 33 14 43 24 33 34; !l 28 8 20 40",
	terminal: "r 4 8 40 32 4; l 11 18 18 24 11 30; !l 22 31 34 31",
	datenbank: "e 24 10 16 5; p M8 10v28c0 3 7 5 16 5s16-2 16-5V10; p M8 24c0 3 7 5 16 5s16-2 16-5; !l 30 34 35 33",
	qr: "r 6 6 13 13 2; r 29 6 13 13 2; r 6 29 13 13 2; !r 10 10 5 5 1; !r 33 10 5 5 1; !r 10 33 5 5 1; f 33 33 1.8; f 40 33 1.8; f 33 40 1.8; !f 40 40 1.8",
	roboter: "r 10 14 28 24 6; l 24 6 24 14; !c 24 5 2; !f 18 25 2.2; !f 30 25 2.2; l 19 32 29 32; l 6 22 6 30; l 42 22 42 30",
	chip: "r 12 12 24 24 3; l 18 6 18 12; l 24 6 24 12; l 30 6 30 12; l 18 36 18 42; l 24 36 24 42; l 30 36 30 42; l 6 18 12 18; l 6 30 12 30; l 36 18 42 18; l 36 30 42 30; !r 19 19 10 10 1",
	wolkehoch: "p M14 36h22a8 8 0 0 0 0-16 12 12 0 0 0-23-1 8 8 0 0 0 1 17z; !l 24 38 24 24; !l 19 29 24 24 29 29",
	link: "p M20 28l8-8; p M22 14l4-4a7 7 0 0 1 10 10l-4 4; !p M26 34l-4 4a7 7 0 0 1-10-10l4-4",
	satellit: "r 18 18 12 12 2; o 11 11 8 4 -45; o 37 37 8 4 -45; !p M30 34a8 8 0 0 0 4-4; !p M30 40a14 14 0 0 0 10-10",

	// Kommunikation
	brief: "r 5 11 38 26 3; !l 7 14 24 27 41 14",
	briefoffen: "l 6 20 6 42 42 42 42 20; l 6 20 12 15; l 42 20 36 15; l 6 42 20 30; l 42 42 28 30; l 12 24 12 8 36 8 36 24; !l 17 14 31 14; l 17 20 31 20",
	telefon: "p M14 6l6 1 3 8-4 3c2 5 6 9 11 11l3-4 8 3 1 6c0 2-2 4-4 4C21 38 10 27 10 10c0-2 2-4 4-4z; !p M28 6a14 14 0 0 1 14 14; !p M28 12a8 8 0 0 1 8 8",
	sprechblase: "p M8 8h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H20l-9 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z; !l 13 17 33 17; l 13 24 27 24",
	chats: "p M4 6h24a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H14l-6 6v-6H4z; p M35 18h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-3v6l-6-6H22a3 3 0 0 1-3-3v-5; !l 10 13 24 13",
	megafon: "p M6 20h8l20-10v28L14 28H6z; l 14 28 18 40; !p M38 18a8 8 0 0 1 0 12",
	glocke: "p M12 34V22a12 12 0 0 1 24 0v12l4 4H8z; !p M20 41a4 4 0 0 0 8 0; l 24 6 24 10",
	teilen: "c 34 10 5; c 14 24 5; c 34 38 5; !l 18 22 30 12; !l 18 26 30 36",
	person: "c 24 15 8; p M8 43a16 16 0 0 1 32 0; !p M18 31l6 6 6-6",
	gruppe: "c 17 16 6; c 33 18 5; p M5 40a12 12 0 0 1 24 0; p M29 31a10 10 0 0 1 14 9; !l 12 40 22 40",
	handschlag: "p M4 20l8-6 8 3 6-3 6 1 12 9-6 6; p M20 17l-6 6a3 3 0 0 0 4 4l6-4 10 9; !p M14 29l6 6m-1-9l7 7m-1-9l6 6",
	daumen: "r 6 20 8 22 1; p M14 22l8-14c3 0 5 2 4 6l-2 6h12a4 4 0 0 1 4 5l-3 12a4 4 0 0 1-4 3H14; !l 26 26 34 26",
	smiley: "c 24 24 19; !p M16 28a9 9 0 0 0 16 0; f 18 19 1.8; f 30 19 1.8",
	auge: "p M4 24c6-10 13-14 20-14s14 4 20 14c-6 10-13 14-20 14S10 34 4 24z; !c 24 24 6",
	fingerabdruck: "p M14 38c-3-6-4-12-2-18; p M20 42c-4-8-5-16-1-22 3-4 9-4 12 0; p M34 36c2-6 2-12 0-16; !p M26 42c-3-6-4-12-2-18",

	// Medien und Freizeit
	note: "l 18 34 18 8 38 4 38 30; c 13 34 5; !c 33 30 5; l 18 14 38 10",
	gitarre: "p M30 18c-4-2-10 0-12 4-6 0-12 6-10 14 2 7 12 8 16 2 6-2 8-8 6-12 4-4 2-8 0-8z; l 28 20 42 6; !c 22 30 3",
	bild: "r 5 8 38 32 3; l 5 34 17 22 27 32 32 27 43 38; !c 32 17 4",
	film: "r 6 18 36 24 3; p M6 18l2-8 34-4 2 8; l 14 9 18 16; l 24 8 28 15; !g 21 25 21 35 29 30",
	play: "c 24 24 19; !g 20 16 20 32 32 24",
	gamepad: "p M14 14h20a10 10 0 0 1 10 10v2a9 9 0 0 1-16 6h-8a9 9 0 0 1-16-6v-2a10 10 0 0 1 10-10z; l 15 20 15 28; l 11 24 19 24; !f 31 22 1.7; !f 35 26 1.7",
	puzzle: "p M8 14h10a4 4 0 1 1 8 0h10v10a4 4 0 1 0 0 8v10H8V32a4 4 0 1 1 0-8z; !p M18 14a4 4 0 1 1 8 0",
	wuerfel: "r 7 7 34 34 7; f 16 16 2.2; f 32 32 2.2; !f 24 24 2.2; f 32 16 2.2; f 16 32 2.2",
	pokal: "p M14 6h20v10a10 10 0 0 1-20 0z; p M14 10H7a6 6 0 0 0 7 8; p M34 10h7a6 6 0 0 1-7 8; l 24 26 24 34; r 15 34 18 8 2; !l 20 11 20 16",
	medaille: "c 24 30 11; l 16 4 22 20; l 32 4 26 20; !c 24 30 5",
	fussball: "c 24 24 19; !g 24 16 31 21 28 29 20 29 17 21; l 24 5 24 16; l 31 21 42 18; l 28 29 34 40; l 20 29 14 40; l 17 21 6 18",
	hantel: "l 14 24 34 24; r 8 14 6 20 2; r 34 14 6 20 2; !l 4 20 4 28; !l 44 20 44 28",
	laeufer: "c 30 8 4; p M14 44l6-12 6 4V24l-8 2-4 6; p M26 24l6 6h8; !l 26 36 32 44",
	palette: "p M24 5a19 19 0 0 0 0 38c3 0 4-2 3-5s0-6 4-6h5a7 7 0 0 0 7-7C43 14 34 5 24 5z; !f 15 20 2.2; f 22 13 2.2; f 31 14 2.2; f 14 29 2.2",
	pinsel: "p M40 6L22 24l4 4L44 10z; p M22 28c-6-2-12 2-12 8 0 3-2 5-4 6 8 1 16-2 16-10z; !l 22 24 26 28",
	schere: "c 12 36 5; c 36 36 5; l 15 32 34 6; l 33 32 14 6; !f 24 20 1.6",
	geschenk: "r 7 18 34 9 2; r 10 27 28 16 2; l 24 18 24 43; !p M24 18c-3-8-12-10-12-4 0 4 12 4 12 4zm0 0c3-8 12-10 12-4 0 4-12 4-12 4z",
	ballon: "p M24 4a14 14 0 0 1 14 14c0 9-8 16-14 20-6-4-14-11-14-20A14 14 0 0 1 24 4z; r 20 40 8 5 1; !p M24 4c-5 6-5 28 0 34",
	torte: "r 6 26 36 16 3; p M6 32c6 4 12 4 18 0s12-4 18 0; l 24 26 24 16; !p M24 6c3 4 3 7 0 8-3-1-3-4 0-8z",
	krone: "g 6 14 16 24 24 10 32 24 42 14 38 38 10 38; !l 10 44 38 44",
	diamant: "g 12 8 36 8 44 18 24 42 4 18; l 4 18 44 18; !l 18 8 24 18 30 8",
	maske: "p M6 14c6-2 12-2 18 2 6-4 12-4 18-2 0 10-4 20-18 22C10 34 6 24 6 14z; !c 16 22 3; !c 32 22 3",
	popcorn: "p M12 18l4 26h16l4-26; c 16 14 4; c 24 11 5; c 32 14 4; !l 20 18 22 44; !l 28 18 26 44",

	// Natur und Wetter
	sonne: "!c 24 24 8; l 24 4 24 9; l 24 39 24 44; l 4 24 9 24; l 39 24 44 24; l 10 10 13 13; l 35 35 38 38; l 38 10 35 13; l 10 38 13 35",
	mond: "p M30 6a17 17 0 1 0 12 26A14 14 0 0 1 30 6z; !f 18 18 1.6; !f 22 30 1.4",
	wolke: "p M14 36h22a8 8 0 0 0 0-16 12 12 0 0 0-23-1 8 8 0 0 0 1 17z; !p M17 28a5 5 0 0 1 5-5",
	regen: "p M14 32h22a8 8 0 0 0 0-16 12 12 0 0 0-23-1 8 8 0 0 0 1 17z; !l 16 37 14 43; !l 24 37 22 43; !l 32 37 30 43",
	gewitter: "p M14 30h22a8 8 0 0 0 0-16 12 12 0 0 0-23-1 8 8 0 0 0 1 17z; !g 25 30 19 38 24 38 21 45 29 35 24 35 27 30",
	schnee: "l 24 4 24 44; l 7 14 41 34; l 41 14 7 34; !l 19 7 24 12 29 7; !l 19 41 24 36 29 41",
	blitz: "g 27 4 10 27 22 27 19 44 38 20 26 20 30 4; !l 26 10 23 18",
	schirm: "p M4 24a20 20 0 0 1 40 0z; p M24 24v14a4 4 0 0 1-8 0; !l 24 4 24 8",
	thermometer: "p M20 28V9a4 4 0 0 1 8 0v19a8 8 0 1 1-8 0z; !l 24 16 24 32; !f 24 35 4",
	wind: "p M4 18h26a5 5 0 1 0-5-5; !p M4 26h34a5 5 0 1 1-5 5; p M4 34h16",
	regenbogen: "p M4 36a20 20 0 0 1 40 0; !p M10 36a14 14 0 0 1 28 0; p M16 36a8 8 0 0 1 16 0",
	blatt: "p M8 40C8 20 20 8 40 8c0 20-12 32-32 32z; !l 8 40 26 22",
	baum: "p M24 4c8 0 13 6 13 13 3 2 4 5 4 8a9 9 0 0 1-9 9H16a9 9 0 0 1-9-9c0-3 1-6 4-8 0-7 5-13 13-13z; l 24 20 24 44; !l 24 28 30 23",
	tanne: "g 24 4 12 18 17 18 9 30 15 30 7 40 41 40 33 30 39 30 31 18 36 18; !l 24 40 24 45",
	blume: "c 24 9 4; c 31 15 4; c 28 23 4; c 20 23 4; c 17 15 4; !c 24 16 3; l 24 27 24 44; !p M24 38c-4-6-10-6-12-4 3 4 8 5 12 4z",
	berg: "g 4 40 18 16 26 28 32 20 44 40; !l 14 23 18 16 22 23",
	vulkan: "g 4 42 18 18 30 18 44 42; !l 18 18 21 24 24 18 27 24 30 18; !p M20 12c0-4 4-4 4-8 0 4 4 4 4 8",
	welle: "p M4 18c5 0 5-4 10-4s5 4 10 4 5-4 10-4 5 4 10 4; !p M4 28c5 0 5-4 10-4s5 4 10 4 5-4 10-4 5 4 10 4; p M4 38c5 0 5-4 10-4s5 4 10 4 5-4 10-4 5 4 10 4",
	insel: "p M24 40c0-12 2-20 6-26; p M30 14c-6-6-16-4-18 2 6-2 12-2 18-2z; p M30 14c6-6 14-4 16 2-6-2-10-2-16-2z; !p M4 42c8-4 32-4 40 0",
	feuer: "p M24 44c-9 0-14-6-14-13 0-9 8-13 8-23 6 4 9 9 9 14 2-2 3-4 3-7 5 4 8 10 8 16 0 7-5 13-14 13z; !p M24 44c-4 0-6-3-6-6 0-4 6-8 6-8s6 4 6 8c0 3-2 6-6 6z",
	tropfen: "p M24 4s14 16 14 26a14 14 0 0 1-28 0C10 20 24 4 24 4z; !p M17 30a7 7 0 0 0 7 7",
	planet: "c 24 24 11; !o 24 24 21 6 -20",
	sternschnuppe: "!g 30 6 33 13 41 14 35 19 37 27 30 23 23 27 25 19 19 14 27 13; l 22 26 6 42; l 18 22 8 32",
	schneemann: "c 24 13 7; c 24 32 11; !f 24 28 1.6; !f 24 35 1.6; l 19 6 29 6",
	kaktus: "p M20 44V10a4 4 0 0 1 8 0v34; p M20 26h-6a4 4 0 0 1-4-4v-6; p M28 30h6a4 4 0 0 0 4-4v-8; !l 12 44 36 44",
	pilz: "p M4 24a20 16 0 0 1 40 0z; p M18 24v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V24; !f 16 16 2.2; !f 30 14 2.2",
	oekostrom: "p M8 40C8 20 20 8 40 8c0 20-12 32-32 32z; !g 26 14 18 26 24 26 20 36 30 22 24 22",

	// Tiere
	hund: "p M14 12h20a6 6 0 0 1 6 6v12a16 16 0 0 1-32 0V18a6 6 0 0 1 6-6z; p M14 12L6 8v14l4 4; p M34 12l8-4v14l-4 4; !f 24 30 2.4; f 18 22 1.6; f 30 22 1.6",
	katze: "p M8 8l8 7a16 16 0 0 1 16 0l8-7v18a16 16 0 0 1-32 0z; !f 18 26 1.8; !f 30 26 1.8; l 22 32 24 34 26 32",
	fisch: "p M6 24c8-12 22-12 30 0-8 12-22 12-30 0z; g 36 24 44 16 44 32; !f 16 22 1.8",
	vogel: "p M6 30c6 0 10-4 12-10a10 10 0 0 1 20 0l6 2-6 3c0 10-8 15-18 15H8z; !f 32 19 1.6; l 18 30 26 30",
	pfote: "c 24 31 8; c 11 20 4; c 19 11 4; c 29 11 4; !c 37 20 4",
	schmetterling: "p M24 14c-6-10-20-10-18 2 1 6 8 8 18 8; p M24 24c-8 2-14 6-12 12 2 6 10 2 12-8; p M24 14c6-10 20-10 18 2-1 6-8 8-18 8; !p M24 24c8 2 14 6 12 12-2 6-10 2-12-8; l 24 12 24 36",
	biene: "e 24 26 10 13; !l 15 22 33 22; !l 14 30 34 30; o 14 12 7 4 30; o 34 12 7 4 -30",
	schildkroete: "p M8 30a16 14 0 0 1 32 0z; l 4 30 44 30; !p M16 30l4-10h8l4 10; c 42 24 3",
	pferd: "p M14 44V28l-6-6 4-8 8-2 4-8 4 6 10 6 4 10-6 4-4-6-4 4v20; !f 18 18 1.6",
	eule: "p M10 8l6 6a14 14 0 0 1 16 0l6-6v22a14 14 0 0 1-28 0z; !c 18 22 4; !c 30 22 4; l 24 28 24 31",

	// Essen
	tasse: "p M8 16h26v14a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 30z; p M34 20h3a5 5 0 0 1 0 10h-3; !l 15 4 15 10; !l 22 4 22 10; l 6 44 36 44",
	besteck: "l 12 4 12 44; p M7 4v10a5 5 0 0 0 10 0V4; p M32 44V4c6 2 8 10 8 18h-8; !l 32 28 40 28",
	pizza: "g 24 44 6 8 42 8; p M6 8c6-4 30-4 36 0; !f 20 16 2.2; !f 28 20 2.2; !f 24 30 2.2",
	apfel: "p M24 14c-4-3-14-3-16 7-2 10 6 23 12 23 2 0 3-1 4-1s2 1 4 1c6 0 14-13 12-23-2-10-12-10-16-7z; !p M24 14c0-4 2-8 6-10",
	eis: "p M15 20l9 24 9-24; p M14 20a10 10 0 0 1 20 0; !p M18 12a6 6 0 0 1 12 0",
	flasche: "p M18 4h12v6l4 6v26a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V16l4-6z; !l 14 24 34 24; !l 14 34 34 34",
	brot: "p M8 20a8 8 0 0 1 4-14h24a8 8 0 0 1 4 14v20a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z; !l 18 14 22 20; !l 26 14 30 20",
	karotte: "p M30 18L8 40c-2 2 0 4 2 2l22-20; p M30 18l4-4; !p M32 16c2-6 6-10 10-10-2 4-4 6-8 8 4 0 6 2 8 6-4 0-8-2-10-4",
	kirsche: "c 14 34 7; c 34 34 7; p M14 27c2-10 8-18 18-22; p M34 27c-2-8-2-14-2-22; !p M32 5c4 0 8 2 10 6-4 0-8-2-10-6z",
	topf: "r 8 18 32 22 4; l 4 22 8 22; l 40 22 44 22; l 6 18 42 18; !p M18 12c0-3 3-3 3-6; !p M26 12c0-3 3-3 3-6",

	// Geld und Einkaufen
	tasche: "p M10 16h28l3 27H7z; p M17 20v-7a7 7 0 0 1 14 0v7; !l 17 30 31 30",
	einkaufswagen: "l 4 8 10 8 15 32 38 32 42 14 12 14; c 18 39 3; c 35 39 3; !l 16 22 39 22",
	geldboerse: "r 4 12 36 30 4; p M4 16l26-10 3 6; !r 30 22 14 10 3",
	muenze: "c 24 24 18; c 24 24 13; !p M29 18a6 6 0 1 0 0 12; !l 17 22 26 22; !l 17 26 26 26",
	sparschwein: "p M10 22a14 11 0 0 1 26-2h4v8l-4 2-2 6h-5v-4h-8v4h-5l-2-6c-3-1-4-4-4-8z; !c 24 9 3; f 32 24 1.5",
	kreditkarte: "r 4 10 40 28 4; l 4 18 44 18; !l 10 30 20 30",
	etikett: "p M6 6h17l19 19-17 17L6 23z; !c 15 15 3",
	paket: "g 24 4 42 14 42 34 24 44 6 34 6 14; l 6 14 24 24 42 14; l 24 24 24 44; !l 15 9 33 19",
	balken: "l 6 42 42 42; r 10 26 7 16 1; !r 21 14 7 28 1; r 32 20 7 22 1",
	kurve: "l 6 6 6 42 42 42; !l 10 34 19 24 26 30 40 14",
	tortendiagramm: "c 24 24 18; !p M24 24V6a18 18 0 0 1 18 18z",
	ziel: "c 24 24 18; c 24 24 11; !c 24 24 4",

	// Zeit
	kalender: "r 6 9 36 33 4; l 6 18 42 18; l 15 5 15 12; l 33 5 33 12; !r 14 24 8 7 1; f 31 27 1.6; f 16 35 1.6; f 24 35 1.6; f 32 35 1.6",
	uhr: "c 24 24 19; !l 24 13 24 24 32 29",
	wecker: "c 24 26 15; l 12 42 15 38; l 36 42 33 38; p M6 12a6 6 0 0 1 9-5; p M42 12a6 6 0 0 0-9-5; !l 18 26 23 30 30 22",
	sanduhr: "l 12 5 36 5; l 12 43 36 43; p M14 5c0 10 10 13 10 19S14 33 14 43; p M34 5c0 10-10 13-10 19s10 9 10 19; !g 18 39 30 39 24 33",
	stoppuhr: "c 24 27 16; l 20 5 28 5; l 24 5 24 11; l 37 12 40 9; !l 24 27 24 18",

	// Sicherheit und Werkzeuge
	schloss: "r 9 21 30 22 4; p M16 21v-6a8 8 0 0 1 16 0v6; !l 24 29 24 35",
	schluessel: "c 15 24 8; l 23 24 43 24; l 37 24 37 31; l 31 24 31 29; !c 15 24 2.5",
	schild: "p M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z; !l 17 24 22 29 31 19",
	flagge: "l 10 44 10 5; p M10 7h26l-5 8 5 8H10; !l 15 12 22 12",
	lupe: "c 20 20 13; l 30 30 42 42; !p M14 18a6 6 0 0 1 6-6",
	zahnrad: "p M24 4l3 5 6-2 1 6 6 1-2 6 5 3-5 3 2 6-6 1-1 6-6-2-3 5-3-5-6 2-1-6-6-1 2-6-5-3 5-3-2-6 6-1 1-6 6 2z; !c 24 24 7",
	schraubenschluessel: "p M30 6a10 10 0 0 0-9 13L6 34l8 8 15-15a10 10 0 0 0 13-9l-6 6-6-2-2-6z; !f 11 37 1.6",
	werkzeugkasten: "r 5 16 38 24 3; p M17 16v-5h14v5; l 5 26 43 26; !r 20 23 8 6 1",
	hammer: "p M8 12h18l6 4v6H8z; l 20 22 20 44; !l 26 12 26 22",
	kran: "l 10 44 10 6 40 6; l 10 14 18 6; l 34 6 34 16; !r 30 16 8 6 1; l 4 44 18 44",
	muell: "l 6 12 42 12; p M18 12V7h12v5; p M10 12l3 31h22l3-31; !l 20 20 20 36; !l 28 20 28 36",
	bearbeiten: "p M22 8H10a4 4 0 0 0-4 4v26a4 4 0 0 0 4 4h26a4 4 0 0 0 4-4V26; !p M36 5l7 7-17 17-9 2 2-9z",
	kopieren: "r 14 14 26 28 3; p M34 14V9a3 3 0 0 0-3-3H11a3 3 0 0 0-3 3v24a3 3 0 0 0 3 3h3; !l 20 24 34 24",
	herunterladen: "l 24 6 24 30; !l 15 22 24 31 33 22; l 6 32 6 42 42 42 42 32",
	aktualisieren: "p M38 18a15 15 0 1 0 2 10; !l 40 8 40 18 30 18",
	lesezeichen: "p M12 4h24v40l-12-10-12 10z; !l 18 12 30 12",

	// Gesundheit und Wissenschaft
	herz: "p M24 41C10 31 5 24 5 16a9 9 0 0 1 19-4 9 9 0 0 1 19 4c0 8-5 15-19 25z; !p M30 14a5 5 0 0 1 5 5",
	puls: "p M24 41C10 31 5 24 5 16a9 9 0 0 1 19-4 9 9 0 0 1 19 4c0 8-5 15-19 25z; !l 9 24 17 24 20 18 25 30 28 24 39 24",
	erstehilfe: "r 5 12 38 28 4; p M17 12V8h14v4; !l 24 19 24 33; !l 17 26 31 26",
	pille: "p M10 30l14-14a7 7 0 0 1 10 10L20 40a7 7 0 0 1-10-10z; !l 17 23 27 33",
	spritze: "l 6 42 14 34; p M14 34l20-20 6 6-20 20z; l 30 10 38 18; l 34 6 42 14; !l 20 28 24 32; !l 24 24 28 28",
	zahn: "p M14 6c-6 0-8 6-7 12 1 8 3 22 7 22 3 0 3-12 10-12s7 12 10 12c4 0 6-14 7-22 1-6-1-12-7-12-4 0-6 2-10 2s-6-2-10-2z; !p M18 14c2 1 4 1 6 0",
	atom: "o 24 24 20 7 0; o 24 24 20 7 60; o 24 24 20 7 120; !f 24 24 3",
	kolben: "l 18 4 30 4; p M20 4v14L8 40a3 3 0 0 0 3 4h26a3 3 0 0 0 3-4L28 18V4; !l 13 32 35 32",
	mikroskop: "l 8 43 40 43; l 18 43 18 37 32 37; p M32 37a12 12 0 0 0-6-22; r 18 4 8 18 2; !l 22 22 22 28",
	dna: "p M14 4c0 10 20 12 20 20S14 34 14 44; p M34 4c0 10-20 12-20 20s20 10 20 20; !l 18 11 30 11; !l 18 37 30 37; !l 16 24 32 24",
	magnet: "p M10 8v16a14 14 0 0 0 28 0V8h-8v16a6 6 0 0 1-12 0V8z; !l 10 14 18 14; !l 30 14 38 14",
	teleskop: "p M6 22l26-12 4 8-26 12z; l 20 26 14 44; l 22 26 30 44; !l 36 12 42 10",
	brille: "c 13 28 8; c 35 28 8; p M21 28a3 3 0 0 1 6 0; !l 5 28 3 18; !l 43 28 45 18",

	// Zeichen
	stern: "g 24 5 29.5 17.5 43 18.5 32.5 27 36 40.5 24 33 12 40.5 15.5 27 5 18.5 18.5 17.5; !f 24 24 2",
	funkeln: "p M24 4c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16z; !p M38 32c1 4 2 5 6 6-4 1-5 2-6 6-1-4-2-5-6-6 4-1 5-2 6-6z",
	info: "c 24 24 19; l 24 22 24 34; !f 24 15 2.2",
	frage: "c 24 24 19; p M18 18a6 6 0 1 1 9 5c-2 1-3 3-3 5; !f 24 34 2.2",
	warnung: "p M24 6l20 36H4z; l 24 18 24 29; !f 24 35 2.2",
	haken: "c 24 24 19; !l 15 24 21 30 33 18",
	plus: "c 24 24 19; !l 24 15 24 33; !l 15 24 33 24",
	hoch: "c 24 24 19; !l 24 33 24 15; !l 16 23 24 15 32 23",
	quadrat: "r 8 8 32 32 6; !r 16 16 16 16 3",
	kreise: "c 18 24 12; !c 30 24 12",
	unendlich: "p M24 24c-4-6-8-9-12-9a9 9 0 0 0 0 18c4 0 8-3 12-9z; !p M24 24c4 6 8 9 12 9a9 9 0 0 0 0-18c-4 0-8 3-12 9z"
};

/* Kleine Zusatz-Icons unten rechts (wie Zug + Thermometer) */
const ICON_KOMBIS = [
	["zug", "thermometer"], ["zug", "uhr"], ["zug", "haken"], ["zug", "warnung"], ["zug", "wlan"], ["zug", "ticket"],
	["bus", "uhr"], ["bus", "pin"], ["fahrrad", "schloss"], ["auto", "stecker"], ["flugzeug", "uhr"], ["koffer", "haken"],
	["telefon", "brief"], ["brief", "haken"], ["brief", "plus"], ["handy", "ticket"], ["handy", "qr"], ["handy", "schloss"],
	["laptop", "lupe"], ["laptop", "code"], ["monitor", "play"], ["dokument", "lupe"], ["dokument", "haken"], ["dokument", "stift"],
	["ordner", "plus"], ["buch", "lupe"], ["buch", "stern"], ["klemmbrett", "stift"], ["kalender", "uhr"], ["kalender", "haken"],
	["kalender", "stern"], ["haus", "herz"], ["haus", "schloss"], ["haus", "stecker"], ["schule", "stern"], ["person", "plus"],
	["person", "haken"], ["gruppe", "sprechblase"], ["herz", "plus"], ["schild", "schloss"], ["wolke", "schloss"], ["sprechblase", "funkeln"],
	["gehirn", "funkeln"], ["roboter", "sprechblase"], ["globus", "lupe"], ["globus", "uhr"], ["sonne", "wolke"], ["baum", "stecker"],
	["einkaufswagen", "plus"], ["geschenk", "herz"], ["kamera", "funkeln"], ["bild", "pinsel"], ["note", "herz"], ["sitz", "haken"]
];

const ICON_FARBEN = [
	"#ff3b30", "#ff5e3a", "#ff7a00", "#ff9500", "#ffb300", "#ffcc00", "#e6e600", "#b4e000", "#7ed321", "#34c759",
	"#00c48c", "#00c7be", "#00bcd4", "#32ade6", "#0a84ff", "#3a5bff", "#5856d6", "#7b61ff", "#9b51e0", "#af52de",
	"#d63af9", "#ff2dc4", "#ff2d92", "#ff375f", "#e5484d", "#c2185b", "#a1887f", "#c9a227", "#8e9aaf", "#ffffff"
];

/* Alle Namen: einzelne Icons und Kombinationen */
const ICON_NAMEN = Object.keys(ICON_LISTE).concat(ICON_KOMBIS.map((k) => k[0] + "+" + k[1]));

/* Eine Anleitung in SVG übersetzen */
let iconZaehler = 0;

function iconTeile(anleitung, farbe) {
	let svg = "";
	for (let teil of anleitung.split(";")) {
		teil = teil.trim();
		if (!teil) continue;
		const bunt = teil.startsWith("!");
		if (bunt) teil = teil.slice(1);
		const art = teil[0];
		const rest = teil.slice(1).trim();
		const z = rest.split(/\s+/).map(Number);
		const strich = bunt ? farbe : "currentColor";
		let form = "";
		if (art === "c") form = `<circle cx="${z[0]}" cy="${z[1]}" r="${z[2]}"/>`;
		if (art === "e") form = `<ellipse cx="${z[0]}" cy="${z[1]}" rx="${z[2]}" ry="${z[3]}"/>`;
		if (art === "o") form = `<ellipse cx="${z[0]}" cy="${z[1]}" rx="${z[2]}" ry="${z[3]}" transform="rotate(${z[4]} ${z[0]} ${z[1]})"/>`;
		if (art === "r") form = `<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="${z[4] || 0}"/>`;
		if (art === "l") form = `<polyline points="${z.join(" ")}"/>`;
		if (art === "g") form = `<polygon points="${z.join(" ")}"/>`;
		if (art === "p") form = `<path d="${rest}"/>`;
		if (art === "f") {
			svg += `<circle cx="${z[0]}" cy="${z[1]}" r="${z[2]}" fill="${strich}" stroke="none"/>`;
			continue;
		}
		svg += form.replace("/>", ` stroke="${strich}"/>`);
	}
	return svg;
}

/* Ein Icon als SVG-Text. name = "zug" oder "zug+uhr" */
function icon(name, farbe, groesse) {
	farbe = farbe || "#ff3b30";
	groesse = groesse || 24;
	const kopf = `<svg class="icon" viewBox="0 0 48 48" width="${groesse}" height="${groesse}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
	const teile = name.split("+");

	if (teile.length === 1) {
		const anleitung = ICON_LISTE[name] || ICON_LISTE.funkeln;
		return kopf + `<g stroke-width="2.6">` + iconTeile(anleitung, farbe) + "</g></svg>";
	}

	// Kombination: großes Icon mit Lücke, kleines Icon unten rechts
	iconZaehler++;
	const id = "loch" + iconZaehler;
	return (
		kopf +
		`<defs><mask id="${id}"><rect width="48" height="48" fill="#fff"/><circle cx="35.5" cy="35.5" r="14" fill="#000"/></mask></defs>` +
		`<g mask="url(#${id})"><g transform="scale(0.78)" stroke-width="3.3">${iconTeile(ICON_LISTE[teile[0]], farbe)}</g></g>` +
		`<g transform="translate(24 24) scale(0.48)" stroke-width="5.4">${iconTeile(ICON_LISTE[teile[1]], farbe)}</g>` +
		"</svg>"
	);
}

/* Passendes Icon zu einem Text finden */
const ICON_STICHWORTE = {
	test: "klemmbrett", quiz: "klemmbrett", pruefung: "klemmbrett", klassenarbeit: "klemmbrett", aufgaben: "checkliste",
	arbeitsblatt: "dokument", mathe: "rechner", rechnen: "rechner", bruch: "rechner", gleichung: "formel", prozent: "prozent",
	geometrie: "zirkel", englisch: "uebersetzen", vokabel: "uebersetzen", uebersetz: "uebersetzen", deutsch: "buchoffen",
	geschichte: "burg", biologie: "dna", chemie: "kolben", physik: "atom", informatik: "code", weltall: "rakete", planet: "planet",
	bild: "bild", male: "pinsel", zeichne: "pinsel", gedicht: "stift", text: "stift", brief: "brief", mail: "brief",
	bewerbung: "dokument", einladung: "geschenk", geburtstag: "torte", party: "ballon", plan: "kalender", woche: "kalender",
	lernplan: "abschluss", packliste: "koffer", reise: "koffer", urlaub: "insel", einkauf: "einkaufswagen", putzen: "werkzeugkasten",
	zusammenfass: "dokument", witz: "smiley", motivation: "funkeln", idee: "gluehbirne", wetter: "sonne", internet: "globus",
	such: "lupe", wikipedia: "globus", zeit: "uhr", uhr: "uhr", datum: "kalender", passwort: "schloss", wuerfel: "wuerfel",
	merke: "gehirn", gedaechtnis: "gehirn", hallo: "sprechblase", danke: "herz", musik: "note", film: "film", spiel: "gamepad",
	sport: "laeufer", fussball: "fussball", essen: "besteck", kochen: "topf", gesund: "puls", schlaf: "mond", geld: "muenze",
	bahn: "zug", db: "zug", fahrrad: "fahrrad", meer: "welle", berg: "berg", wald: "tanne", stadt: "hochhaus", schnee: "schnee",
	regen: "regen", leuchtturm: "leuchtturm", katze: "katze", hund: "hund", vogel: "vogel", fisch: "fisch", roblox: "gamepad",
	code: "code", programm: "code", script: "terminal", computer: "laptop", handy: "handy", ki: "roboter", clarify: "funkeln"
};

function iconFuerText(text) {
	const n = norm(text);
	for (const wort in ICON_STICHWORTE) {
		if (n.includes(" " + wort)) return ICON_STICHWORTE[wort];
	}
	for (const name in ICON_LISTE) {
		if (name.length >= 3 && n.includes(" " + name)) return name;
	}
	return null;
}

function zufallsIcon() {
	return ICON_NAMEN[Math.floor(Math.random() * ICON_NAMEN.length)];
}

function zufallsFarbe() {
	return ICON_FARBEN[Math.floor(Math.random() * (ICON_FARBEN.length - 1))];
}
