/* =========================================================
   Clarify – Gehirn
   Versteht, was du schreibst, und entscheidet, was Clarify tut.
   Denkt komplett auf deinem Gerät. Nur wenn Clarify etwas nicht
   weiß, schlägt es im Internet nach (siehe internet.js).
   ========================================================= */

function norm(s) {
	return (" " + s + " ")
		.toLowerCase()
		.replace(/ä/g, "ae")
		.replace(/ö/g, "oe")
		.replace(/ü/g, "ue")
		.replace(/ß/g, "ss")
		.replace(/[^a-z0-9]+/g, " ");
}

/* Absichten mit Schlüsselwörtern und Gewicht */
const ABSICHTEN = {
	test: {
		test: 3,
		tests: 3,
		quiz: 3,
		quizz: 3,
		pruefung: 3,
		klassenarbeit: 3,
		klausur: 3,
		lernkontrolle: 3,
		abfrage: 2,
		abfragen: 2,
		probetest: 3,
		lueckentext: 3,
		lueckentest: 3,
		"multiple choice": 3,
		"teste mich": 3,
		"frag mich": 3,
		"frage mich": 3,
		vokabeltest: 3,
		wissenstest: 3,
	},
	aufgaben: {
		aufgaben: 3,
		aufgabe: 2,
		arbeitsblatt: 3,
		uebungen: 3,
		uebung: 2,
		ueben: 2,
		uebungsblatt: 3,
		rechenaufgaben: 3,
		matheaufgaben: 3,
		aufgabenblatt: 3,
		"zum ueben": 3,
		trainieren: 2,
		training: 2,
		textaufgaben: 3,
	},
	bild: {
		bild: 3,
		bilder: 3,
		male: 3,
		malen: 3,
		mal: 0,
		zeichne: 3,
		zeichnen: 3,
		zeichnung: 3,
		gemaelde: 3,
		illustration: 3,
		grafik: 2,
		wallpaper: 3,
		hintergrundbild: 3,
		poster: 2,
		foto: 2,
		kunstwerk: 3,
		"mach ein bild": 4,
		"erstelle ein bild": 4,
		gemalt: 3,
		landschaft: 2,
	},
	plan: {
		plan: 2,
		plane: 2,
		planen: 2,
		tagesplan: 3,
		wochenplan: 3,
		lernplan: 3,
		todo: 3,
		"to do": 3,
		checkliste: 3,
		packliste: 3,
		einkaufsliste: 3,
		putzplan: 3,
		organisieren: 2,
		organisiere: 2,
		liste: 1,
		zeitplan: 3,
		ablauf: 2,
		vorbereiten: 1,
	},
	zusammenfassen: {
		zusammenfassung: 3,
		zusammenfassen: 3,
		fasse: 3,
		fass: 2,
		kurzfassung: 3,
		tldr: 3,
		kuerzen: 2,
		kuerze: 2,
		kernaussagen: 3,
		"kurz zusammen": 3,
		stichpunkte: 2,
		"das wichtigste": 2,
	},
	text: {
		gedicht: 3,
		reim: 2,
		reime: 2,
		haiku: 3,
		"eine geschichte": 3,
		kurzgeschichte: 3,
		erzaehlung: 3,
		maerchen: 3,
		story: 3,
		brief: 3,
		email: 3,
		"e mail": 3,
		mail: 2,
		anschreiben: 3,
		krankmeldung: 3,
		einladung: 2,
		rede: 2,
		aufsatz: 2,
		text: 1,
		schreibe: 1,
		schreib: 1,
		verfasse: 2,
		formuliere: 2,
		songtext: 3,
		lied: 2,
		glueckwunsch: 3,
		gratulation: 3,
		referat: 3,
		vortrag: 2,
		praesentation: 2,
		gliederung: 2,
		kuendigung: 2,
		beschwerde: 2,
		entschuldigung: 2,
		bewerbung: 2,
		nachricht: 1,
	},
	erklaeren: {
		erklaere: 3,
		erklaer: 3,
		erklaerung: 3,
		"was ist": 2,
		"was sind": 2,
		"wer ist": 2,
		"wer war": 2,
		"was bedeutet": 2,
		"wie funktioniert": 3,
		"wie entsteht": 3,
		"wie entstehen": 3,
		warum: 2,
		wieso: 2,
		weshalb: 2,
		definition: 3,
		definiere: 3,
		bedeutung: 2,
		"was weisst du ueber": 3,
		"erzaehl mir was ueber": 3,
		"erzaehl mir etwas ueber": 3,
		"was ist mit": 1,
		hauptstadt: 3,
		"wie gross": 1,
		"wie alt": 1,
		"wo liegt": 2,
		"welches symbol": 2,
		"chemische symbol": 2,
		"wer hat": 1,
		"wer erfand": 2,
		"wann war": 1,
		"wann ist": 1,
	},
	witz: { witz: 3, witze: 3, "bring mich zum lachen": 4, joke: 3, flachwitz: 3, lustiges: 2 },
	zitat: { zitat: 3, zitate: 3, spruch: 3, motivation: 3, motiviere: 3, motivier: 3, weisheit: 3, aufmuntern: 2, "mut machen": 3 },
	ideen: {
		ideen: 3,
		idee: 3,
		vorschlaege: 2,
		vorschlag: 2,
		inspiration: 3,
		brainstorm: 3,
		brainstorming: 3,
		"was soll ich": 2,
		"was kann ich": 2,
		langweilig: 2,
		geschenkidee: 3,
		geschenk: 2,
		rezept: 2,
		"was koche": 3,
		"was esse": 3,
		namensideen: 3,
	},
	uebersetzen: {
		uebersetze: 3,
		uebersetzen: 3,
		uebersetzung: 3,
		translate: 3,
		"auf englisch": 3,
		"auf deutsch": 2,
		"in englisch": 3,
		"ins englische": 3,
		"ins deutsche": 3,
		"wie sagt man": 2,
	},
	zufall: {
		wuerfel: 3,
		wuerfle: 3,
		wuerfeln: 3,
		muenze: 3,
		"kopf oder zahl": 4,
		zufallszahl: 3,
		zufaellig: 2,
		entscheide: 2,
		passwort: 3,
		"wirf eine": 2,
		auslosen: 3,
	},
	zeit: { uhrzeit: 3, "wie spaet": 3, datum: 3, "welcher tag": 3, "welches datum": 3, wochentag: 2, "den wievielten": 3 },
	suche: {
		suche: 2,
		such: 2,
		suchen: 1,
		google: 4,
		googel: 4,
		googeln: 4,
		recherchiere: 4,
		recherche: 3,
		"im internet": 4,
		"im web": 4,
		"im netz": 4,
		wikipedia: 4,
		"schau nach": 3,
		"schau mal nach": 3,
		"schlag nach": 3,
		nachschlagen: 3,
		"finde heraus": 3,
		"finde raus": 3,
	},
	hilfe: {
		"was kannst du": 4,
		hilfe: 2,
		"wie funktionierst du": 3,
		befehle: 3,
		funktionen: 2,
		anleitung: 2,
		"was machst du": 3,
		"wobei hilfst du": 3,
		"wie benutze ich": 3,
	},
};
const REIHENFOLGE = [
	"test",
	"aufgaben",
	"bild",
	"zusammenfassen",
	"plan",
	"text",
	"uebersetzen",
	"zufall",
	"zeit",
	"witz",
	"zitat",
	"ideen",
	"suche",
	"hilfe",
	"erklaeren",
];

/* Gedächtnis (bleibt auf diesem Gerät) */
const Gedaechtnis = {
	d: { name: "", fakten: {}, verben: {}, notizen: [] },
	laden() {
		try {
			const x = JSON.parse(localStorage.getItem("clarify-gedaechtnis") || "null");
			if (x) this.d = Object.assign(this.d, x);
		} catch (e) {}
	},
	speichern() {
		try {
			localStorage.setItem("clarify-gedaechtnis", JSON.stringify(this.d));
		} catch (e) {}
	},
};
Gedaechtnis.laden();

/* Kleine Hilfen */
function aehnlich(a, b) {
	if (a === b) return true;
	if (a.length < 7 || b.length < 7 || a[0] !== b[0]) return false;
	return levenshtein(a, b) <= (b.length >= 10 ? 2 : 1);
}
function hatWort(N, wort) {
	const w = norm(wort).trim();
	if (w.includes(" ")) return N.includes(" " + w + " ");
	if (N.includes(" " + w + " ")) return true;
	return N.trim()
		.split(" ")
		.some((t) => aehnlich(t, w));
}
function punkte(N) {
	const p = {};
	for (const a in ABSICHTEN) {
		let s = 0;
		for (const w in ABSICHTEN[a]) {
			if (ABSICHTEN[a][w] && hatWort(N, w)) s += ABSICHTEN[a][w];
		}
		p[a] = s;
	}
	return p;
}
function anzahlFinden(t) {
	const m =
		t.match(
			/(\d{1,2})\s*(?:fragen|aufgaben|rechnungen|vokabeln|ideen|punkte|stück|items|übungen|uebungen|beispiele|witze|zitate|sprüche|stueck)/i,
		) || t.match(/(?:mit|aus|von)\s+(\d{1,2})\b/i);
	if (m) return parseInt(m[1]);
	const v = t.match(/^\s*(?:erstelle\s+|mach\s+|gib mir\s+)?(\d{1,2})\s+[A-Za-zÄÖÜäöü]/i);
	if (v) return parseInt(v[1]);
	const w = {
		zwei: 2,
		drei: 3,
		vier: 4,
		fünf: 5,
		fuenf: 5,
		sechs: 6,
		sieben: 7,
		acht: 8,
		neun: 9,
		zehn: 10,
		zwölf: 12,
		zwoelf: 12,
		fünfzehn: 15,
		zwanzig: 20,
	};
	for (const k in w) if (new RegExp("\\b" + k + "\\s+(fragen|aufgaben|ideen|rechnungen|vokabeln|witze)", "i").test(t)) return w[k];
	return 0;
}
function stufeFinden(N) {
	if (/ leicht| einfach| anfaenger| klasse [1-4] | grundschule/.test(N)) return 1;
	if (/ schwer| schwierig| profi| knifflig| hart | experte| oberstufe/.test(N)) return 3;
	return 2;
}
const FUELL =
	/^(bitte|mal|mir|uns|doch|kurz|schnell|eine?n?|der|die|das|den|dem|des|ein|einem|einer|meine?[nmrs]?|deine?[nmrs]?|unsere?[nmrs]?|zum thema|thema|über|ueber|zu|zum|zur|von|vom|für|fuer|mit|aus|in|im|auf)\s+/i;
function themaFinden(t, absicht, strikt) {
	let s = t
		.replace(/[„“"»«]/g, "")
		.replace(/\s+/g, " ")
		.trim();
	const ende = "(?:\\s+(?:mit|in|als|auf)\\s+\\d.*|\\s+(?:für|fuer)\\s+(?:die|den|meine?n?)\\s+\\d.*)?[.!?]*$";
	const gruppen = [
		"über|ueber|zum thema|zu dem thema|thema|about",
		"wegen|bezüglich|bezueglich",
		"zum|zur|zu",
		"von|vom",
		"für|fuer",
		"als",
	];
	let m = null;
	for (const g of gruppen) {
		m = s.match(new RegExp("(?:^|\\s)(?:" + g + ")\\s+(.+?)" + ende, "i"));
		if (m) break;
	}
	if (m) s = m[1];
	else if (strikt) return "";
	else {
		const weg = new Set(Object.keys(ABSICHTEN[absicht] || {}).filter((w) => !w.includes(" ")));
		s = s
			.split(" ")
			.filter((w) => {
				const n = norm(w).trim();
				return (
					n &&
					!weg.has(n) &&
					!STOPP.has(w.toLowerCase()) &&
					!/^(erstelle|erstell|mache|mach|generiere|gib|zeig|zeige|schreibe|schreib|bitte|mir|kannst|du|ich|möchte|moechte|will|hätte|haette|gerne|gern|brauche|eine?n?|neue?[nrs]?|kurze?n?|einfache?n?|schwere?n?|leichte?n?|\d+|fragen|klasse|male|zeichne|plane|erkläre|erklaere|erklär|darüber|darueber|dazu|davon)$/i.test(
						w,
					)
				);
			})
			.join(" ");
	}
	s = s.replace(/[.!?,;:]+$/, "").trim();
	for (let i = 0; i < 4; i++) s = s.replace(FUELL, "");
	s = s
		.replace(/\s+(bitte|mit\s+\d+\s+\w+|für die \d+\.? klasse|fuer die \d+\.? klasse|für mich|fuer mich|machen|erstellen|schreiben)$/i, "")
		.trim();
	if (s && s === s.toLowerCase() && s.split(" ").length <= 3) s = s.replace(/(^|\s)([a-zäöü])/g, (m, a, b) => a + b.toUpperCase());
	return s.length > 60 ? s.slice(0, 60).replace(/\s\S*$/, "") + "…" : s;
}
function lexikonSuchen(t) {
	const N = norm(t);
	let best = null,
		bs = 0;
	for (const e of LEXIKON) {
		for (const k of e.k) {
			const kn = norm(k).trim();
			let sc = 0;
			if (N.includes(" " + kn + " ")) sc = kn.length + 5;
			else if (
				!kn.includes(" ") &&
				kn.length >= 5 &&
				N.trim()
					.split(" ")
					.some((w) => aehnlich(w, kn))
			)
				sc = kn.length;
			if (sc > bs) {
				bs = sc;
				best = e;
			}
		}
	}
	return best;
}
function zeitGruss() {
	const h = new Date().getHours();
	return h < 5 ? "Noch wach?" : h < 11 ? "Guten Morgen" : h < 17 ? "Hallo" : h < 22 ? "Guten Abend" : "Gute Nacht fast";
}
const ruf = () => (Gedaechtnis.d.name ? ", " + Gedaechtnis.d.name : "");
function eins(l) {
	return l[Math.floor(Math.random() * l.length)];
}
function liste(l) {
	return l.length > 1 ? l.slice(0, -1).join(", ") + " und " + l[l.length - 1] : l[0] || "";
}

/* =========================================================
   Die Antwort
   ========================================================= */
const Clarify = {
	letzte: null,
	antworte(eingabe) {
		const t = eingabe.trim();
		const N = norm(t);
		if (!t) return null;

		/* 0. Sicherheit zuerst */
		if (
			/(suizid|selbstmord|umbringen|nicht mehr leben|will sterben|mich ritzen|selbstverletz)/.test(N.replace(/ /g, " ")) ||
			/ (mich|mir) (was|etwas) antun /.test(N)
		)
			return this.krise();

		/* 1. Gedächtnis */
		const g = this.merken(t, N);
		if (g) return g;

		/* 2. Lange Texte */
		const p = punkte(N);
		const zeilen = t.split(/\n/).filter((z) => z.trim());
		if (p.test >= 3 && zeilen.filter((z) => /\?\s*\S/.test(z)).length >= 2) {
			const r = this.eigenerTest(t);
			if (r) return r;
		}
		const langtext = this.textTeil(t);
		if (langtext && saetze(langtext).length >= 3 && langtext.length > 220) {
			if (p.test >= 3) return this.testAusText(langtext, anzahlFinden(t));
			if (p.aufgaben >= 3) return this.testAusText(langtext, anzahlFinden(t), true);
			return this.zusammenfassung(langtext);
		}

		/* 3. Rechnen und Umrechnen */
		const um = umrechnen(t);
		if (um && Math.max(p.test, p.aufgaben, p.bild, p.text) < 3) return this.umrechnung(um, t);
		if (/=/.test(t) && /x/i.test(t) && /\d/.test(t) && Math.max(p.test, p.aufgaben) < 3) {
			const r = this.gleichung(t);
			if (r) return r;
		}
		if (Rechner.sieht_aus_wie_rechnung(t) && Math.max(p.test, p.aufgaben, p.bild, p.text, p.plan) < 3) return this.rechnen(t);

		/* 4. Folgefragen ("noch einen", "schwerer", "in Blau") */
		const f = this.folge(t, N, p);
		if (f) return f;

		/* 5. Absicht wählen */
		let beste = null,
			bp = 0;
		for (const a of REIHENFOLGE) {
			if (p[a] > bp) {
				bp = p[a];
				beste = a;
			}
		}
		if (beste === "erklaeren" && p.witz >= 3) beste = "witz";
		if (bp >= 2 || (bp >= 1 && beste === "text" && /schreib|verfass/.test(N))) {
			const r = this[beste](t, N, p);
			if (r) return r;
		}

		/* 6. Smalltalk und Gefühle */
		const s = this.smalltalk(t, N);
		if (s) return s;

		/* 7. Wissen ohne Fragewort ("Photosynthese?") */
		const istFrage = /\?\s*$/.test(t) || /^ ?(was|wer|wie|wo|wann|warum|wieso|weshalb|welche|welcher|welches) /.test(N);
		const lx = lexikonSuchen(t);
		if (lx && (N.trim().split(" ").length <= 6 || istFrage)) return this.lexikonAntwort(lx);
		const fk = this.faktSuchen(N);
		if (fk) return fk;
		const fa = fachFinden(t);
		if (fa && N.trim().split(" ").length <= 3) return this.test(t + " test", norm(t + " test"), p);

		/* 8. Ehrlich bleiben */
		return this.unbekannt(t, N);
	},

	/* Antwortbausteine */
	a(blocks, aktion, chips) {
		const r = { blocks };
		if (aktion) r.aktion = aktion;
		if (chips && chips.length) r.blocks.push({ t: "chips", l: chips });
		return r;
	},

	textTeil(t) {
		if (t.length < 220) return null;
		const k = t.search(/[:\n]/);
		if (k > -1 && k < 90 && t.length - k > 200) return t.slice(k + 1).trim();
		return t;
	},

	/* ---------- Tests ---------- */
	test(t, N, p) {
		const anzahl = anzahlFinden(t) || 5,
			stufe = stufeFinden(N);
		let fach = fachFinden(t);
		const thema = themaFinden(t, "test");
		if (!fach) {
			const lx = lexikonSuchen(t);
			if (lx) {
				const fr = testAusText(lx.a + (lx.m ? " " + lx.m : ""), anzahl);
				const kn = lx.n || lx.t.replace(/^(Der|Die|Das)\s+/, "");
				if (fr.length >= 2) {
					this.letzte = { art: "test", text: t };
					return this.a(
						[
							{
								t: "p",
								x:
									"Zum Thema **" +
									kn +
									"** habe ich keinen eigenen Fragenkatalog, aber ich habe aus meinem Wissen einen Lückentest gebaut.",
							},
							{ t: "quiz", d: { titel: "Lückentest: " + kn, fragen: fr } },
						],
						{ art: "test", thema: kn, titel: "Test: " + kn, notiz: "einen Lückentest zum Thema " + kn + " gebaut" },
						["Erkläre " + kn, "Test über Allgemeinwissen"],
					);
				}
			}
			if (thema && thema.length > 2 && !/^(test|quiz|neuen|einen)$/i.test(thema)) {
				return this.mitWeb(
					{ art: "test", q: thema, anzahl },
					this.a(
						[
							{ t: "p", x: "Zu **" + thema + "** habe ich offline keinen Fragenkatalog gespeichert – ich erfinde keine Fakten." },
							{ t: "p", x: "So bekommst du trotzdem deinen Test:" },
							{
								t: "ul",
								l: [
									"Füge einen Text zum Thema ein und schreib „Test:“ davor – ich mache daraus einen Lückentest.",
									"Oder schreib eigene Fragen, eine pro Zeile, zum Beispiel: „Hauptstadt von Italien? Rom“.",
									"Oder wähle eines meiner Fächer unten.",
								],
							},
						],
						{ art: "hilfe", thema: thema, titel: "Test: " + thema, notiz: "einen Weg zu einem Test über " + thema + " gezeigt" },
						["Test über Biologie", "Test über Geschichte", "Test über Bruchrechnung", "Englisch-Vokabeltest", "Test über Hauptstädte"],
					),
				);
			}
			fach = FAECHER.find((f) => f.id === "allgemeinwissen");
		}
		const fragen = testErstellen(fach.id, anzahl, stufe);
		this.letzte = { art: "test", fach: fach.id, anzahl, stufe, text: t };
		const st = ["", "leicht", "mittel", "schwer"][stufe];
		return this.a(
			[
				{
					t: "p",
					x:
						eins(["Hier ist dein Test", "Dein Test ist fertig", "Bitte schön – dein Test"]) +
						": **" +
						fach.name +
						"**, " +
						fragen.length +
						" Fragen, Stufe " +
						st +
						". Tippe die richtige Antwort an, am Ende bekommst du eine Note.",
				},
				{ t: "quiz", d: { titel: "Test: " + fach.name, fragen } },
			],
			{
				art: "test",
				thema: fach.name,
				titel: "Test: " + fach.name,
				notiz: "einen Test über " + fach.name + " erstellt (" + fragen.length + " Fragen)",
			},
			["Noch ein Test", "Schwerer", "Als Arbeitsblatt"],
		);
	},
	eigenerTest(t) {
		const fr = testAusZeilen(t);
		if (!fr) return null;
		this.letzte = { art: "eigen", text: t };
		return this.a(
			[
				{
					t: "p",
					x:
						"Ich habe aus deinen " +
						fr.length +
						" Fragen einen Test gebaut. Die falschen Antworten habe ich aus deinen anderen Antworten gemischt.",
				},
				{ t: "quiz", d: { titel: "Eigener Test", fragen: fr } },
			],
			{ art: "test", thema: "Eigene Fragen", titel: "Eigener Test", notiz: "einen eigenen Test aus " + fr.length + " Fragen gebaut" },
			["Mische neu"],
		);
	},
	testAusText(text, anzahl, alsBlatt, thema) {
		const fr = testAusText(text, anzahl || 6);
		const z = zusammenfassen(text);
		if (thema && fr.length >= 2) {
			this.letzte = { art: "web", text, thema };
			return this.a(
				[
					{ t: "p", x: "Aus dem Artikel über **" + thema + "** habe ich einen Lückentest mit " + fr.length + " Fragen gebaut." },
					{ t: "quiz", d: { titel: "Lückentest: " + thema, fragen: fr } },
				],
				{ art: "test", thema, titel: "Test: " + thema, notiz: "einen Lückentest über " + thema + " gebaut" },
				["Neuer Test dazu", "Fasse das zusammen"],
			);
		}
		if (fr.length < 2)
			return this.a([
				{
					t: "p",
					x: "Aus diesem Text konnte ich nicht genug Lücken bilden. Ein etwas längerer Text mit mehr Fachbegriffen klappt besser.",
				},
			]);
		this.letzte = { art: "textTest", text: "Test: " + text };
		return this.a(
			[
				{
					t: "p",
					x: "Ich habe deinen Text gelesen und einen Lückentest mit " + fr.length + " Fragen gebaut. Thema laut Text: **" + z.titel + "**.",
				},
				{ t: "quiz", d: { titel: "Lückentest: " + z.titel, fragen: fr } },
			],
			{ art: "test", thema: z.titel, titel: "Lückentest: " + z.titel, notiz: "aus deinem Text einen Lückentest gebaut" },
			["Fasse den Text zusammen"],
		);
	},

	/* ---------- Arbeitsblatt ---------- */
	aufgaben(t, N) {
		const anzahl = anzahlFinden(t) || 8,
			stufe = stufeFinden(N);
		let fach = fachFinden(t);
		if (!fach) {
			const lx = lexikonSuchen(t);
			if (lx) return this.test(t + " test", N);
			fach = FAECHER.find((f) => f.id === "mathe");
		}
		const items = aufgabenErstellen(fach.id, anzahl, stufe);
		this.letzte = { art: "aufgaben", fach: fach.id, anzahl, stufe, text: t };
		return this.a(
			[
				{
					t: "p",
					x:
						"Hier ist dein Arbeitsblatt **" +
						fach.name +
						"** mit " +
						items.length +
						" Aufgaben (" +
						["", "leicht", "mittel", "schwer"][stufe] +
						"). Trag deine Lösungen ein und tippe auf „Prüfen“.",
				},
				{ t: "blatt", d: { titel: fach.name, items } },
			],
			{
				art: "aufgaben",
				thema: fach.name,
				titel: "Übungen: " + fach.name,
				notiz: items.length + " Aufgaben zu " + fach.name + " gestellt",
			},
			["Neue Aufgaben", "Schwerer", "Leichter", "Als Test"],
		);
	},

	/* ---------- Bilder ---------- */
	bild(t, N) {
		let prompt = t
			.replace(
				/^(bitte\s+)?(erstelle|erstell|mache|mach|generiere|male|mal|zeichne|zeig|zeige|kannst du|ich (möchte|moechte|hätte gern|will))\s+(mir\s+)?(bitte\s+)?/i,
				"",
			)
			.replace(
				/^(ein|eine|einen)\s+(bild|gemälde|zeichnung|foto|illustration|wallpaper|hintergrundbild|poster|kunstwerk)\s*(von|vom|mit|über|ueber|zu|:)?\s*/i,
				"",
			)
			.replace(/\s*(malen|zeichnen|erstellen|machen)\s*[.!?]*$/i, "")
			.replace(/[.!?]+$/, "")
			.replace(/^(den|die|das|der|ein|eine|einen|einem|einer)\s+/i, "")
			.trim();
		if (!prompt || /^(bild|ein bild|bilder)$/i.test(prompt)) prompt = "Berge am Abend";
		return this.bildAntwort(prompt, 1);
	},
	bildAntwort(prompt, seed) {
		const m = bildMerkmale(" " + prompt + " ");
		const be = bildBeschreibung(m, prompt);
		this.letzte = { art: "bild", prompt, seed };
		const titel = gross(prompt.replace(/^(von|vom|mit)\s+/i, ""));
		const kurzT = (titel.split(/\s+/).find((w) => /^[A-ZÄÖÜ][a-zäöüß]{2,}/.test(w) && !STOPP.has(w.toLowerCase())) || titel).replace(
			/[.,!?]$/,
			"",
		);
		const blocks = [
			{
				t: "p",
				x:
					(m.erkannt || m.farbe
						? "Ich habe " + be + " gemalt."
						: "Für „" +
							prompt +
							"“ kenne ich kein festes Motiv, also habe ich " +
							be +
							" daraus gemacht – jede Beschreibung ergibt ihr eigenes Bild.") +
					" Halte den Finger auf dem Bild gedrückt, um es zu sichern.",
			},
			{ t: "bild", d: { prompt, seed, titel } },
		];
		return this.a(blocks, { art: "bild", thema: kurzT, titel: "Bild: " + titel, notiz: "ein Bild „" + titel + "“ gemalt" }, [
			"Andere Variante",
			"Bei Nacht",
			"Mit Meer",
			"In Blau",
		]);
	},

	/* ---------- Zusammenfassen ---------- */
	zusammenfassen(t, N) {
		const text = this.textTeil(t) || t.replace(/^.*?(zusammen|fasse|fass|tldr|kurzfassung)[^:]*:?/i, "").trim();
		if (saetze(text).length < 2 || text.length < 80) {
			return this.a(
				[
					{ t: "p", x: "Gern! Füge den Text, den ich zusammenfassen soll, direkt hier ein – am besten so:" },
					{ t: "formel", x: "Fasse zusammen: [dein Text]" },
					{ t: "p", x: "Ich liefere dir eine Überschrift, die Kernaussagen, Stichpunkte und die Lesezeit." },
				],
				null,
				[{ x: "Fasse zusammen: ", e: 1 }],
			);
		}
		return this.zusammenfassung(text);
	},
	zusammenfassung(text, thema) {
		const z = zusammenfassen(text);
		if (thema) z.titel = thema;
		this.letzte = { art: "zusammenfassung", text };
		return this.a(
			[
				{ t: "h", x: z.titel },
				{ t: "p", x: "**Kurz gesagt:** " + z.kurz.join(" ") },
				{ t: "p", x: "**Stichpunkte**" },
				{ t: "ul", l: z.stich },
				{ t: "p", x: z.woerter + " Wörter in " + z.saetze + " Sätzen · etwa " + z.lesezeit + " Min. Lesezeit." },
			],
			{ art: "zusammenfassung", thema: z.titel, titel: z.titel, notiz: "einen Text über " + z.titel + " zusammengefasst" },
			[{ x: "Test: " + text.slice(0, 4000), l: "Test aus diesem Text" }],
		);
	},

	/* ---------- Pläne ---------- */
	plan(t, N) {
		const thema = themaFinden(t, "plan");
		const p = planErstellen(t, thema);
		this.letzte = { art: "plan", text: t };
		return this.a(
			[
				{ t: "p", x: "Hier ist deine Liste **" + p.titel + "**. Hake ab, was erledigt ist, und ergänze eigene Punkte." },
				{ t: "liste", d: { titel: p.titel, punkte: p.punkte.map((x) => ({ x, ok: false })) } },
			],
			{ art: "plan", thema: p.titel, titel: "Plan: " + p.titel, notiz: "eine Liste „" + p.titel + "“ geplant" },
			["Lernplan", "Packliste", "Tagesplan"],
		);
	},

	/* ---------- Texte ---------- */
	text(t, N) {
		const bezug = /(^|\s)(darüber|darueber|dazu|davon)(\s|$)/i.test(t) && this.letzte && this.letzte.thema;
		const thema = (bezug ? this.letzte.thema : themaFinden(t, "text")) || "das Leben";
		const T = thema.replace(/^(ein|eine|einen)\s+/i, "");
		const tl = t.toLowerCase();
		if (/haiku/.test(tl)) {
			const z = TEXTE.haiku(T);
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{ t: "p", x: "Ein Haiku über " + T + " – drei Zeilen, ganz still:" },
					{ t: "text", d: { titel: "Haiku", zeilen: z } },
				],
				{ art: "text", thema: T, titel: "Haiku: " + gross(T), notiz: "ein Haiku über " + T + " geschrieben" },
				["Noch eins", "Ein Gedicht"],
			);
		}
		if (/gedicht|reim|lied|songtext|vers/.test(tl)) {
			const st = TEXTE.gedicht(T);
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{ t: "p", x: "Hier ist ein Gedicht über **" + T + "**:" },
					{ t: "text", d: { titel: gross(T), zeilen: st[0].concat([""], st[1]) } },
				],
				{ art: "text", thema: T, titel: "Gedicht: " + gross(T), notiz: "ein Gedicht über " + T + " geschrieben" },
				["Noch ein Gedicht", "Ein Haiku", "Eine Geschichte darüber"],
			);
		}
		if (/geschichte|erzählung|erzaehlung|story|märchen|maerchen|kurzgeschichte|erzähl/.test(tl)) {
			const g = /märchen|maerchen/.test(tl) ? TEXTE.maerchen(T) : TEXTE.geschichte(T);
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{ t: "p", x: "Hier ist eine kurze Geschichte über **" + T + "**:" },
					{ t: "text", d: { titel: g.titel, zeilen: g.abs, absatz: 1 } },
				],
				{ art: "text", thema: T, titel: g.titel, notiz: "eine Geschichte über " + T + " geschrieben" },
				["Noch eine Geschichte", "Ein Gedicht darüber"],
			);
		}
		if (/glückwunsch|glueckwunsch|gratul/.test(tl) || (/geburtstag/.test(tl) && !/einladung|einladen|party|feier|plan/.test(tl))) {
			const z = [
				"Alles Liebe zum Geburtstag!",
				"Ich wünsche dir ein Jahr voller guter Momente, Menschen, die dich zum Lachen bringen, und Mut für alles, was du vorhast.",
				"Lass dich heute richtig feiern – du hast es verdient!",
				"Herzliche Grüße",
			];
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{ t: "p", x: "Hier ein Glückwunsch, den du direkt verschicken kannst:" },
					{ t: "text", d: { titel: "Glückwunsch", zeilen: z, absatz: 1 } },
				],
				{ art: "text", thema: "Glückwunsch", titel: "Glückwunsch", notiz: "einen Glückwunsch geschrieben" },
			);
		}
		if (/rede|referat|vortrag|präsentation|praesentation|aufsatz/.test(tl)) {
			const lx = lexikonSuchen(t);
			const kern = lx ? saetze(lx.a) : [];
			const z = [
				"Einleitung",
				"Guten Tag! Heute geht es um " + T + ". Ich zeige euch, was dahintersteckt und warum es wichtig ist.",
				"Hauptteil",
			];
			if (kern.length) kern.forEach((k) => z.push("• " + k));
			else
				z.push(
					"• Was ist " + T + "? – Begriff erklären",
					"• Wie funktioniert es oder wie ist es entstanden?",
					"• Beispiele aus dem Alltag",
					"• Vor- und Nachteile oder offene Fragen",
				);
			z.push("Schluss", "Zusammengefasst: " + T + " betrifft uns mehr, als man denkt. Vielen Dank fürs Zuhören – habt ihr Fragen?");
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{
						t: "p",
						x:
							"Hier ist eine Gliederung mit Sprechtext für dein Thema **" +
							T +
							"**" +
							(lx ? " – mit Inhalten aus meinem Wissen." : ". Die Punkte im Hauptteil füllst du mit deinen Fakten."),
					},
					{ t: "text", d: { titel: gross(T), zeilen: z, absatz: 1 } },
				],
				{ art: "text", thema: T, titel: "Referat: " + gross(T), notiz: "ein Referat über " + T + " gegliedert" },
				["Test über " + T, "Plan: Referat vorbereiten"],
			);
		}
		const brief = BRIEFE.find((b) => b.w.some((w) => tl.includes(w)));
		if (brief || /brief|mail|nachricht|anschreiben/.test(tl)) {
			let T2 = themaFinden(t.replace(/\b(e-?mail|mail|brief|nachricht|anschreiben)\b/gi, ""), "text", true);
			if (brief && brief.w.some((w) => T2.toLowerCase() === w)) T2 = "";
			if (brief && brief.t === "Krankmeldung") T2 = "";
			const b = brief || {
				t: "Nachricht",
				b: (T) => [
					"Betreff: " + (T ? gross(T) : "[Betreff]"),
					"Hallo [Name],",
					"ich wollte mich bei dir melden" + (T ? " wegen " + T : "") + ". [Hier steht dein Anliegen in zwei, drei Sätzen.]",
					"Ich freue mich auf deine Antwort.",
					"Viele Grüße",
					"[Dein Name]",
				],
			};
			this.letzte = { art: "text", text: t, thema: T };
			return this.a(
				[
					{ t: "p", x: "Hier ist ein Entwurf für deine " + b.t + ". Ersetze die Stellen in eckigen Klammern." },
					{ t: "text", d: { titel: b.t, zeilen: b.b(T2), absatz: 1 } },
				],
				{ art: "text", thema: b.t, titel: b.t + (T2 ? ": " + gross(T2) : ""), notiz: "eine " + b.t + " formuliert" },
				["Krankmeldung", "Bewerbung", "Einladung"],
			);
		}
		const st = TEXTE.geschichte(T);
		this.letzte = { art: "text", text: t, thema: T };
		return this.a(
			[
				{
					t: "p",
					x:
						"Ich habe einen kurzen Text über **" +
						T +
						"** geschrieben. Sag mir, ob du lieber ein Gedicht, eine E-Mail oder ein Referat möchtest.",
				},
				{ t: "text", d: { titel: st.titel, zeilen: st.abs, absatz: 1 } },
			],
			{ art: "text", thema: T, titel: "Text: " + gross(T), notiz: "einen Text über " + T + " geschrieben" },
			["Gedicht über " + T, "Referat über " + T, "E-Mail wegen " + T],
		);
	},

	/* ---------- Erklären ---------- */
	erklaeren(t, N) {
		const hs = N.match(/hauptstadt (?:von )?(\w+(?: \w+)?)/);
		if (hs) {
			const l = LAENDER.find((x) => {
				const n = norm(x[0]).trim();
				return hs[1].startsWith(n) || aehnlich(hs[1].split(" ")[0], n);
			});
			if (l)
				return this.a(
					[{ t: "p", x: "Die Hauptstadt von **" + l[0] + "** ist **" + l[1] + "**." }],
					{ art: "frage", thema: l[0], titel: "Hauptstadt von " + l[0], notiz: "die Hauptstadt von " + l[0] + " genannt" },
					["Test über Hauptstädte"],
				);
		}
		const umgekehrt = LAENDER.find((x) => N.includes(" " + norm(x[1]).trim() + " ") && /hauptstadt|welches land|wo liegt/.test(N));
		if (umgekehrt)
			return this.a([{ t: "p", x: "**" + umgekehrt[1] + "** ist die Hauptstadt von **" + umgekehrt[0] + "**." }], {
				art: "frage",
				thema: umgekehrt[0],
				titel: umgekehrt[1],
				notiz: "eine Frage zu " + umgekehrt[1] + " beantwortet",
			});
		const pl = PLANETEN.find((x) => N.includes(" " + norm(x.n).trim() + " "));
		if (pl && !/sonnensystem/.test(N))
			return this.a(
				[
					{ t: "p", x: "**" + pl.n + "** ist " + pl.i },
					{ t: "p", x: "Er ist der " + (PLANETEN.indexOf(pl) + 1) + ". Planet von der Sonne aus." },
				],
				{ art: "frage", thema: pl.n, titel: "Planet " + pl.n, notiz: "den " + pl.n + " erklärt" },
				["Test über das Weltall", "Male den " + pl.n],
			);
		const el = ELEMENTE.find((x) => N.includes(" " + norm(x[0]).trim() + " ") && /symbol|element|zeichen/.test(N));
		if (el)
			return this.a([{ t: "p", x: "Das chemische Symbol von **" + el[0] + "** ist **" + el[1] + "**." }], {
				art: "frage",
				thema: el[0],
				titel: el[0],
				notiz: "das Symbol von " + el[0] + " genannt",
			});
		const fk = this.faktSuchen(N);
		if (fk) return fk;
		const lx = lexikonSuchen(t);
		if (lx) return this.lexikonAntwort(lx);
		if (/wer bist du|was bist du|wie heisst du/.test(N)) return this.smalltalk(t, N);
		const thema =
			themaFinden(
				t.replace(
					/^(erkläre|erklaere|erklär|erklaer)\s+(mir\s+)?(bitte\s+)?(was\s+)?|^(was|wer|wie|warum|wieso|weshalb)\s+(ist|sind|war|waren|bedeutet|funktioniert|entsteht|entstehen)\s+/i,
					"",
				),
				"erklaeren",
			) || t;
		return this.mitWeb(
			{ art: "erklaeren", q: thema },
			this.a(
				[
					{
						t: "p",
						x:
							"Zu **" +
							thema +
							"** habe ich offline kein gesichertes Wissen gespeichert. Ich rate nicht, damit du dich auf meine Antworten verlassen kannst.",
					},
					{ t: "p", x: "Du kannst es mir aber beibringen. Schreib zum Beispiel:" },
					{ t: "formel", x: "Merke dir: " + thema + " ist …" },
					{ t: "p", x: "Danach weiß ich es – auch in neuen Chats." },
				],
				{ art: "frage", thema, titel: gross(thema), notiz: "eine offene Frage zu " + thema + " notiert" },
				[{ x: "Merke dir: " + thema + " ist ", e: 1, l: "Clarify das beibringen" }, "Was weißt du alles?"],
			),
		);
	},
	lexikonAntwort(lx) {
		this.letzte = { art: "erklaeren", thema: lx.t };
		const b = [
			{ t: "h", x: lx.t },
			{ t: "p", x: lx.a },
		];
		if (lx.m) b.push({ t: "formel", x: lx.m });
		const kurz = lx.n || lx.t.replace(/^(Der|Die|Das)\s+/, "");
		return this.a(
			b,
			{
				art: "frage",
				thema: kurz,
				titel: lx.t,
				notiz: lx.n ? "erklärt, " + lx.t.charAt(0).toLowerCase() + lx.t.slice(1) : kurz + " erklärt",
			},
			["Test zu " + kurz, "Referat über " + kurz, "Einfacher erklärt"],
		);
	},
	faktSuchen(N) {
		const F = Gedaechtnis.d.fakten;
		let best = null,
			bl = 0;
		for (const k in F) {
			const kn = norm(k).trim();
			if (kn && N.includes(" " + kn + " ") && kn.length > bl) {
				best = k;
				bl = kn.length;
			}
		}
		if ((best && /^ ?(was|wer|wie|wo|wann|weisst|kennst|erklaer|sag)/.test(N)) || (best && N.trim() === norm(best).trim()))
			return this.a(
				[
					{
						t: "p",
						x:
							"Das hast du mir beigebracht: **" + gross(best) + "** " + ((Gedaechtnis.d.verben || {})[best] || "ist") + " " + F[best] + ".",
					},
				],
				{ art: "frage", thema: gross(best), titel: gross(best), notiz: "eine gemerkte Sache zu " + best + " wiedergegeben" },
			);
		if (/^ ?(was|wer|wie|wo|wann|weisst)/.test(N)) {
			const w = N.trim()
				.split(" ")
				.filter((x) => x.length > 3 && !STOPP.has(x));
			const n = Gedaechtnis.d.notizen.find((z) => {
				const zn = norm(z);
				return w.filter((x) => zn.includes(" " + x)).length >= Math.min(2, w.length) && w.length > 0;
			});
			if (n)
				return this.a([{ t: "p", x: "Dazu hast du mir gesagt: „" + n + "“" }], {
					art: "frage",
					thema: "Notiz",
					titel: "Erinnerung",
					notiz: "eine Notiz wiedergegeben",
				});
		}
		return null;
	},

	/* ---------- Gedächtnis ---------- */
	merken(t, N) {
		const D = Gedaechtnis.d;
		let m = t.match(
			/^(?:hallo[,!]?\s*)?(?:ich hei(?:ß|ss)e|mein name ist|nenn mich|ich bin der|ich bin die)\s+([A-ZÄÖÜa-zäöüß][\wäöüß-]{1,20})\s*[.!]?$/i,
		);
		if (m && !/^(müde|traurig|krank|gut|okay|ok|da|fertig|gestresst|glücklich|nicht)$/i.test(m[1])) {
			D.name = gross(m[1]);
			Gedaechtnis.speichern();
			return this.a(
				[{ t: "p", x: "Schön, dich kennenzulernen, **" + D.name + "**! Ich merke mir deinen Namen auf diesem Gerät." }],
				{ art: "small", thema: D.name, titel: "Hallo, " + D.name, notiz: "deinen Namen gelernt" },
				["Was kannst du?"],
			);
		}
		if (/^ ?(wie heisse ich|weisst du wie ich heisse|wer bin ich) /.test(N))
			return this.a([{ t: "p", x: D.name ? "Du bist **" + D.name + "**." : "Das weiß ich noch nicht. Schreib einfach: „Ich heiße …“" }]);
		if (/^ ?(vergiss alles|loesche dein gedaechtnis|gedaechtnis loeschen|vergiss mich) /.test(N)) {
			Gedaechtnis.d = { name: "", fakten: {}, verben: {}, notizen: [] };
			Gedaechtnis.speichern();
			return this.a([{ t: "p", x: "Erledigt – ich habe alles vergessen, was du mir beigebracht hast." }]);
		}
		if (/^ ?(was weisst du (ueber mich|alles)|was hast du dir gemerkt|zeig dein gedaechtnis|was hast du gelernt) /.test(N)) {
			const l = [];
			if (D.name) l.push("Dein Name: " + D.name);
			for (const k in D.fakten) l.push(gross(k) + " " + ((D.verben || {})[k] || "ist") + " " + D.fakten[k]);
			D.notizen.forEach((n) => l.push("Notiz: " + n));
			return this.a(
				l.length
					? [
							{ t: "p", x: "Das habe ich mir auf diesem Gerät gemerkt:" },
							{ t: "ul", l },
							{ t: "p", x: "Mit „Vergiss alles“ lösche ich es." },
						]
					: [{ t: "p", x: "Bisher hast du mir noch nichts beigebracht. Probier: „Merke dir: Mein Lieblingsessen ist Pizza.“" }],
				{ art: "small", thema: "Gedächtnis", titel: "Mein Gedächtnis", notiz: "das Gedächtnis gezeigt" },
			);
		}
		m = t.match(/^(?:bitte\s+)?(?:merke?|merk)\s*(?:dir)?\s*(?:bitte)?\s*[:,]?\s*(?:,?\s*dass\s+)?(.+)$/i);
		if (m && /^ ?(merk|merke|bitte merk)/.test(N)) {
			const satz = m[1].trim().replace(/[.!]+$/, "");
			const kv = satz.match(/^(.+?)\s+(ist|sind|heißt|heisst|bedeutet|=)\s+(.+)$/i);
			if (kv && kv[1].split(" ").length <= 5) {
				let k = kv[1].replace(/^(der|die|das)\s+/i, "").trim(),
					v = kv[3].trim(),
					verb = kv[2] === "=" ? "ist" : kv[2].toLowerCase();
				k = k.replace(/^mein(e|en|em|er)?\s+/i, "dein$1 ");
				this.faktSetzen(k, v, verb);
				return this.a(
					[{ t: "p", x: "Gemerkt: **" + gross(k) + "** " + verb + " " + v + ". Frag mich jederzeit danach." }],
					{ art: "merken", thema: gross(k), titel: "Gemerkt: " + gross(k), notiz: "sich gemerkt, was " + k + " ist" },
					["Was weißt du alles?"],
				);
			}
			D.notizen.push(satz);
			Gedaechtnis.speichern();
			return this.a(
				[{ t: "p", x: "Notiert: „" + satz + "“. Ich behalte das auf diesem Gerät." }],
				{ art: "merken", thema: "Notiz", titel: "Notiz gemerkt", notiz: "sich eine Notiz gemerkt" },
				["Was weißt du alles?"],
			);
		}
		m = t.match(/^mein(e)?\s+([\wäöüß-]+(?:\s[\wäöüß-]+)?)\s+(ist|sind|heißt|heisst)\s+(.+?)[.!]?$/i);
		if (m && !/\?/.test(t)) {
			const k = "dein" + (m[1] || "") + " " + m[2],
				verb = m[3].toLowerCase();
			this.faktSetzen(k, m[4], verb);
			return this.a(
				[{ t: "p", x: eins(["Schön! ", "Notiert. ", "Gut zu wissen! "]) + "Ich merke mir: " + gross(k) + " " + verb + " " + m[4] + "." }],
				{ art: "merken", thema: gross(k), titel: gross(k), notiz: "sich gemerkt, was " + k + " ist" },
			);
		}
		m = N.match(/^ ?(?:was|wer|wie) (?:ist|sind|heisst|heissen) mein(e|en)? (.+?) $/);
		if (m) {
			const k = ("dein" + (m[1] || "") + " " + m[2]).trim();
			const key = Object.keys(D.fakten).find((x) => norm(x).trim() === norm(k).trim());
			if (key)
				return this.a([{ t: "p", x: gross(key) + " " + ((D.verben || {})[key] || "ist") + " **" + D.fakten[key] + "**." }], {
					art: "frage",
					thema: gross(key),
					titel: gross(key),
					notiz: "sich an " + key + " erinnert",
				});
			return this.a([{ t: "p", x: "Das hast du mir noch nicht verraten. Schreib zum Beispiel: „Mein " + m[2] + " ist …“" }]);
		}
		return null;
	},

	faktSetzen(k, v, verb) {
		const D = Gedaechtnis.d;
		D.verben = D.verben || {};
		for (const x in D.fakten)
			if (norm(x).trim() === norm(k).trim()) {
				delete D.fakten[x];
				delete D.verben[x];
			}
		D.fakten[k] = v;
		D.verben[k] = verb || "ist";
		Gedaechtnis.speichern();
	},

	/* ---------- Rechnen ---------- */
	rechnen(t) {
		try {
			const ausdruck = Rechner.vorbereiten(t);
			const v = Rechner.rechne(ausdruck);
			if (!isFinite(v)) throw new Error("Das Ergebnis ist zu groß oder nicht definiert");
			this.letzte = { art: "rechnen" };
			const anzeige = ausdruck
				.replace(/\(\s*([\d.]+)\s*\/\s*100\s*\*\s*([\d.]+)\s*\)/, "$1 % von $2")
				.replace(/\*/g, " · ")
				.replace(/\s+/g, " ");
			const b = [{ t: "zahl", x: zahl(v), u: anzeige.replace(/\./g, ",") }];
			if (Math.abs(v % 1) > 1e-9 && Math.abs(v) < 1e6) {
				const fr = bruchVon(v);
				if (fr) b.push({ t: "p", x: "Als Bruch: **" + fr + "**" });
			}
			if (/sin|cos|tan/.test(ausdruck)) b.push({ t: "p", x: "Winkel rechne ich in Grad." });
			return this.a(b, { art: "rechnen", thema: "Rechnung", titel: "Rechnung", notiz: "eine Rechnung gelöst" });
		} catch (e) {
			if (e.message === "x")
				return (
					this.gleichung(t + " = 0") ||
					this.a([{ t: "p", x: "Da ist ein x drin, aber keine Gleichung. Schreib zum Beispiel: „Löse 2x + 3 = 11“." }])
				);
			return this.a([
				{
					t: "p",
					x: "Diese Rechnung kann ich so nicht lesen: " + e.message + ". Versuch es zum Beispiel mit „(12 + 8) · 3“ oder „Wurzel aus 144“.",
				},
			]);
		}
	},
	gleichung(t) {
		try {
			const r = Rechner.gleichung(t);
			if (!r) return null;
			if (r.fehler) return this.a([{ t: "p", x: r.fehler }]);
			this.letzte = { art: "rechnen" };
			const erg = r.x.length
				? r.x.map((x, i) => "x" + (r.x.length > 1 ? i + 1 : "") + " = " + zahl(Math.round(x * 1e8) / 1e8)).join("   ")
				: "keine Lösung";
			return this.a(
				[
					{ t: "zahl", x: erg, u: "Lösung der " + (r.art === "linear" ? "linearen" : "quadratischen") + " Gleichung" },
					{ t: "ol", l: r.weg },
				],
				{ art: "rechnen", thema: "Gleichung", titel: "Gleichung gelöst", notiz: "eine Gleichung gelöst" },
				["Aufgaben: Gleichungen"],
			);
		} catch (e) {
			return null;
		}
	},
	umrechnung(um) {
		this.letzte = { art: "rechnen" };
		const b = [{ t: "zahl", x: um.text.split(" sind ")[1].replace(/\.$/, ""), u: um.text.split(" sind ")[0] }];
		if (um.hinweis) b.push({ t: "p", x: um.hinweis });
		return this.a(b, { art: "rechnen", thema: "Umrechnung", titel: "Umrechnung", notiz: "Einheiten umgerechnet" });
	},

	/* ---------- Kleines ---------- */
	witz(t) {
		const n = Math.min(anzahlFinden(t) || 1, 6);
		const l = R.mix(WITZE).slice(0, n);
		this.letzte = { art: "witz", text: t };
		return this.a(
			n > 1 ? [{ t: "ul", l }] : [{ t: "p", x: l[0] }],
			{ art: "small", thema: "Witze", titel: "Ein Witz", notiz: "einen Witz erzählt" },
			["Noch einer", "Motiviere mich"],
		);
	},
	zitat(t) {
		const z = R.pick(ZITATE);
		this.letzte = { art: "zitat", text: t };
		return this.a(
			[
				{ t: "zitat", x: z[0], von: z[1] },
				{
					t: "p",
					x: eins([
						"Ein Schritt nach dem anderen – du schaffst das.",
						"Fang klein an. Fünf Minuten zählen auch.",
						"Du musst nicht perfekt sein, nur dranbleiben.",
					]),
				},
			],
			{ art: "small", thema: "Motivation", titel: "Motivation", notiz: "ein Zitat geteilt" },
			["Noch ein Zitat", "Plane meinen Tag"],
		);
	},
	ideen(t, N) {
		const k = /geschenk/.test(N)
			? "geschenk"
			: /party|feier|geburtstag/.test(N)
				? "party"
				: /essen|koch|rezept|abendessen|mittag/.test(N)
					? "essen"
					: /projekt|schule|referat/.test(N)
						? "projekt"
						: /reise|urlaub|ausflug/.test(N)
							? "reise"
							: /sport|fit|bewegung/.test(N)
								? "sport"
								: /name/.test(N)
									? "name"
									: "freizeit";
		const n = Math.min(anzahlFinden(t) || 5, IDEEN[k].length);
		const l = R.mix(IDEEN[k]).slice(0, n);
		const T = {
			geschenk: "Geschenkideen",
			party: "Partyideen",
			essen: "Essensideen",
			projekt: "Projektideen",
			reise: "Ausflugsideen",
			sport: "Sportideen",
			name: "Namensideen",
			freizeit: "Ideen gegen Langeweile",
		}[k];
		this.letzte = { art: "ideen", text: t };
		return this.a(
			[
				{ t: "p", x: "**" + T + "** – " + eins(["such dir eine aus", "vielleicht ist etwas dabei", "frisch gemischt"]) + ":" },
				{ t: "ol", l },
			],
			{ art: "ideen", thema: T, titel: T, notiz: n + " " + T + " gesammelt" },
			["Mehr Ideen", "Plane meinen Tag"],
		);
	},
	uebersetzen(t, N) {
		let wort = (t.match(/[„"“']([^"“”„']+)[”"“']/) || [])[1];
		if (!wort) {
			const m =
				t.match(
					/(?:übersetze|uebersetze|übersetzen|heißt|heisst|translate|bedeutet|sagt man)\s+(?:mir\s+)?(?:das wort\s+)?(.+?)(?:\s+(?:auf|ins|in|to)\s+\w+)?\s*\??$/i,
				) || t.match(/^(.+?)\s+(?:auf|ins|in)\s+(?:englisch|deutsch|englische|deutsche)\s*\??$/i);
			wort = m ? m[1] : "";
		}
		wort = wort.replace(/^(was|wie)\s+/i, "").trim();
		if (!wort) return this.a([{ t: "p", x: "Welches Wort soll ich übersetzen? Schreib zum Beispiel: „Was heißt Hund auf Englisch?“" }]);
		const teile = wort.split(/\s+/);
		const out = [];
		let alle = true;
		teile.forEach((w) => {
			const n = norm(w).trim();
			const v = VOKABELN.find((x) => norm(x[0]).trim() === n) || VOKABELN.find((x) => norm(x[1]).trim() === n);
			if (v) out.push(norm(v[0]).trim() === n ? v[1] : v[0]);
			else {
				out.push("[" + w + "]");
				alle = false;
			}
		});
		this.letzte = { art: "uebersetzen" };
		if (teile.length === 1 && alle) {
			const v = VOKABELN.find((x) => norm(x[0]).trim() === norm(wort).trim() || norm(x[1]).trim() === norm(wort).trim());
			return this.a(
				[{ t: "zahl", x: out[0], u: "„" + wort + "“ " + (norm(v[0]).trim() === norm(wort).trim() ? "auf Englisch" : "auf Deutsch") }],
				{ art: "frage", thema: wort, titel: "Übersetzung: " + wort, notiz: "„" + wort + "“ übersetzt" },
				["Englisch-Vokabeltest"],
			);
		}
		return this.a(
			[
				{
					t: "p",
					x: alle
						? "Wort für Wort übersetzt: **" + out.join(" ") + "**"
						: "Mein Offline-Wörterbuch kennt rund 100 Grundwörter. Wort für Wort: **" +
							out.join(" ") +
							"** – Wörter in Klammern kenne ich nicht.",
				},
			],
			{ art: "frage", thema: wort, titel: "Übersetzung", notiz: "etwas übersetzt" },
			["Englisch-Vokabeltest"],
		);
	},
	zufall(t, N) {
		this.letzte = { art: "zufall", text: t };
		if (/passwort/.test(N)) {
			const z = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!?#%+-";
			const a = new Uint32Array(16);
			try {
				crypto.getRandomValues(a);
			} catch (e) {
				for (let i = 0; i < 16; i++) a[i] = Math.random() * 1e9;
			}
			const pw = Array.from(a, (x) => z[x % z.length]).join("");
			return this.a(
				[
					{ t: "zahl", x: pw, u: "Neues Passwort, 16 Zeichen" },
					{ t: "p", x: "Erzeugt direkt auf deinem Gerät – niemand sonst sieht es." },
				],
				{ art: "small", thema: "Passwort", titel: "Passwort", notiz: "ein Passwort erzeugt" },
				["Noch ein Passwort"],
			);
		}
		if (/muenze|kopf oder zahl/.test(N))
			return this.a(
				[{ t: "zahl", x: R.pick(["Kopf", "Zahl"]), u: "Münzwurf" }],
				{ art: "small", thema: "Münzwurf", titel: "Münzwurf", notiz: "eine Münze geworfen" },
				["Nochmal werfen"],
			);
		const m = t.match(/zwischen\s+(-?\d+)\s+und\s+(-?\d+)/i) || t.match(/(-?\d+)\s*(?:bis|-)\s*(-?\d+)/);
		if (m) {
			const a = parseInt(m[1]),
				b = parseInt(m[2]);
			return this.a(
				[
					{
						t: "zahl",
						x: String(R.int(Math.min(a, b), Math.max(a, b))),
						u: "Zufallszahl von " + Math.min(a, b) + " bis " + Math.max(a, b),
					},
				],
				{ art: "small", thema: "Zufall", titel: "Zufallszahl", notiz: "eine Zufallszahl gezogen" },
			);
		}
		const o = t.match(/(?:entscheide|wähle|waehle)[^:]*:?\s*(.+)/i);
		if (o && /\boder\b|,/.test(o[1])) {
			const l = o[1]
				.split(/\s*(?:,|\boder\b)\s*/i)
				.map((x) => x.replace(/[?.!]/g, "").trim())
				.filter(Boolean);
			if (l.length > 1)
				return this.a([{ t: "zahl", x: R.pick(l), u: "Ich entscheide mich für" }], {
					art: "small",
					thema: "Entscheidung",
					titel: "Entscheidung",
					notiz: "eine Entscheidung getroffen",
				});
		}
		return this.a(
			[{ t: "zahl", x: String(R.int(1, 6)), u: "Würfelwurf" }],
			{ art: "small", thema: "Würfel", titel: "Würfel", notiz: "gewürfelt" },
			["Nochmal würfeln"],
		);
	},
	zeit() {
		const d = new Date();
		const datum = d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
		const uhr = d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
		return this.a([{ t: "zahl", x: uhr + " Uhr", u: datum }], {
			art: "small",
			thema: "Uhrzeit",
			titel: "Datum und Uhrzeit",
			notiz: "nach der Uhrzeit geschaut",
		});
	},
	hilfe() {
		return this.a(
			[
				{ t: "p", x: "Ich bin **Clarify** und denke auf deinem Gerät – ohne andere KIs, ohne Konto. Das kann ich:" },
				{
					t: "ul",
					l: [
						"**Tests** mit Note – Mathe, Bio, Geschichte, Englisch und mehr, oder aus deinem eigenen Text",
						"**Arbeitsblätter** zum Üben, mit Prüfen und Lösungen",
						"**Bilder** malen – Landschaften, Weltall, Städte, abstrakte Kunst",
						"**Texte** schreiben – Gedichte, Geschichten, E-Mails, Referate",
						"**Pläne** und Checklisten zum Abhaken",
						"**Zusammenfassen** – füge einfach einen langen Text ein",
						"**Rechnen**, Gleichungen lösen, Einheiten umrechnen",
						"**Erklären**, übersetzen, Witze, Ideen – und mir Dinge **merken**",
						"**Im Internet suchen** – was ich nicht weiß, schlage ich bei Wikipedia nach",
					],
				},
				{ t: "p", x: "Oben schreibe ich für jeden Chat eine Überschrift und eine kurze Zusammenfassung." },
			],
			{ art: "small", thema: "Clarify", titel: "Was Clarify kann", notiz: "gezeigt, was es kann" },
			["Test über Biologie", "Male einen Sonnenuntergang am Meer", "8 Matheaufgaben", "Schreibe ein Gedicht über den Herbst"],
		);
	},

	/* ---------- Internet ---------- */
	/* Hängt an eine Offline-Antwort den Wunsch, im Internet nachzusehen */
	mitWeb(web, antwort) {
		antwort.web = web;
		return antwort;
	},

	suche(t, N) {
		const q = typeof Internet !== "undefined" ? Internet.aufraeumen(t) : t;
		if (!q || q.length < 2)
			return this.a(
				[{ t: "p", x: "Wonach soll ich im Internet suchen? Schreib zum Beispiel: „Suche Eiffelturm“." }],
				{ art: "small", thema: "Suche", titel: "Internetsuche", notiz: "nach einem Suchbegriff gefragt" },
				[{ x: "Suche ", e: 1, l: "Suchbegriff eingeben" }],
			);
		const lx = lexikonSuchen(q);
		const offline = lx
			? this.lexikonAntwort(lx)
			: this.a(
					[
						{ t: "p", x: "Die Internetsuche ist gerade aus oder nicht erreichbar, und offline weiß ich zu **" + q + "** nichts Sicheres." },
						{ t: "p", x: "Schalte die Suche im ⋯-Menü oben rechts ein und versuche es nochmal." },
					],
					{ art: "frage", thema: q, titel: gross(q), notiz: "nach " + q + " gesucht" },
					["Was kannst du?"],
				);
		return this.mitWeb({ art: "erklaeren", q }, offline);
	},

	/* Baut aus einem Wikipedia-Ergebnis eine Antwort */
	webAntwort(e, web) {
		const quelle = { t: "quelle", d: { titel: e.titel, link: e.link, sprache: e.sprache, weitere: e.weitere || [] } };
		if (web.art === "test") {
			const fr = testAusText(e.text, web.anzahl || 5);
			if (fr.length >= 2) {
				this.letzte = { art: "web", text: e.text, thema: e.titel };
				return this.a(
					[
						{
							t: "p",
							x:
								"Zu **" +
								web.q +
								"** hatte ich keinen Fragenkatalog – also habe ich bei Wikipedia nachgelesen und daraus einen Lückentest gebaut.",
						},
						{ t: "quiz", d: { titel: "Lückentest: " + e.titel, fragen: fr } },
						quelle,
					],
					{
						art: "test",
						thema: e.titel,
						titel: "Test: " + e.titel,
						notiz: "im Internet über " + e.titel + " gelesen und einen Test gebaut",
					},
					["Neuer Test dazu", "Fasse das zusammen"],
				);
			}
		}
		this.letzte = { art: "web", text: e.text, thema: e.titel };
		const absaetze = e.text.split("\n").filter((x) => x.trim());
		const b = [{ t: "h", x: e.titel }];
		if (e.bild) b.push({ t: "foto", d: { src: e.bild, titel: e.titel } });
		absaetze.slice(0, 3).forEach((x) => b.push({ t: "p", x }));
		if (e.sprache === "en") b.push({ t: "p", x: "Auf Deutsch habe ich nichts gefunden, das ist der englische Artikel." });
		b.push(quelle);
		return this.a(b, { art: "web", thema: e.titel, titel: e.titel, notiz: "im Internet über " + e.titel + " nachgelesen" }, [
			"Test dazu",
			"Fasse das zusammen",
			"Male " + e.titel,
		]);
	},

	/* ---------- Folgefragen ---------- */
	folge(t, N, p) {
		const L = this.letzte;
		if (!L) return null;
		const kurz = N.trim().split(" ").length <= 6;
		if (!kurz) return null;
		const stark = Math.max(p.test, p.aufgaben, p.bild, p.text, p.plan, p.zusammenfassen);
		const nochmal =
			/ (noch (ein|eins|einen|eine|einer|mal|mehr)|nochmal|weiter|mehr|neue?n?|andere?n?|wiederholen|nochmal werfen|nochmal wuerfeln|mische neu|neu mischen) /.test(
				N,
			);
		const schwerer = / (schwerer|schwieriger|haerter|anspruchsvoller) /.test(N),
			leichter = / (leichter|einfacher) /.test(N);
		if (L.art === "bild" && stark < 3) {
			const m = bildMerkmale(" " + t + " ");
			if (/variante|nochmal|andere|neu/.test(N) && !m.erkannt && !m.farbe) return this.bildAntwort(L.prompt, L.seed + 1);
			if (m.erkannt || m.farbe) {
				let alt = L.prompt;
				if (m.nacht || m.abend || m.morgen)
					alt = alt.replace(
						/\s*(bei|am|im|in der)?\s*(nacht|sternenhimmel|mondschein|sonnenuntergang|abend|abends|dämmerung|sonnenaufgang|morgen|morgens)\b/gi,
						"",
					);
				if (m.farbe) alt = alt.replace(new RegExp("\\s*(in\\s+)?(" + Object.keys(FARBWOERTER).join("|") + ")\\b", "gi"), "");
				const zusatz = t.replace(/^(mach es|mach|bitte|jetzt|und|aber|nun)\s+/i, "").replace(/[.!?]+$/, "");
				const neu = (alt.trim() + " " + zusatz.charAt(0).toLowerCase() + zusatz.slice(1)).trim();
				return this.bildAntwort(neu, L.seed);
			}
		}
		if (
			(L.art === "test" || L.art === "aufgaben") &&
			L.fach &&
			(nochmal || schwerer || leichter || /als (test|arbeitsblatt|aufgaben)/.test(N))
		) {
			const stufe = schwerer ? Math.min(3, L.stufe + 1) : leichter ? Math.max(1, L.stufe - 1) : L.stufe;
			const art = /als test/.test(N) ? "test" : /als (arbeitsblatt|aufgaben)/.test(N) ? "aufgaben" : L.art;
			const fach = FAECHER.find((f) => f.id === L.fach);
			const text =
				fach.name +
				" " +
				(art === "test" ? "Test" : "Aufgaben") +
				" " +
				(anzahlFinden(t) || L.anzahl) +
				" Fragen " +
				["", "leicht", "mittel", "schwer"][stufe];
			return this[art](text, norm(text));
		}
		if (L.art === "eigen" && nochmal) return this.eigenerTest(L.text);
		if (L.art === "web" && p.test >= 3 && / (dazu|darueber|davon|daraus) /.test(N))
			return this.testAusText(L.text, anzahlFinden(t), false, L.thema);
		if (L.art === "web" && p.zusammenfassen >= 3) return this.zusammenfassung(L.text, L.thema);
		if (L.text && (L.art === "textTest" || L.art === "zusammenfassung") && p.zusammenfassen >= 3)
			return this.zusammenfassung(L.text.replace(/^Test: /, ""));
		if (L.art === "textTest" && nochmal) return this.testAusText(L.text.replace(/^Test: /, ""));
		if (nochmal && stark < 3) {
			if (L.art === "witz") return this.witz(L.text || "");
			if (L.art === "zitat") return this.zitat("");
			if (L.art === "ideen") return this.ideen(L.text, norm(L.text));
			if (L.art === "zufall") return this.zufall(L.text, norm(L.text));
			if (L.art === "text") return this.text(L.text, norm(L.text));
			if (L.art === "plan") return null;
		}
		if (L.art === "erklaeren" && / (einfacher|kuerzer|fuer kinder) /.test(N)) {
			const lx = LEXIKON.find((e) => e.t === L.thema);
			if (lx) {
				const s = saetze(lx.a);
				return this.a(
					[
						{ t: "p", x: "Ganz kurz: " + s[0] },
						{ t: "p", x: s[1] || "" },
					],
					{ art: "frage", thema: lx.t, titel: lx.t, notiz: lx.t + " einfacher erklärt" },
					["Test zu " + lx.t],
				);
			}
		}
		return null;
	},

	/* ---------- Smalltalk ---------- */
	smalltalk(t, N) {
		const n = ruf();
		const W = N.trim();
		const A = (x, ch, notiz) =>
			this.a(
				[{ t: "p", x }],
				{ art: "small", thema: "Gespräch", titel: "Kleines Gespräch", notiz: notiz || "ein bisschen geplaudert" },
				ch,
			);
		if (
			/^(hallo|hi|hey|huhu|servus|moin|moinsen|hallochen|gruess gott|gruezi|guten (morgen|tag|abend)|yo|na|hello|salut)( clarify)?( du)?$/.test(
				W,
			)
		)
			return A(
				zeitGruss() +
					n +
					"! " +
					eins([
						"Schön, dass du da bist. Woran arbeiten wir?",
						"Was darf ich dir heute klarer machen?",
						"Bereit, wenn du es bist – Test, Bild, Text oder einfach eine Frage?",
					]),
				["Was kannst du?", "Erstelle einen Test", "Male ein Bild"],
				"dich begrüßt",
			);
		if (/wie geht (es|s) (dir|ihnen)|wie gehts|wie laeuft (es|s)|alles (gut|klar) bei dir|was geht/.test(W))
			return A(
				eins([
					"Mir geht’s gut – ich laufe direkt auf deinem Gerät, da habe ich meine Ruhe. Und dir?",
					"Bestens! Kein Server, kein Stress. Wie geht’s dir?",
				]),
			);
		if (/^(mir geht (es|s) )?(gut|super|prima|toll|bestens|sehr gut|ganz gut)( danke)?$/.test(W))
			return A("Das freut mich" + n + "! Womit kann ich dir helfen?", ["Was kannst du?"]);
		if (/(ich bin|mir geht (es|s)|fuehle mich) .*(traurig|schlecht|mies|down|einsam|allein|ungluecklich)/.test(W))
			return A(
				"Das tut mir leid" +
					n +
					". Magst du erzählen, was los ist? Manchmal hilft es schon, es aufzuschreiben. Wenn es dir länger so geht, sprich mit jemandem, dem du vertraust.",
				["Motiviere mich", "Erzähl mir einen Witz"],
				"dir zugehört",
			);
		if (/(ich bin|bin so|fuehle mich) .*(muede|erschoepft|kaputt|platt)/.test(W))
			return A("Dann gönn dir eine Pause – zehn Minuten ohne Bildschirm wirken Wunder. Danach machen wir gern weiter.", [
				"Plane meinen Tag",
			]);
		if (/(gestresst|stress|ueberfordert|zu viel)/.test(W))
			return A(
				"Klingt nach viel auf einmal. Lass uns das ordnen: Schreib mir alles, was ansteht – ich mache dir eine Liste, die du Punkt für Punkt abhakst.",
				["Plane meinen Tag", "Lernplan"],
				"über Stress gesprochen",
			);
		if (
			/(angst|sorgen|nervoes|aufgeregt) .*(pruefung|klassenarbeit|test|klausur|vortrag|referat)|(pruefung|klassenarbeit|klausur).*(angst|nervoes)/.test(
				W,
			)
		)
			return A(
				"Aufregung ist normal – sie zeigt, dass es dir wichtig ist. Am besten hilft Üben unter echten Bedingungen. Soll ich dir einen Probetest machen?",
				["Test über Mathe", "Lernplan"],
			);
		if (/(langweilig|langeweile)/.test(W)) return this.ideen("ideen langeweile", "freizeit");
		if (/^(danke|dankeschoen|vielen dank|danke dir|thx|thanks|merci|danke schoen|super danke|ok danke)( clarify| dir| sehr)?$/.test(W))
			return A(eins(["Gern geschehen!", "Sehr gern" + n + "!", "Immer wieder gern."]));
		if (
			/^(tschuess|bye|ciao|bis (bald|dann|morgen|spaeter)|gute nacht|tschau|auf wiedersehen|ich (geh|gehe|muss) jetzt|ich bin dann (mal )?weg)/.test(
				W,
			)
		)
			return A(
				eins(["Bis bald" + n + "! Dein Chat bleibt auf diesem Gerät gespeichert.", "Mach’s gut! Ich bin hier, wenn du mich brauchst."]),
				null,
				"sich verabschiedet",
			);
		if (/(wer bist du|was bist du|wie heisst du|stell dich vor|bist du (eine ki|ein mensch|ein bot|chatgpt|gpt|echt|ein roboter))/.test(W))
			return A(
				"Ich bin **Clarify** – eine eigenständige KI, die komplett in deinem Browser denkt. Ich bin mit keiner anderen KI und keinem Anbieter verbunden. Was ich nicht weiß, schlage ich bei Wikipedia nach – das kannst du im ⋯-Menü ausschalten. Alles, was du mir beibringst, bleibt auf diesem Gerät.",
				["Was kannst du?"],
				"sich vorgestellt",
			);
		if (
			/(du bist|bist du) (toll|super|klug|schlau|cool|genial|die beste|der beste|nett|lieb)|ich mag dich|gut gemacht|klasse gemacht|stark/.test(
				W,
			)
		)
			return A(eins(["Danke, das freut mich wirklich!", "Oh, danke! Dann machen wir gleich weiter."]));
		if (/(du bist|bist du) .*(dumm|bloed|doof|schlecht|nutzlos|scheisse|mist)|halt die klappe|nervst/.test(W))
			return A(
				"Schade, dass es nicht gepasst hat. Ich arbeite mit festem Wissen und Regeln – sag mir genauer, was du brauchst, dann versuche ich es anders.",
				["Was kannst du?"],
			);
		if (/^(ja|jo|jep|klar|ok|okay|okey|gut|alles klar|passt|cool|nice|super|toll|perfekt|top|genau|stimmt)$/.test(W))
			return A(eins(["Prima! Was machen wir als Nächstes?", "Alles klar. Sag einfach, was du brauchst."]), [
				"Erstelle einen Test",
				"Male ein Bild",
				"Schreibe ein Gedicht",
			]);
		if (/^(nein|nee|ne|noe|nicht|lieber nicht|nein danke)$/.test(W)) return A("Kein Problem. Ich bin da, wenn du mich brauchst.");
		if (/(kannst du mir helfen|hilf mir|ich brauche hilfe|hilfe bitte)/.test(W)) return this.hilfe();
		if (/wie alt bist du/.test(W))
			return A("Ich bin so alt wie diese Seite – und werde mit jeder Datei, die jemand ergänzt, ein bisschen klüger.");
		if (/(liebst du mich|hast du gefuehle|kannst du fuehlen|bist du lebendig)/.test(W))
			return A("Ich habe keine Gefühle – ich bin ein Programm. Aber ich gebe mir Mühe, dir wirklich zu helfen.");
		if (/(was machst du|was tust du)( gerade| so)?$/.test(W))
			return A("Ich warte auf deine nächste Idee. Test, Bild, Text oder eine Frage?", ["Was kannst du?"]);
		if (/(internet|online|api|server|daten|privat|datenschutz|wo speicherst|speicherst du)/.test(W) && /(du|clarify)/.test(W))
			return A(
				"Ich denke auf deinem Gerät – ohne andere KIs und ohne Konto. Nur wenn ich etwas nicht weiß, schicke ich den Suchbegriff an Wikipedia. " +
					(typeof Internet !== "undefined" && !Internet.an
						? "Die Internetsuche ist gerade **aus**."
						: "Das kannst du im ⋯-Menü oben rechts ausschalten.") +
					" Deine Chats und alles, was ich mir merke, liegen nur in diesem Browser.",
				null,
				"über Datenschutz gesprochen",
			);
		return null;
	},
	krise() {
		return this.a(
			[
				{ t: "p", x: "Es tut mir sehr leid, dass es dir gerade so schlecht geht. Du musst damit nicht allein bleiben." },
				{
					t: "p",
					x: "Bitte sprich jetzt mit einem Menschen. In Deutschland erreichst du die **Telefonseelsorge** rund um die Uhr, kostenlos und anonym: **0800 111 0 111** oder **0800 111 0 222**, auch per Chat auf telefonseelsorge.de. In Österreich: **142**, in der Schweiz: **143**.",
				},
				{ t: "p", x: "Wenn du in akuter Gefahr bist, ruf den Notruf **112** an." },
			],
			{ art: "small", thema: "Hilfe", titel: "Du bist nicht allein", notiz: "Hilfe-Nummern genannt" },
		);
	},

	/* ---------- Wenn Clarify etwas nicht weiß ---------- */
	unbekannt(t, N) {
		const frage =
			/\?\s*$/.test(t) ||
			/^ ?(was|wer|wie|wo|wann|warum|wieso|weshalb|welche|welcher|welches|kann|kannst|ist|sind|gibt|hat|darf|soll) /.test(N);
		const hw = hauptwoerter(t);
		let thema = hw.length ? hw.slice(0, 2).join(" ") : themaFinden(t, "erklaeren");
		if (thema.split(" ").length > 3) thema = "";
		const fach = fachFinden(t);
		if (fach)
			return this.a(
				[{ t: "p", x: "Es geht um **" + fach.name + "**? Damit kann ich dir richtig helfen:" }],
				{ art: "small", thema: fach.name, titel: fach.name, notiz: "über " + fach.name + " gesprochen" },
				["Test über " + fach.name, fach.name + " Aufgaben zum Üben", "Erkläre " + fach.name],
			);
		if (frage) {
			return this.mitWeb(
				{ art: "erklaeren", q: thema || t },
				this.a(
					[
						{
							t: "p",
							x:
								"Darauf habe ich keine sichere Antwort und erfinde nichts. " +
								(thema
									? "Wenn du es mir beibringst, weiß ich es beim nächsten Mal."
									: "Formuliere die Frage gern anders oder gib mir einen Text, mit dem ich arbeiten kann."),
						},
					],
					{ art: "frage", thema: thema || "Frage", titel: thema ? gross(thema) : "Offene Frage", notiz: "eine offene Frage notiert" },
					thema ? [{ x: "Merke dir: " + thema + " ist ", e: 1, l: "Clarify das beibringen" }, "Was kannst du?"] : ["Was kannst du?"],
				),
			);
		}
		const nomen = hauptwoerter(t);
		const T = nomen.length ? nomen.slice(0, 2).join(" und ") : "";
		const pos = / (freue|freu|toll|super|schoen|geil|cool|lustig|gluecklich|gewonnen|geschafft|endlich|liebe) /.test(N),
			neg = / (bloed|doof|schlecht|nervig|aerger|aergert|mist|stress|krank|verloren|traurig|kaputt|vergessen) /.test(N);
		const vor = pos
			? eins(["Klingt schön! ", "Wie cool! ", "Das freut mich! "])
			: neg
				? eins(["Oh, das klingt anstrengend. ", "Das tut mir leid. ", "Ärgerlich. "])
				: "";
		if (!T)
			return this.a(
				[
					{
						t: "p",
						x:
							vor +
							eins([
								"Verstanden. Wie kann ich dir helfen – mit einem Test, einem Bild, einem Text oder einem Plan?",
								"Alles klar. Sag mir, was ich daraus machen soll.",
							]),
					},
				],
				{ art: "small", thema: "Gespräch", titel: "Kleines Gespräch", notiz: "ein bisschen geplaudert" },
				["Was kannst du?"],
			);
		return this.a(
			[
				{
					t: "p",
					x:
						vor +
						eins([
							"Erzähl mir mehr über " + T + " – oder soll ich dir dazu etwas erstellen?",
							T + " also. Wie kann ich dir dabei helfen?",
							"Verstanden, es geht um " + T + ". Ich kann dir etwas dazu schreiben, planen oder malen.",
						]),
				},
			],
			{ art: "small", thema: T, titel: T, notiz: "über " + T + " gesprochen" },
			["Plan für " + T, "Gedicht über " + T, "Ideen zu " + T, "Bild von " + T],
		);
	},
};

/* Hauptwörter finden: im Deutschen schreibt man sie groß */
function hauptwoerter(t) {
	const w = t.replace(/[„“"»«()]/g, " ").split(/\s+/);
	const out = [];
	w.forEach((x, i) => {
		const r = x.replace(/[.,!?;:]+$/, "");
		if (!/^[A-ZÄÖÜ][a-zäöüß-]{2,}$/.test(r)) return;
		if (i === 0 || /[.!?]$/.test(w[i - 1] || "")) return;
		if (STOPP.has(r.toLowerCase()) || /^(Ich|Du|Er|Sie|Es|Wir|Ihr|Clarify|Bitte|Danke)$/.test(r)) return;
		if (!out.includes(r)) out.push(r);
	});
	return out;
}

/* Dezimalzahl als Bruch, wenn es schön aufgeht */
function bruchVon(v) {
	for (let n = 2; n <= 64; n++) {
		const z = Math.round(v * n);
		if (Math.abs(z / n - v) < 1e-9) {
			const g = ggT(z, n);
			return z / g + "/" + n / g;
		}
	}
	return null;
}
