/* =========================================================
   Clarify – Werkzeuge
   Hier entstehen Tests, Aufgaben, Bilder, Texte, Pläne,
   Rechnungen und Zusammenfassungen – alles lokal.
   ========================================================= */

/* ---------- Hilfen ---------- */
function hashText(s) {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function zufall(seed) {
	let a = seed >>> 0;
	return function () {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
const R = {
	r: Math.random,
	int(a, b) {
		return a + Math.floor(this.r() * (b - a + 1));
	},
	pick(l) {
		return l[Math.floor(this.r() * l.length)];
	},
	mix(l) {
		const c = l.slice();
		for (let i = c.length - 1; i > 0; i--) {
			const j = Math.floor(this.r() * (i + 1));
			[c[i], c[j]] = [c[j], c[i]];
		}
		return c;
	},
};
function ggT(a, b) {
	a = Math.abs(a);
	b = Math.abs(b);
	while (b) {
		[a, b] = [b, a % b];
	}
	return a || 1;
}
function zahl(n) {
	if (!isFinite(n)) return String(n);
	const r = Math.round(n * 1e10) / 1e10;
	return r.toLocaleString("de-DE", { maximumFractionDigits: 10 });
}
function gross(s) {
	return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/* =========================================================
   Rechnen: ein kleiner, sicherer Rechner (kein eval)
   ========================================================= */
const Rechner = {
	vorbereiten(t) {
		let s = " " + t.toLowerCase() + " ";
		s = s
			.replace(/(\d),(\d)/g, "$1.$2")
			.replace(/×|·/g, "*")
			.replace(/÷|:/g, "/")
			.replace(/−|–/g, "-")
			.replace(/²/g, "^2")
			.replace(/³/g, "^3")
			.replace(/geteilt durch|dividiert durch|geteilt|durch/g, "/")
			.replace(/multipliziert mit|\bmal\b/g, "*")
			.replace(/\bplus\b|\bund\b/g, "+")
			.replace(/\bminus\b|\bweniger\b/g, "-")
			.replace(/(?:quadrat)?wurzel (?:aus|von)|(?:quadrat)?wurzel/g, "√")
			.replace(/zum quadrat|quadrat/g, "^2")
			.replace(/hoch/g, "^")
			.replace(/(\d+(?:\.\d+)?)\s*%\s*(?:von|aus)\s*(\d+(?:\.\d+)?)/g, "($1/100*$2)")
			.replace(/fakultät von (\d+)|(\d+)\s*fakultät/g, (m, a, b) => (a || b) + "!")
			.replace(
				/was ist|was sind|was ergibt|berechne|rechne|ausrechnen|wie viel ist|wieviel ist|wie viel sind|ergibt|ist gleich|bitte|mir|kannst du|\?|ca\.|=\s*$/g,
				" ",
			);
		return s.trim();
	},
	sieht_aus_wie_rechnung(t) {
		const s = this.vorbereiten(t);
		if (!/\d/.test(s)) return false;
		if (!/[+\-*/^√!%()]|sin|cos|tan|log|ln/.test(s.replace(/^-/, ""))) return false;
		const rest = s.replace(/sqrt|sin|cos|tan|log|ln|abs|pi|π|x|e|\d|[\s+\-*/^√!%().=]/g, "");
		return rest.length <= 2;
	},
	tokens(s) {
		const out = [];
		let i = 0;
		while (i < s.length) {
			const c = s[i];
			if (/\s/.test(c)) {
				i++;
				continue;
			}
			if (/[\d.]/.test(c)) {
				let j = i;
				while (j < s.length && /[\d.]/.test(s[j])) j++;
				out.push({ t: "n", v: parseFloat(s.slice(i, j)) });
				i = j;
				continue;
			}
			if (/[a-zπ]/.test(c)) {
				let j = i;
				while (j < s.length && /[a-zπ]/.test(s[j])) j++;
				out.push({ t: "w", v: s.slice(i, j) });
				i = j;
				continue;
			}
			if ("+-*/^()!%√".includes(c)) {
				out.push({ t: "o", v: c });
				i++;
				continue;
			}
			throw new Error("Zeichen „" + c + "“ verstehe ich nicht");
		}
		return out;
	},
	rechne(src, x) {
		const tk = this.tokens(src);
		let p = 0;
		const peek = () => tk[p],
			nimm = () => tk[p++];
		const ist = (v) => tk[p] && tk[p].t === "o" && tk[p].v === v;
		const F = {
			sqrt: Math.sqrt,
			wurzel: Math.sqrt,
			abs: Math.abs,
			ln: Math.log,
			log: Math.log10,
			lg: Math.log10,
			sin: (d) => Math.sin((d * Math.PI) / 180),
			cos: (d) => Math.cos((d * Math.PI) / 180),
			tan: (d) => Math.tan((d * Math.PI) / 180),
			runde: Math.round,
			round: Math.round,
		};
		const fak = (n) => {
			if (n < 0 || n % 1) throw new Error("Fakultät nur für ganze Zahlen");
			let r = 1;
			for (let i = 2; i <= n; i++) r *= i;
			return r;
		};
		const ausdruck = () => {
			let v = term();
			while (ist("+") || ist("-")) {
				const o = nimm().v,
					w = term();
				v = o === "+" ? v + w : v - w;
			}
			return v;
		};
		const term = () => {
			let v = faktor();
			for (;;) {
				if (ist("*")) {
					nimm();
					v *= faktor();
				} else if (ist("/")) {
					nimm();
					const w = faktor();
					if (w === 0) throw new Error("Durch null kann man nicht teilen");
					v /= w;
				} else if (peek() && (peek().t === "n" || peek().t === "w" || ist("(") || ist("√"))) {
					v *= faktor();
				} else break;
			}
			return v;
		};
		const faktor = () => {
			if (ist("-")) {
				nimm();
				return -faktor();
			}
			if (ist("+")) {
				nimm();
				return faktor();
			}
			return potenz();
		};
		const potenz = () => {
			let b = nachher();
			if (ist("^")) {
				nimm();
				const e = faktor();
				b = Math.pow(b, e);
			}
			return b;
		};
		const nachher = () => {
			let v = basis();
			for (;;) {
				if (ist("!")) {
					nimm();
					v = fak(v);
				} else if (ist("%")) {
					nimm();
					v = v / 100;
				} else break;
			}
			return v;
		};
		const basis = () => {
			const k = nimm();
			if (!k) throw new Error("Da fehlt noch etwas");
			if (k.t === "n") return k.v;
			if (k.t === "o" && k.v === "(") {
				const v = ausdruck();
				if (ist(")")) nimm();
				return v;
			}
			if (k.t === "o" && k.v === "√") return Math.sqrt(nachher());
			if (k.t === "w") {
				if (k.v === "pi" || k.v === "π") return Math.PI;
				if (k.v === "e") return Math.E;
				if (k.v === "x") {
					if (x === undefined) throw new Error("x");
					return x;
				}
				if (F[k.v]) {
					const v = ist("(")
						? (nimm(),
							(() => {
								const r = ausdruck();
								if (ist(")")) nimm();
								return r;
							})())
						: nachher();
					return F[k.v](v);
				}
				throw new Error("„" + k.v + "“ kenne ich in Rechnungen nicht");
			}
			throw new Error("Die Rechnung ist unvollständig");
		};
		const v = ausdruck();
		if (p < tk.length) throw new Error("Die Rechnung ist nicht ganz eindeutig");
		return v;
	},
	gleichung(t) {
		let s = this.vorbereiten(t.replace(/löse|loese|die gleichung|gleichung|nach x|auflösen|bestimme x|finde x|:/gi, " "));
		const teile = s.split("=");
		if (teile.length !== 2) return null;
		const f = (x) => this.rechne(teile[0], x) - this.rechne(teile[1], x);
		const f0 = f(0),
			f1 = f(1),
			f2 = f(2),
			f3 = f(3);
		const a = (f2 - 2 * f1 + f0) / 2,
			b = f1 - f0 - a,
			c = f0;
		if (Math.abs(a * 9 + b * 3 + c - f3) > 1e-7)
			return { fehler: "Ich löse lineare und quadratische Gleichungen. Diese ist mir zu kompliziert." };
		if (Math.abs(a) < 1e-12) {
			if (Math.abs(b) < 1e-12)
				return { fehler: Math.abs(c) < 1e-12 ? "Diese Gleichung stimmt für jedes x." : "Diese Gleichung hat keine Lösung." };
			const x = -c / b;
			return {
				x: [x],
				art: "linear",
				weg: [
					"Alles mit x auf eine Seite, Zahlen auf die andere.",
					"Die Gleichung lässt sich schreiben als " + zahl(b) + "·x " + (c < 0 ? "− " + zahl(-c) : "+ " + zahl(c)) + " = 0.",
					"Teilen durch " + zahl(b) + " ergibt x = " + zahl(x) + ".",
				],
			};
		}
		const D = b * b - 4 * a * c;
		const weg = [
			"Umgeformt: " +
				zahl(a) +
				"x² " +
				(b < 0 ? "− " + zahl(-b) : "+ " + zahl(b)) +
				"x " +
				(c < 0 ? "− " + zahl(-c) : "+ " + zahl(c)) +
				" = 0",
			"Diskriminante: b² − 4ac = " + zahl(D),
		];
		if (D < -1e-12) return { x: [], art: "quadratisch", weg: weg.concat("Die Diskriminante ist negativ – es gibt keine reelle Lösung.") };
		if (Math.abs(D) < 1e-12)
			return { x: [-b / (2 * a)], art: "quadratisch", weg: weg.concat("Genau eine Lösung: x = −b / 2a = " + zahl(-b / (2 * a))) };
		const x1 = (-b + Math.sqrt(D)) / (2 * a),
			x2 = (-b - Math.sqrt(D)) / (2 * a);
		return { x: [x1, x2], art: "quadratisch", weg: weg.concat("Mit der Mitternachtsformel: x = (−b ± √D) / 2a") };
	},
};

/* ---------- Einheiten umrechnen ---------- */
const EINHEITEN = {
	laenge: {
		m: 1,
		meter: 1,
		km: 1000,
		kilometer: 1000,
		cm: 0.01,
		zentimeter: 0.01,
		mm: 0.001,
		millimeter: 0.001,
		dm: 0.1,
		mi: 1609.344,
		meile: 1609.344,
		meilen: 1609.344,
		ft: 0.3048,
		fuß: 0.3048,
		fuss: 0.3048,
		zoll: 0.0254,
		inch: 0.0254,
		yard: 0.9144,
	},
	masse: { g: 1, gramm: 1, kg: 1000, kilo: 1000, kilogramm: 1000, mg: 0.001, t: 1e6, tonne: 1e6, tonnen: 1e6, lb: 453.592, pfund: 500 },
	zeit: {
		s: 1,
		sek: 1,
		sekunde: 1,
		sekunden: 1,
		min: 60,
		minute: 60,
		minuten: 60,
		h: 3600,
		std: 3600,
		stunde: 3600,
		stunden: 3600,
		tag: 86400,
		tage: 86400,
		tagen: 86400,
		woche: 604800,
		wochen: 604800,
		jahr: 31536000,
		jahre: 31536000,
		jahren: 31536000,
	},
	volumen: { l: 1, liter: 1, ml: 0.001, milliliter: 0.001, cl: 0.01, dl: 0.1, m3: 1000, "m³": 1000, kubikmeter: 1000 },
	daten: { byte: 1, kb: 1e3, kilobyte: 1e3, mb: 1e6, megabyte: 1e6, gb: 1e9, gigabyte: 1e9, tb: 1e12, terabyte: 1e12 },
	tempo: { "km/h": 1 / 3.6, kmh: 1 / 3.6, "m/s": 1, mph: 0.44704 },
};
const TEMP = { c: "C", "°c": "C", celsius: "C", grad: "C", f: "F", "°f": "F", fahrenheit: "F", k: "K", kelvin: "K" };
function umrechnen(t) {
	const m = t
		.toLowerCase()
		.replace(/(\d),(\d)/g, "$1.$2")
		.match(/(-?\d+(?:\.\d+)?)\s*([a-zäöüß°³\/0-9]+)\s+(?:in|zu|nach|to|sind wie viel|=)\s+([a-zäöüß°³\/0-9]+)/);
	if (!m) return null;
	const v = parseFloat(m[1]),
		a = m[2],
		b = m[3];
	if (TEMP[a] && TEMP[b]) {
		const vonC = { C: (x) => x, F: (x) => ((x - 32) * 5) / 9, K: (x) => x - 273.15 }[TEMP[a]](v);
		const erg = { C: (x) => x, F: (x) => (x * 9) / 5 + 32, K: (x) => x + 273.15 }[TEMP[b]](vonC);
		const n = { C: "°C", F: "°F", K: "K" };
		return { text: zahl(v) + " " + n[TEMP[a]] + " sind " + zahl(Math.round(erg * 100) / 100) + " " + n[TEMP[b]] + "." };
	}
	for (const g in EINHEITEN) {
		const E = EINHEITEN[g];
		if (E[a] !== undefined && E[b] !== undefined) {
			const erg = (v * E[a]) / E[b];
			return {
				text: zahl(v) + " " + m[2] + " sind " + zahl(Math.round(erg * 1e6) / 1e6) + " " + m[3] + ".",
				hinweis: a === "pfund" || b === "pfund" ? "Ich rechne mit dem deutschen Pfund (500 g). Das englische „lb“ sind 453,6 g." : null,
			};
		}
	}
	return null;
}

/* =========================================================
   Text verstehen: Zusammenfassen und Schlüsselwörter
   ========================================================= */
const STOPP = new Set(
	"der die das den dem des ein eine einer eines einem einen und oder aber doch denn sondern als wie wenn weil dass ob zu zum zur im in ins am an auf aus bei mit nach von vom vor über unter um für gegen ohne durch bis seit ist sind war waren wird werden wurde wurden hat haben hatte hatten sein seine seiner ihr ihre ihren ihm ihn sie er es wir ihr ich du man sich nicht kein keine auch noch nur schon sehr so dann da dort hier mein meine meinen meinem meiner dein deine deinen deinem deiner unser unsere was wer wo wie welche welcher welches dies diese dieser dieses diesem jener alle allem allen alles viel viele mehr kann können konnte muss müssen soll sollen will wollen mich mir dich dir uns euch etwa etwas immer wieder zwischen also sowie bzw beim heute gibt gab mal man nun ja nein bitte the a an and or of to in is are was were be on for with as by at it this that from".split(
		" ",
	),
);
function saetze(text) {
	return (text.replace(/\s+/g, " ").match(/[^.!?]+[.!?]+["“”»]?|[^.!?]+$/g) || []).map((s) => s.trim()).filter((s) => s.length > 2);
}
function woerter(text) {
	return text.toLowerCase().match(/[a-zäöüß0-9-]{2,}/g) || [];
}
function schluesselwoerter(text, n) {
	const H = {},
		Gross = {};
	const roh = text.match(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß-]+/g) || [];
	roh.forEach((w, i) => {
		const k = w.toLowerCase();
		if (STOPP.has(k) || k.length < 3) return;
		H[k] = (H[k] || 0) + 1;
		if (/^[A-ZÄÖÜ]/.test(w)) {
			Gross[k] = w;
		}
	});
	const liste = Object.keys(H).map((k) => ({ k, w: Gross[k] || k, s: H[k] * (Gross[k] ? 1.6 : 1) * Math.min(1.3, 0.7 + k.length / 16) }));
	liste.sort((a, b) => b.s - a.s);
	return liste.slice(0, n || 6);
}
function zusammenfassen(text) {
	const S = saetze(text);
	const kw = schluesselwoerter(text, 12);
	const gew = {};
	kw.forEach((k) => (gew[k.k] = k.s));
	const bewert = S.map((s, i) => {
		const w = woerter(s);
		let sc = 0;
		w.forEach((x) => (sc += gew[x] || 0));
		return { s, i, sc: (sc / Math.sqrt(w.length + 1)) * (i === 0 ? 1.6 : 1) };
	});
	const n = S.length <= 3 ? 1 : S.length <= 8 ? 2 : Math.min(5, Math.round(S.length * 0.25));
	const top = bewert
		.slice()
		.sort((a, b) => b.sc - a.sc)
		.slice(0, n)
		.sort((a, b) => a.i - b.i);
	const wz = woerter(text).length;
	const kurzText = top.map((t) => t.s.toLowerCase()).join(" ");
	const zweit = kw.slice(1).find((k) => kurzText.includes(k.k));
	const titel = kw.length ? [gross(kw[0].w)].concat(zweit ? [gross(zweit.w)] : []) : [];
	return {
		titel: titel.length ? (titel.length > 1 ? titel.slice(0, -1).join(", ") + " und " + titel[titel.length - 1] : titel[0]) : "Dein Text",
		kurz: top.map((t) => t.s),
		stich: kw.slice(0, 6).map((k) => gross(k.w)),
		woerter: wz,
		saetze: S.length,
		lesezeit: Math.max(1, Math.round(wz / 200)),
	};
}

/* =========================================================
   Tests
   ========================================================= */
const FAECHER = [
	{ id: "bruch", name: "Bruchrechnung", w: ["bruch", "brüche", "bruchrechnung", "bruchrechnen", "brueche"] },
	{ id: "prozent", name: "Prozentrechnung", w: ["prozent", "prozentrechnung", "prozentrechnen"] },
	{ id: "gleichung", name: "Gleichungen", w: ["gleichung", "gleichungen", "algebra", "terme", "term"] },
	{
		id: "einmaleins",
		name: "Einmaleins",
		w: ["einmaleins", "1x1", "kleines einmaleins", "malnehmen", "multiplikation", "multiplizieren", "malrechnen", "mal"],
	},
	{ id: "plus", name: "Plusrechnen", w: ["plus", "addition", "addieren", "plusrechnen"] },
	{ id: "minus", name: "Minusrechnen", w: ["minus", "subtraktion", "subtrahieren", "minusrechnen"] },
	{ id: "geteilt", name: "Geteiltrechnen", w: ["geteilt", "division", "dividieren", "teilen", "geteiltrechnen"] },
	{ id: "geometrie", name: "Geometrie", w: ["geometrie", "fläche", "flächen", "umfang", "rechteck", "dreieck", "flächeninhalt"] },
	{ id: "potenz", name: "Potenzen und Wurzeln", w: ["potenz", "potenzen", "wurzel", "wurzeln", "quadratzahlen"] },
	{ id: "textaufgaben", name: "Textaufgaben", w: ["textaufgabe", "textaufgaben", "sachaufgaben", "sachaufgabe"] },
	{
		id: "mathe",
		name: "Mathe",
		w: [
			"mathe",
			"mathearbeit",
			"matheklausur",
			"mathetest",
			"mathematik",
			"rechnen",
			"kopfrechnen",
			"rechenaufgaben",
			"matheaufgaben",
			"rechnungen",
		],
	},
	{ id: "englisch", name: "Englisch-Vokabeln", w: ["englisch", "english", "vokabeln", "vokabel", "vokabeltest"] },
	{
		id: "hauptstaedte",
		name: "Hauptstädte",
		w: ["hauptstadt", "hauptstädte", "geografie", "geographie", "erdkunde", "länder", "europa", "welt"],
	},
	{ id: "elemente", name: "Chemische Elemente", w: ["elemente", "element", "periodensystem", "elementsymbole"] },
	{ id: "biologie", name: "Biologie", w: ["biologie", "bio", "zelle", "körper", "pflanzen", "tiere", "mensch", "photosynthese"] },
	{ id: "geschichte", name: "Geschichte", w: ["geschichte", "history", "mittelalter", "weltkrieg", "römer", "revolution", "ddr"] },
	{ id: "physik", name: "Physik", w: ["physik", "strom", "kraft", "energie", "licht", "magnet"] },
	{ id: "chemie", name: "Chemie", w: ["chemie", "säure", "säuren", "atome", "atom", "stoffe"] },
	{ id: "deutsch", name: "Deutsch", w: ["deutsch", "grammatik", "wortarten", "rechtschreibung", "zeitformen", "satzglieder"] },
	{ id: "informatik", name: "Informatik", w: ["informatik", "computer", "internet", "programmieren", "it", "digital"] },
	{
		id: "weltall",
		name: "Weltall",
		w: ["weltall", "planeten", "planet", "sonnensystem", "astronomie", "all", "universum", "sterne", "mond"],
	},
	{ id: "allgemeinwissen", name: "Allgemeinwissen", w: ["allgemeinwissen", "allgemein", "wissen", "quiz", "gemischt", "alles"] },
];
const MATHE_IDS = [
	"bruch",
	"prozent",
	"gleichung",
	"einmaleins",
	"plus",
	"minus",
	"geteilt",
	"geometrie",
	"potenz",
	"textaufgaben",
	"mathe",
];

/* Eine Rechenaufgabe erzeugen: {q, a, e} (a als Text, prüfbar) */
function rechenaufgabe(art, stufe) {
	const s = stufe || 2;
	const g = [0, 20, 100, 1000][s];
	switch (art) {
		case "plus": {
			const a = R.int(2, g),
				b = R.int(2, g);
			return { q: a + " + " + b, a: String(a + b) };
		}
		case "minus": {
			const a = R.int(5, g),
				b = R.int(1, a);
			return { q: a + " − " + b, a: String(a - b) };
		}
		case "einmaleins": {
			const m = s === 3 ? 20 : 10;
			const a = R.int(2, m),
				b = R.int(2, s === 1 ? 5 : 10);
			return { q: a + " · " + b, a: String(a * b) };
		}
		case "geteilt": {
			const b = R.int(2, s === 3 ? 15 : 10),
				e = R.int(2, s === 1 ? 5 : 12);
			return { q: b * e + " : " + b, a: String(e) };
		}
		case "bruch": {
			const n1 = R.int(2, s === 1 ? 6 : 10),
				n2 = s === 1 ? n1 : R.int(2, 10);
			const z1 = R.int(1, n1 - 1),
				z2 = R.int(1, n2 - 1);
			const op = s === 1 ? "+" : R.pick(["+", "−", "·"]);
			let z, n;
			if (op === "+") {
				z = z1 * n2 + z2 * n1;
				n = n1 * n2;
			} else if (op === "−") {
				z = z1 * n2 - z2 * n1;
				n = n1 * n2;
			} else {
				z = z1 * z2;
				n = n1 * n2;
			}
			const t = ggT(z, n);
			z /= t;
			n /= t;
			return { q: z1 + "/" + n1 + " " + op + " " + z2 + "/" + n2, a: n === 1 ? String(z) : z + "/" + n, e: "Ergebnis gekürzt angeben." };
		}
		case "prozent": {
			const p = R.pick(s === 1 ? [10, 25, 50] : [5, 10, 15, 20, 25, 30, 40, 50, 75]);
			const G = R.pick([40, 60, 80, 120, 150, 200, 240, 300, 400, 500, 800]);
			if (R.r() < 0.6 || s === 1) return { q: p + " % von " + G, a: zahl((G * p) / 100) };
			const W = (G * p) / 100;
			return { q: "Wie viel Prozent sind " + zahl(W) + " von " + G + "?", a: String(p), e: "Antwort in Prozent." };
		}
		case "gleichung": {
			const x = R.int(-5, 12),
				a = R.int(2, s === 3 ? 9 : 6);
			let b = R.int(-10, 15);
			if (b === 0) b = R.int(1, 9);
			const term = (k, z) => (k === 1 ? "x" : k + "x") + (z ? (z < 0 ? " − " + -z : " + " + z) : "");
			const zz = (v) => (v < 0 ? "−" + -v : String(v));
			if (s === 3 && R.r() < 0.5) {
				const c = R.int(1, a - 1);
				const d = a * x + b - c * x;
				return { q: term(a, b) + " = " + (d ? term(c, d) : term(c, 0)), a: String(x), e: "Löse nach x auf.", x: 1 };
			}
			return { q: term(a, b) + " = " + zz(a * x + b), a: String(x), e: "Löse nach x auf.", x: 1 };
		}
		case "geometrie": {
			const a = R.int(2, s === 1 ? 10 : 25),
				b = R.int(2, s === 1 ? 10 : 25);
			const k = R.pick(["fr", "ur", "fq", "fd"]);
			if (k === "fr") return { q: "Fläche eines Rechtecks mit a = " + a + " cm und b = " + b + " cm (in cm²)", a: String(a * b) };
			if (k === "ur") return { q: "Umfang eines Rechtecks mit a = " + a + " cm und b = " + b + " cm (in cm)", a: String(2 * (a + b)) };
			if (k === "fq") return { q: "Fläche eines Quadrats mit der Seite " + a + " m (in m²)", a: String(a * a) };
			const h = b % 2 ? b + 1 : b;
			return { q: "Fläche eines Dreiecks mit g = " + a + " cm und h = " + h + " cm (in cm²)", a: zahl((a * h) / 2) };
		}
		case "potenz": {
			if (R.r() < 0.5) {
				const b = R.int(2, s === 1 ? 10 : 20);
				return { q: "√" + b * b, a: String(b) };
			}
			const b = R.int(2, s === 3 ? 12 : 9),
				e = R.int(2, s === 1 ? 2 : 3);
			return { q: b + (e === 2 ? "²" : "³"), a: String(Math.pow(b, e)) };
		}
		case "textaufgaben":
			return textaufgabe(s);
		default:
			return rechenaufgabe(
				R.pick(
					s === 1
						? ["plus", "minus", "einmaleins", "geteilt"]
						: ["plus", "minus", "einmaleins", "geteilt", "bruch", "prozent", "gleichung"],
				),
				s,
			);
	}
}
function textaufgabe(s) {
	const n = R.pick(["Lena", "Tom", "Aylin", "Jonas", "Mia", "Ben", "Sofia", "Emil", "Lara", "Noah"]);
	const typ = R.int(0, 4);
	if (typ === 0) {
		const p = R.int(2, 9),
			k = R.int(2, s === 1 ? 5 : 12);
		return { q: n + " kauft " + k + " Hefte zu je " + p + " €. Wie viel kostet das zusammen (in €)?", a: String(p * k) };
	}
	if (typ === 1) {
		const a = R.int(20, s === 3 ? 400 : 100),
			b = R.int(5, a - 5);
		return { q: n + " hat " + a + " Sticker und verschenkt " + b + ". Wie viele bleiben übrig?", a: String(a - b) };
	}
	if (typ === 2) {
		const k = R.int(2, 8),
			je = R.int(3, 12);
		return { q: k * je + " Äpfel werden gerecht auf " + k + " Kinder verteilt. Wie viele bekommt jedes Kind?", a: String(je) };
	}
	if (typ === 3) {
		const v = R.pick([40, 50, 60, 80, 100]),
			t = R.int(2, 5);
		return { q: "Ein Zug fährt " + t + " Stunden lang mit " + v + " km/h. Wie viele Kilometer legt er zurück?", a: String(v * t) };
	}
	const p = R.pick([10, 20, 25, 50]),
		G = R.pick([40, 60, 80, 120, 200]);
	return {
		q: "Eine Jacke kostet " + G + " €. Im Sale gibt es " + p + " % Rabatt. Was kostet sie jetzt (in €)?",
		a: zahl(G - (G * p) / 100),
	};
}

/* Multiple-Choice aus einer Rechenaufgabe */
function rechenMC(art, stufe) {
	const t = rechenaufgabe(art, stufe);
	const falsch = new Set();
	const istBruch = t.a.includes("/");
	let schutz = 0;
	while (falsch.size < 3 && schutz++ < 50) {
		let f;
		if (istBruch) {
			const [z, n] = t.a.split("/").map(Number);
			f = R.pick([
				z + R.int(1, 3) + "/" + n,
				z + "/" + (n + R.int(1, 4)),
				Math.max(1, z - 1) + "/" + n,
				n + "/" + z,
				z * 2 + "/" + (n + 1),
			]);
		} else {
			const v = parseFloat(t.a.replace(/\./g, "").replace(",", "."));
			const d = R.pick([1, 2, 3, 5, 10, -1, -2, -3, -10]);
			f = zahl(v + (Math.abs(v) < 10 ? d : Math.round(d * Math.max(1, Math.abs(v) / 20))));
		}
		const wert = (x) => {
			const p = String(x).split("/");
			return p.length === 2 ? Number(p[0]) / Number(p[1]) : parseFloat(String(x).replace(/\./g, "").replace(",", "."));
		};
		if (f !== t.a && Math.abs(wert(f) - wert(t.a)) > 1e-9 && !/\/0$/.test(f)) falsch.add(f);
	}
	const frage = t.x ? "Löse: " + t.q + "   x = ?" : /[?(]/.test(t.q) ? t.q : t.q + " = ?";
	return { q: frage, a: t.a, f: [...falsch], e: t.e ? t.e + " Lösung: " + t.a : "Lösung: " + t.a };
}

function fachFinden(text) {
	const n = " " + text.toLowerCase() + " ";
	let best = null,
		bs = 0;
	for (const f of FAECHER) {
		for (const w of f.w) {
			const re = new RegExp("(^|[^a-zäöüß])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-zäöüß]|$)");
			if (re.test(n) && w.length > bs) {
				best = f;
				bs = w.length;
			}
		}
	}
	if (best) return best;
	/* zusammengesetzte Wörter wie "Englischarbeit" oder "Biotest" */
	const woe = n.match(/[a-zäöüß]{6,}/g) || [];
	for (const f of FAECHER) {
		for (const w of f.w) {
			if (
				w.length >= 4 &&
				!/^(mal|all|alles|welt|kraft|licht|test)$/.test(w) &&
				woe.some(
					(x) =>
						x.startsWith(w) &&
						/(arbeit|test|klausur|prüfung|pruefung|unterricht|stunde|aufgaben|hausaufgaben|vokabeln|lehrer|lehrerin|buch|heft)$/.test(x),
				)
			)
				return f;
		}
	}
	return null;
}

/* Test erzeugen. Rückgabe {titel, fragen:[{q,o:[...],a:index,e}], fach} */
function testErstellen(fachId, anzahl, stufe) {
	const n = Math.max(1, Math.min(anzahl || 5, 30));
	const fragen = [];
	const mcAus = (q, a, f, e) => {
		const o = R.mix([a].concat(f.slice(0, 3)));
		return { q, o, a: o.indexOf(a), e };
	};
	if (MATHE_IDS.includes(fachId)) {
		for (let i = 0; i < n; i++) {
			const t = rechenMC(fachId, stufe);
			fragen.push(mcAus(t.q, t.a, t.f, t.e));
		}
	} else if (fachId === "englisch") {
		R.mix(VOKABELN)
			.slice(0, n)
			.forEach(([de, en]) => {
				if (R.r() < 0.5) {
					const f = R.mix(VOKABELN.filter((v) => v[1] !== en))
						.slice(0, 3)
						.map((v) => v[1]);
					fragen.push(mcAus("Was heißt „" + de + "“ auf Englisch?", en, f));
				} else {
					const f = R.mix(VOKABELN.filter((v) => v[0] !== de))
						.slice(0, 3)
						.map((v) => v[0]);
					fragen.push(mcAus("Was bedeutet „" + en + "“?", de, f));
				}
			});
	} else if (fachId === "hauptstaedte") {
		R.mix(LAENDER)
			.slice(0, n)
			.forEach(([l, h]) => {
				const f = R.mix(LAENDER.filter((x) => x[1] !== h))
					.slice(0, 3)
					.map((x) => x[1]);
				fragen.push(mcAus("Was ist die Hauptstadt von " + l + "?", h, f));
			});
	} else if (fachId === "elemente") {
		R.mix(ELEMENTE)
			.slice(0, n)
			.forEach(([e, s]) => {
				if (R.r() < 0.5) {
					const f = R.mix(ELEMENTE.filter((x) => x[1] !== s))
						.slice(0, 3)
						.map((x) => x[1]);
					fragen.push(mcAus("Welches Symbol hat " + e + "?", s, f));
				} else {
					const f = R.mix(ELEMENTE.filter((x) => x[0] !== e))
						.slice(0, 3)
						.map((x) => x[0]);
					fragen.push(mcAus("Welches Element hat das Symbol „" + s + "“?", e, f));
				}
			});
	} else {
		let pool;
		if (fachId === "allgemeinwissen") {
			pool = [];
			for (const k in KATALOG) pool = pool.concat(KATALOG[k].fragen);
		} else pool = (KATALOG[fachId] || KATALOG.allgemeinwissen).fragen;
		R.mix(pool)
			.slice(0, n)
			.forEach((f) => fragen.push(mcAus(f.q, f.a, f.f, f.e)));
	}
	return fragen;
}

/* Lückentest aus einem eigenen Text */
function testAusText(text, anzahl) {
	const S = saetze(text).filter((s) => s.split(" ").length >= 5);
	const kw = schluesselwoerter(text, 30)
		.map((k) => k.w)
		.filter((w) => w.length > 3);
	const fragen = [];
	const benutzt = new Set();
	for (const s of R.mix(S)) {
		if (fragen.length >= (anzahl || 5)) break;
		const treffer = kw.find((w) => !benutzt.has(w) && new RegExp("(^|[^A-Za-zÄÖÜäöüß])" + w + "([^A-Za-zÄÖÜäöüß]|$)").test(s));
		if (!treffer) continue;
		benutzt.add(treffer);
		const falsch = R.mix(kw.filter((w) => w !== treffer)).slice(0, 3);
		while (falsch.length < 3) falsch.push(R.pick(["Energie", "Wasser", "Zeit", "Menschen", "System", "Licht"]));
		const o = R.mix([treffer].concat(falsch));
		fragen.push({
			q: "Welches Wort fehlt? „" + s.replace(new RegExp("(^|[^A-Za-zÄÖÜäöüß])" + treffer + "(?=[^A-Za-zÄÖÜäöüß]|$)"), "$1_____") + "“",
			o,
			a: o.indexOf(treffer),
			e: "Im Text steht: „" + s + "“",
		});
	}
	return fragen;
}

/* Eigener Test aus Zeilen "Frage? Antwort" */
function testAusZeilen(text) {
	const paare = [];
	text.split(/\n+/).forEach((z) => {
		const m = z.match(/^\s*(?:\d+[.)]\s*)?(.+?\?)\s*[-–:=>]*\s*(.+)$/);
		if (m && m[2].trim()) paare.push([m[1].trim(), m[2].trim()]);
	});
	if (paare.length < 2) return null;
	return paare.map(([q, a]) => {
		const andere = R.mix(paare.filter((p) => p[1] !== a).map((p) => p[1])).slice(0, 3);
		if (andere.length < 2) return { q, o: [], a: -1, frei: a };
		const o = R.mix([a].concat(andere));
		return { q, o, a: o.indexOf(a) };
	});
}

/* =========================================================
   Arbeitsblatt (Aufgaben mit Eingabefeld)
   ========================================================= */
function aufgabenErstellen(fachId, anzahl, stufe) {
	const n = Math.max(1, Math.min(anzahl || 8, 40));
	const items = [];
	if (MATHE_IDS.includes(fachId)) {
		for (let i = 0; i < n; i++) {
			const t = rechenaufgabe(fachId, stufe);
			items.push({ q: t.x ? t.q + "   →   x =" : /[?(]/.test(t.q) ? t.q : t.q + " =", a: t.a });
		}
	} else if (fachId === "englisch") {
		R.mix(VOKABELN)
			.slice(0, n)
			.forEach(([de, en]) =>
				items.push(R.r() < 0.5 ? { q: "„" + de + "“ auf Englisch:", a: en } : { q: "„" + en + "“ auf Deutsch:", a: de }),
			);
	} else if (fachId === "hauptstaedte") {
		R.mix(LAENDER)
			.slice(0, n)
			.forEach(([l, h]) => items.push({ q: "Hauptstadt von " + l + ":", a: h }));
	} else if (fachId === "elemente") {
		R.mix(ELEMENTE)
			.slice(0, n)
			.forEach(([e, s]) => items.push({ q: "Symbol von " + e + ":", a: s }));
	} else {
		let pool;
		if (KATALOG[fachId]) pool = KATALOG[fachId].fragen;
		else {
			pool = [];
			for (const k in KATALOG) pool = pool.concat(KATALOG[k].fragen);
		}
		R.mix(pool)
			.slice(0, n)
			.forEach((f) => items.push({ q: f.q, a: f.a }));
	}
	return items;
}
function antwortPruefen(eingabe, soll) {
	const norm = (s) =>
		String(s)
			.toLowerCase()
			.replace(/^(der|die|das|the|a|an|to)\s+/, "")
			.replace(/[„“"'.,!?()€%°]|cm²|m²|cm|km|\s+/g, " ")
			.replace(/\s+/g, " ")
			.trim();
	const e = norm(eingabe),
		s = norm(soll);
	if (!e) return false;
	if (e === s) return true;
	const zahlVon = (t) => {
		t = String(t)
			.replace(/\s/g, "")
			.replace(/€|%|cm²|m²|cm|km/g, "");
		if (/^-?\d+\/\d+$/.test(t)) {
			const [a, b] = t.split("/").map(Number);
			return a / b;
		}
		t = t.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
		return /^-?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : NaN;
	};
	const ze = zahlVon(eingabe),
		zs = zahlVon(soll);
	if (!isNaN(ze) && !isNaN(zs)) return Math.abs(ze - zs) < 1e-6;
	if (s.length > 4 && levenshtein(e, s) <= (s.length > 8 ? 2 : 1)) return true;
	if (s.length > 6 && e.length >= 4 && s.includes(e)) return true;
	return false;
}
function levenshtein(a, b) {
	if (a === b) return 0;
	if (!a.length) return b.length;
	if (!b.length) return a.length;
	let v = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 0; i < a.length; i++) {
		const n = [i + 1];
		for (let j = 0; j < b.length; j++) n[j + 1] = Math.min(v[j + 1] + 1, n[j] + 1, v[j] + (a[i] === b[j] ? 0 : 1));
		v = n;
	}
	return v[b.length];
}

/* =========================================================
   Pläne und Checklisten
   ========================================================= */
const PLAENE = [
	{
		w: ["tag", "tagesplan", "heute", "morgen"],
		t: "Tagesplan",
		p: [
			"07:00 Aufstehen, Wasser trinken, kurz bewegen",
			"07:30 Frühstück",
			"08:00 Wichtigste Aufgabe des Tages zuerst",
			"10:00 Kurze Pause – 10 Minuten raus",
			"10:15 Zweite Aufgabe",
			"12:30 Mittagessen",
			"13:30 Kleinere Aufgaben und Nachrichten erledigen",
			"16:00 Sport oder Spaziergang",
			"18:30 Abendessen",
			"20:00 Freizeit, Bildschirm langsam weglegen",
			"22:30 Schlafen",
		],
	},
	{
		w: ["woche", "wochenplan"],
		t: "Wochenplan",
		p: [
			"Montag: Ziele für die Woche aufschreiben",
			"Dienstag: Größte Aufgabe anfangen",
			"Mittwoch: Zwischenstand prüfen",
			"Donnerstag: Liegengebliebenes erledigen",
			"Freitag: Abschluss und kurzer Rückblick",
			"Samstag: Haushalt und Einkauf",
			"Sonntag: Erholen und die neue Woche planen",
		],
	},
	{
		w: ["lernen", "lernplan", "prüfung", "klassenarbeit", "klausur", "abitur", "test"],
		t: "Lernplan",
		p: [
			"Stoff sammeln: Hefte, Bücher, Arbeitsblätter",
			"Themen in kleine Abschnitte teilen",
			"Tag 1: Grundlagen wiederholen",
			"Tag 2: Übungsaufgaben rechnen",
			"Tag 3: Schwierige Themen gezielt üben",
			"Tag 4: Probetest mit Clarify machen",
			"Tag 5: Fehler wiederholen",
			"Am Abend davor: nur noch kurz überfliegen und früh schlafen",
		],
	},
	{
		w: ["umzug", "umziehen"],
		t: "Umzug",
		p: [
			"Neue Adresse und Termin festlegen",
			"Helfer oder Umzugsfirma organisieren",
			"Kartons besorgen",
			"Aussortieren und verkaufen",
			"Nachsendeauftrag bei der Post einrichten",
			"Strom, Internet und Versicherungen ummelden",
			"Zimmer für Zimmer packen und beschriften",
			"Wohnung übergeben, Zählerstände notieren",
			"Innerhalb von 2 Wochen beim Bürgeramt anmelden",
		],
	},
	{
		w: ["party", "feier", "geburtstag"],
		t: "Party",
		p: [
			"Datum und Ort festlegen",
			"Gästeliste schreiben",
			"Einladungen verschicken",
			"Essen und Getränke planen",
			"Deko und Musik vorbereiten",
			"Einkaufen",
			"Raum am Vortag vorbereiten",
			"Am Tag: entspannen und feiern",
		],
	},
	{
		w: ["reise", "urlaub", "packliste", "koffer", "packen"],
		t: "Packliste",
		p: [
			"Ausweis oder Reisepass",
			"Tickets und Buchungen",
			"Ladekabel und Powerbank",
			"Kleidung für jeden Tag",
			"Waschzeug und Zahnbürste",
			"Medikamente",
			"Sonnencreme",
			"Bargeld und Karte",
			"Kopfhörer",
			"Snacks für unterwegs",
		],
	},
	{
		w: ["putzen", "haushalt", "aufräumen", "sauber"],
		t: "Putzplan",
		p: [
			"Lüften",
			"Oberflächen abstauben",
			"Küche: Arbeitsflächen und Herd",
			"Bad: Waschbecken, WC, Spiegel",
			"Staubsaugen",
			"Böden wischen",
			"Müll rausbringen",
			"Bettwäsche wechseln",
		],
	},
	{
		w: ["einkauf", "einkaufen", "einkaufsliste", "supermarkt"],
		t: "Einkaufsliste",
		p: ["Obst", "Gemüse", "Brot", "Milch oder Haferdrink", "Eier", "Nudeln oder Reis", "Käse", "Getränke", "Spülmittel"],
	},
	{
		w: ["bewerbung", "bewerben", "job"],
		t: "Bewerbung",
		p: [
			"Stellen suchen und auswählen",
			"Lebenslauf aktualisieren",
			"Anschreiben für die Stelle schreiben",
			"Zeugnisse als PDF bereitlegen",
			"Unterlagen prüfen lassen",
			"Bewerbung abschicken",
			"Nach 2 Wochen freundlich nachfragen",
			"Für das Gespräch üben",
		],
	},
	{
		w: ["referat", "präsentation", "vortrag"],
		t: "Referat vorbereiten",
		p: [
			"Thema genau verstehen",
			"Informationen sammeln",
			"Gliederung erstellen",
			"Folien oder Plakat gestalten",
			"Karteikarten schreiben",
			"Zweimal laut üben – mit Uhr",
			"Fragen der Zuhörer vorab überlegen",
		],
	},
];
function planErstellen(text, thema) {
	const t = text.toLowerCase();
	const p = PLAENE.find((p) => p.w.some((w) => new RegExp("(^|[^a-zäöüß])" + w).test(t)));
	if (p) return { titel: p.t, punkte: p.p.slice() };
	const T = thema || "Dein Vorhaben";
	return {
		titel: gross(T),
		punkte: [
			"Ziel klar aufschreiben: Was soll bei „" + T + "“ am Ende herauskommen?",
			"Alles sammeln, was dafür nötig ist",
			"In kleine Schritte zerlegen",
			"Für jeden Schritt einen Termin festlegen",
			"Mit dem kleinsten Schritt sofort anfangen",
			"Zwischendurch prüfen und anpassen",
			"Abschluss feiern",
		],
	};
}

/* =========================================================
   Texte schreiben
   ========================================================= */
const TEXTE = {
	gedicht(T) {
		const paare = R.mix([
			["Wenn ich an " + T + " denke, wird es still,", "weil mein Herz dann nichts mehr will."],
			["Das Licht fällt leise auf " + T + ",", "als ob die Welt nur kurz verweilt."],
			["Ich trag " + T + " wie einen warmen Stein,", "in meiner Tasche, groß und klein."],
			["Die Stunden ziehen, der Wind wird mild,", "" + gross(T) + " malt sich in jedes Bild."],
			["Und fragt mich jemand, was mich hält,", "dann sag ich: " + T + " in dieser Welt."],
			["Ein Funke, der im Dunkeln glimmt –", "" + gross(T) + ", das mir die Angst nimmt."],
			["Am Morgen, wenn der Nebel weicht,", "hat " + T + " mich ganz sanft erreicht."],
			["Ich zähle Sterne, eins, zwei, drei,", "" + gross(T) + " ist immer mit dabei."],
		]);
		return [paare[0].concat(paare[1]), paare[2].concat(paare[3])];
	},
	haiku(T) {
		return [
			R.pick(["Stiller Morgen hier", "Wind über dem Feld", "Leises Regenlicht", "Abend am Fenster"]),
			R.pick(["und " + T + " atmet langsam", "ich denke an " + T, gross(T) + " im Herzen"]),
			R.pick(["der Tag beginnt neu", "alles wird ganz weit", "ein Blatt fällt zu Boden", "der Himmel bleibt still"]),
		];
	},
	geschichte(T) {
		const held = R.pick(["Mila", "Jonte", "Frieda", "Karim", "Oskar", "Leni", "Yusuf", "Ida"]);
		const ort = R.pick([
			"einem kleinen Dorf am Meer",
			"einer Stadt voller Brücken",
			"einem Haus am Waldrand",
			"einer Station auf dem Mond",
			"einem alten Leuchtturm",
		]);
		const freund = R.pick([
			"einem sprechenden Raben",
			"der Nachbarin Frau Holm",
			"einem kleinen Roboter namens Bit",
			"ihrem besten Freund",
			"einem müden Straßenhund",
		]);
		return {
			titel: gross(T) + " – eine kurze Geschichte",
			abs: [
				"In " + ort + " lebte " + held + ". Alle im Ort wussten: Wenn es um " + T + " ging, war " + held + " nicht zu bremsen.",
				"Eines Morgens war alles anders. Über Nacht schien " +
					T +
					" spurlos verschwunden zu sein, und niemand konnte sagen, warum. Die Leute flüsterten, manche zuckten nur mit den Schultern.",
				held +
					" wollte das nicht hinnehmen. Zusammen mit " +
					freund +
					" folgte " +
					held +
					" kleinen Hinweisen: einem Zettel unter der Tür, Spuren im Sand, einem Licht, das nachts immer an derselben Stelle flackerte.",
				"Am Ende stellte sich heraus, dass " +
					T +
					" nie wirklich weg gewesen war. Es hatte sich nur verändert – und man musste genauer hinschauen, um es wiederzufinden.",
				"Seit diesem Tag erzählt man sich im Ort die Geschichte von " +
					held +
					". Und jeder weiß: Manchmal findet man das Wichtigste erst, wenn man aufhört, es an der alten Stelle zu suchen.",
			],
		};
	},
	maerchen(T) {
		const g = TEXTE.geschichte(T);
		g.titel = "Das Märchen von " + T;
		g.abs[0] = "Es war einmal, vor langer, langer Zeit, " + g.abs[0].charAt(0).toLowerCase() + g.abs[0].slice(1);
		g.abs[g.abs.length - 1] += " Und wenn sie nicht gestorben sind, dann leben sie noch heute.";
		return g;
	},
};
const BRIEFE = [
	{
		w: ["krank", "krankmeldung", "krankheit"],
		t: "Krankmeldung",
		b: (T) => [
			"Betreff: Krankmeldung",
			"Sehr geehrte Damen und Herren,",
			"leider bin ich heute erkrankt und kann deshalb nicht " +
				(T ? "zu " + T : "zur Arbeit bzw. zum Unterricht") +
				" kommen. Ich melde mich, sobald ich wieder gesund bin. Eine ärztliche Bescheinigung reiche ich bei Bedarf nach.",
			"Vielen Dank für Ihr Verständnis.",
			"Mit freundlichen Grüßen",
			"[Dein Name]",
		],
	},
	{
		w: ["entschuldigung", "entschuldigen", "sorry", "verspätung"],
		t: "Entschuldigung",
		b: (T) => [
			"Betreff: Entschuldigung" + (T ? " – " + T : ""),
			"Hallo,",
			"es tut mir wirklich leid" +
				(T ? " wegen " + T : "") +
				". Das war nicht in Ordnung, und ich verstehe, wenn du enttäuscht bist. Ich möchte es wiedergutmachen und würde mich freuen, wenn wir kurz darüber sprechen könnten.",
			"Viele Grüße",
			"[Dein Name]",
		],
	},
	{
		w: ["bewerbung", "bewerben", "anschreiben", "stelle", "ausbildung", "praktikum"],
		t: "Bewerbung",
		b: (T) => [
			"Betreff: Bewerbung " + (T ? "als " + T : "um die ausgeschriebene Stelle"),
			"Sehr geehrte Damen und Herren,",
			"mit großem Interesse habe ich Ihre Ausschreibung gelesen und bewerbe mich hiermit " +
				(T ? "als " + T : "bei Ihnen") +
				". Ich arbeite zuverlässig, lerne schnell und bringe viel Motivation mit.",
			"In meiner bisherigen Erfahrung habe ich gelernt, Aufgaben strukturiert anzugehen und im Team gute Lösungen zu finden. Gern würde ich Sie in einem persönlichen Gespräch davon überzeugen.",
			"Über eine Einladung freue ich mich sehr.",
			"Mit freundlichen Grüßen",
			"[Dein Name]",
		],
	},
	{
		w: ["dank", "danke", "bedanken", "dankeschön"],
		t: "Dankeschön",
		b: (T) => [
			"Betreff: Danke!",
			"Liebe/r [Name],",
			"ich wollte dir einfach Danke sagen" +
				(T ? " – für " + T : "") +
				". Das hat mir wirklich viel bedeutet und den Tag ein Stück heller gemacht.",
			"Herzliche Grüße",
			"[Dein Name]",
		],
	},
	{
		w: ["einladung", "einladen", "eingeladen"],
		t: "Einladung",
		b: (T) =>
			["Betreff: Einladung" + (T ? " – " + gross(T) : ""), "Hallo zusammen,", "ich möchte euch herzlich einladen!"].concat(
				T ? ["Anlass: " + gross(T)] : [],
				[
					"Wann: [Datum, Uhrzeit]",
					"Wo: [Ort]",
					"Bitte gebt mir bis [Datum] Bescheid, ob ihr kommt. Ich freue mich auf euch!",
					"Liebe Grüße",
					"[Dein Name]",
				],
			),
	},
	{
		w: ["kündigung", "kündigen"],
		t: "Kündigung",
		b: (T) => [
			"Betreff: Kündigung " + (T ? "– " + T : "meines Vertrags"),
			"Sehr geehrte Damen und Herren,",
			"hiermit kündige ich " + (T ? T : "meinen Vertrag") + " fristgerecht zum nächstmöglichen Zeitpunkt.",
			"Bitte bestätigen Sie mir den Eingang dieser Kündigung und das Vertragsende schriftlich.",
			"Mit freundlichen Grüßen",
			"[Dein Name], [Kundennummer]",
		],
	},
	{
		w: ["beschwerde", "beschweren", "reklamation"],
		t: "Beschwerde",
		b: (T) => [
			"Betreff: Beschwerde" + (T ? " – " + T : ""),
			"Sehr geehrte Damen und Herren,",
			"leider bin ich mit " + (T ? T : "Ihrer Leistung") + " nicht zufrieden. [Kurz beschreiben, was passiert ist.]",
			"Ich bitte Sie, das Problem bis [Datum] zu lösen, zum Beispiel durch Reparatur, Ersatz oder Erstattung.",
			"Mit freundlichen Grüßen",
			"[Dein Name]",
		],
	},
	{
		w: ["anfrage", "frage", "informationen", "termin"],
		t: "Anfrage",
		b: (T) => [
			"Betreff: Anfrage" + (T ? " zu " + T : ""),
			"Sehr geehrte Damen und Herren,",
			"ich interessiere mich für " +
				(T ? T : "Ihr Angebot") +
				" und hätte dazu einige Fragen. Könnten Sie mir bitte weitere Informationen zusenden oder einen Termin für ein kurzes Gespräch vorschlagen?",
			"Vielen Dank im Voraus.",
			"Mit freundlichen Grüßen",
			"[Dein Name]",
		],
	},
];

/* =========================================================
   Bilder malen (SVG, alles selbst gezeichnet)
   ========================================================= */
const FARBWOERTER = {
	rot: "#e63b2e",
	blau: "#2a6df4",
	grün: "#2fa65a",
	gruen: "#2fa65a",
	gelb: "#ffcf33",
	orange: "#ff8a1f",
	lila: "#8a4fd8",
	violett: "#8a4fd8",
	pink: "#ff5fa2",
	rosa: "#ff9ec4",
	türkis: "#18c4c4",
	tuerkis: "#18c4c4",
	gold: "#e6b422",
	schwarz: "#151515",
	weiß: "#f5f5f5",
	weiss: "#f5f5f5",
	grau: "#8a8f98",
	braun: "#8b5a2b",
	silber: "#c0c6cf",
};
const BILDTEILE = {
	nacht: ["nacht", "sterne", "sternenhimmel", "mond", "dunkel", "mitternacht", "mondschein"],
	abend: ["sonnenuntergang", "abend", "abends", "dämmerung", "sunset", "abendrot", "abendsonne"],
	morgen: ["sonnenaufgang", "morgen", "morgens", "sunrise", "früh"],
	berge: ["berg", "berge", "gebirge", "alpen", "gipfel", "mountain", "mountains"],
	meer: ["meer", "see", "ozean", "strand", "wasser", "küste", "fluss", "wellen", "ocean", "bucht"],
	wald: ["wald", "bäume", "baum", "tannen", "forest", "tanne"],
	wiese: ["wiese", "blumen", "blume", "feld", "garten", "frühling", "gras"],
	wueste: ["wüste", "dünen", "sand", "kaktus", "kakteen", "sahara"],
	stadt: ["stadt", "skyline", "hochhäuser", "city", "gebäude", "häuser", "new york", "metropole"],
	winter: ["schnee", "winter", "eis", "verschneit", "schneemann", "weihnachten"],
	regen: ["regen", "regnet", "gewitter", "sturm", "regentag"],
	all: [
		"weltall",
		"weltraum",
		"planet",
		"planeten",
		"galaxie",
		"universum",
		"all",
		"kosmos",
		"rakete",
		"astronaut",
		"space",
		"saturn",
		"mars",
	],
	abstrakt: [
		"abstrakt",
		"kunst",
		"muster",
		"formen",
		"geometrisch",
		"bauhaus",
		"kreise",
		"modern",
		"minimal",
		"hintergrund",
		"wallpaper",
		"hintergrundbild",
	],
	haus: ["haus", "hütte", "häuschen", "zuhause"],
	boot: ["boot", "schiff", "segelboot", "segel"],
	voegel: ["vögel", "vogel", "möwen"],
	regenbogen: ["regenbogen"],
	ballon: ["ballon", "heißluftballon", "luftballon"],
	leuchtturm: ["leuchtturm"],
	palme: ["palme", "palmen", "insel", "karibik", "tropen"],
	katze: ["katze", "kater", "kätzchen", "cat"],
	herz: ["herz", "liebe", "valentinstag"],
	nebel: ["nebel", "neblig", "mystisch"],
};
function bildMerkmale(prompt) {
	const t = " " + prompt.toLowerCase() + " ";
	const m = {};
	for (const k in BILDTEILE) m[k] = BILDTEILE[k].some((w) => new RegExp("[^a-zäöüß]" + w + "[a-zäöüß]{0,2}[^a-zäöüß]").test(t));
	m.farbe = null;
	for (const f in FARBWOERTER)
		if (new RegExp("[^a-zäöüß]" + f).test(t)) {
			m.farbe = FARBWOERTER[f];
			break;
		}
	if (/insel|strand|küste|bucht|karibik/.test(t)) m.meer = true;
	m.erkannt = Object.keys(BILDTEILE).some((k) => m[k]);
	return m;
}
function mischen(a, b, t) {
	const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
	const A = h(a),
		B = h(b);
	return (
		"#" +
		A.map((v, i) =>
			Math.round(v + (B[i] - v) * t)
				.toString(16)
				.padStart(2, "0"),
		).join("")
	);
}
function bildMalen(prompt, seed) {
	const W = 1200,
		H = 800;
	const rnd = zufall(hashText(prompt) + seed * 7919);
	const r = (a, b) => a + rnd() * (b - a),
		ri = (a, b) => Math.floor(r(a, b + 1)),
		pk = (l) => l[Math.floor(rnd() * l.length)];
	const m = bildMerkmale(prompt);
	let defs = "",
		s = "";
	const grad = (id, stops, x2, y2) => {
		defs +=
			'<linearGradient id="' +
			id +
			'" x1="0" y1="0" x2="' +
			(x2 || 0) +
			'" y2="' +
			(y2 === undefined ? 1 : y2) +
			'">' +
			stops.map((c, i) => '<stop offset="' + i / (stops.length - 1) + '" stop-color="' + c + '"/>').join("") +
			"</linearGradient>";
	};
	const tint = (c) => (m.farbe ? mischen(c, m.farbe, 0.35) : c);

	/* Abstrakte Kunst */
	if (m.abstrakt || (!m.erkannt && !m.all)) {
		const basis = m.farbe || pk(["#ff4a1c", "#2a6df4", "#ffcf33", "#18a36b", "#e63b7a", "#111111"]);
		const pal = [
			basis,
			mischen(basis, "#ffffff", 0.55),
			mischen(basis, "#000000", 0.45),
			pk(["#ffcf33", "#f4efe6", "#111111", "#2a6df4"]),
			"#f4efe6",
		];
		const bg = pk([pal[4], "#111111", pal[1]]);
		s += '<rect width="1200" height="800" fill="' + bg + '"/>';
		const stil = ri(0, 2);
		if (stil === 0) {
			const n = ri(4, 6),
				z = ri(3, 4),
				cw = W / n,
				ch = H / z;
			for (let i = 0; i < n; i++)
				for (let j = 0; j < z; j++) {
					const x = i * cw,
						y = j * ch,
						c = pk(pal),
						f = ri(0, 4);
					if (f === 0) s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + c + '"/>';
					else if (f === 1)
						s += '<circle cx="' + (x + cw / 2) + '" cy="' + (y + ch / 2) + '" r="' + Math.min(cw, ch) * 0.42 + '" fill="' + c + '"/>';
					else if (f === 2) {
						const k = ri(0, 3),
							cx = x + (k % 2) * cw,
							cy = y + (k > 1 ? ch : 0);
						s +=
							'<path d="M' +
							cx +
							" " +
							cy +
							" m" +
							(k % 2 ? -cw : cw) +
							" 0 A" +
							cw +
							" " +
							ch +
							" 0 0 " +
							(k === 0 || k === 3 ? 1 : 0) +
							" " +
							cx +
							" " +
							(cy + (k > 1 ? -ch : ch)) +
							" L" +
							cx +
							" " +
							cy +
							'Z" fill="' +
							c +
							'"/>';
					} else if (f === 3)
						s +=
							'<path d="M' + x + " " + (y + ch) + "L" + (x + cw / 2) + " " + y + "L" + (x + cw) + " " + (y + ch) + 'Z" fill="' + c + '"/>';
				}
		} else if (stil === 1) {
			for (let i = 0; i < 14; i++) {
				const y = r(-100, H + 100);
				s +=
					'<path d="M-50 ' +
					y +
					" C 300 " +
					(y + r(-300, 300)) +
					", 800 " +
					(y + r(-300, 300)) +
					", 1250 " +
					(y + r(-200, 200)) +
					'" stroke="' +
					pk(pal.slice(0, 4)) +
					'" stroke-width="' +
					r(10, 70) +
					'" fill="none" stroke-linecap="round" opacity="' +
					r(0.6, 1) +
					'"/>';
			}
		} else {
			for (let i = 0; i < 9; i++) {
				s +=
					'<circle cx="' +
					r(100, 1100) +
					'" cy="' +
					r(100, 700) +
					'" r="' +
					r(60, 280) +
					'" fill="' +
					pk(pal.slice(0, 4)) +
					'" opacity="' +
					r(0.55, 0.95) +
					'"/>';
			}
			s +=
				'<rect x="' +
				r(100, 600) +
				'" y="' +
				r(80, 400) +
				'" width="' +
				r(80, 300) +
				'" height="' +
				r(80, 300) +
				'" fill="' +
				pal[2] +
				'"/>';
		}
		return {
			svg:
				'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><defs>' + defs + "</defs>" + s + "</svg>",
			m,
		};
	}

	/* Weltall */
	if (m.all) {
		defs +=
			'<radialGradient id="neb" cx="0.3" cy="0.4" r="0.7"><stop offset="0" stop-color="' +
			(m.farbe || "#5a2d91") +
			'" stop-opacity="0.75"/><stop offset="1" stop-color="#050714" stop-opacity="0"/></radialGradient>';
		defs +=
			'<radialGradient id="neb2" cx="0.8" cy="0.75" r="0.6"><stop offset="0" stop-color="#1f6fb2" stop-opacity="0.6"/><stop offset="1" stop-color="#050714" stop-opacity="0"/></radialGradient>';
		s +=
			'<rect width="1200" height="800" fill="#050714"/><rect width="1200" height="800" fill="url(#neb)"/><rect width="1200" height="800" fill="url(#neb2)"/>';
		for (let i = 0; i < 260; i++)
			s += '<circle cx="' + r(0, W) + '" cy="' + r(0, H) + '" r="' + r(0.4, 2.1) + '" fill="#fff" opacity="' + r(0.3, 1) + '"/>';
		const px = r(650, 900),
			py = r(250, 450),
			pr = r(120, 190),
			pc = m.farbe || pk(["#e0894b", "#d9b36c", "#4f8fd6", "#c4533a"]);
		defs +=
			'<radialGradient id="pl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="' +
			mischen(pc, "#ffffff", 0.35) +
			'"/><stop offset="0.6" stop-color="' +
			pc +
			'"/><stop offset="1" stop-color="' +
			mischen(pc, "#000000", 0.75) +
			'"/></radialGradient>';
		defs += '<clipPath id="pc"><circle cx="' + px + '" cy="' + py + '" r="' + pr + '"/></clipPath>';
		const ring = rnd() < 0.6 || /saturn|ring/.test(prompt.toLowerCase());
		if (ring)
			s +=
				'<ellipse cx="' +
				px +
				'" cy="' +
				py +
				'" rx="' +
				pr * 1.9 +
				'" ry="' +
				pr * 0.42 +
				'" fill="none" stroke="#e8d7b0" stroke-width="' +
				pr * 0.16 +
				'" opacity="0.55" transform="rotate(-14 ' +
				px +
				" " +
				py +
				')"/>';
		s += '<circle cx="' + px + '" cy="' + py + '" r="' + pr + '" fill="url(#pl)"/>';
		s += '<g clip-path="url(#pc)" opacity="0.25">';
		for (let i = 0; i < 6; i++) {
			const y = py - pr + r(0, 2 * pr);
			s +=
				'<rect x="' +
				(px - pr) +
				'" y="' +
				y +
				'" width="' +
				2 * pr +
				'" height="' +
				r(6, 22) +
				'" fill="' +
				mischen(pc, "#ffffff", 0.5) +
				'"/>';
		}
		s += "</g>";
		if (ring)
			s +=
				'<path d="M' +
				(px - pr * 1.9) +
				" " +
				py +
				" A" +
				pr * 1.9 +
				" " +
				pr * 0.42 +
				" 0 0 0 " +
				(px + pr * 1.9) +
				" " +
				py +
				'" fill="none" stroke="#e8d7b0" stroke-width="' +
				pr * 0.16 +
				'" opacity="0.8" transform="rotate(-14 ' +
				px +
				" " +
				py +
				')"/>';
		const mx = r(150, 400),
			my = r(120, 300),
			mr = r(30, 60);
		s +=
			'<circle cx="' +
			mx +
			'" cy="' +
			my +
			'" r="' +
			mr +
			'" fill="#bfc3cc"/><circle cx="' +
			(mx + mr * 0.3) +
			'" cy="' +
			(my - mr * 0.2) +
			'" r="' +
			mr * 0.25 +
			'" fill="#9aa0ab"/><circle cx="' +
			(mx - mr * 0.35) +
			'" cy="' +
			(my + mr * 0.3) +
			'" r="' +
			mr * 0.18 +
			'" fill="#9aa0ab"/>';
		if (/rakete|astronaut|raumschiff/.test(prompt.toLowerCase()) || rnd() < 0.35) {
			const rx = r(200, 450),
				ry = r(480, 640);
			s +=
				'<g transform="translate(' +
				rx +
				" " +
				ry +
				') rotate(-35)"><path d="M0 -70 C 22 -40 22 20 16 40 L -16 40 C -22 20 -22 -40 0 -70Z" fill="#f3f3f3"/><circle cy="-15" r="10" fill="#2a6df4" stroke="#c9ccd3" stroke-width="4"/><path d="M-16 20 L-34 50 L-16 42Z M16 20 L34 50 L16 42Z" fill="#ff4a1c"/><path d="M-10 42 Q0 95 10 42Z" fill="#ffcf33"/><path d="M-5 42 Q0 70 5 42Z" fill="#ff8a1f"/></g>';
		}
		return {
			svg:
				'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><defs>' + defs + "</defs>" + s + "</svg>",
			m,
		};
	}

	/* Landschaft */
	const zeit = m.nacht ? "nacht" : m.abend ? "abend" : m.morgen ? "morgen" : m.regen ? "regen" : "tag";
	const P = {
		tag: {
			h: ["#3d8ef0", "#9fcdfb", "#dff0ff"],
			sonne: "#ffd94a",
			berg: ["#7f9fc2", "#5e7fa6", "#3f6186"],
			boden: ["#7cc463", "#4f9a45"],
			wasser: ["#4aa3e8", "#1f5f9e"],
			baum: "#2f6b3a",
		},
		abend: {
			h: ["#241a4a", "#a33d6b", "#ff7a3d", "#ffc56b"],
			sonne: "#ffe7a0",
			berg: ["#8a4a7a", "#5a2f60", "#331d45"],
			boden: ["#3d2a4a", "#231832"],
			wasser: ["#c75a5e", "#3a2148"],
			baum: "#1d1328",
		},
		morgen: {
			h: ["#6aa6e8", "#f2b8a0", "#ffe2b8"],
			sonne: "#fff1b0",
			berg: ["#b0a8c8", "#8a86ad", "#5f6390"],
			boden: ["#8bbf6a", "#5c9150"],
			wasser: ["#8dbbe6", "#4a77a8"],
			baum: "#2f5a3a",
		},
		nacht: {
			h: ["#04061a", "#0e1a45", "#22346e"],
			sonne: "#f6f2dd",
			berg: ["#2a3566", "#1c2550", "#121838"],
			boden: ["#162042", "#0c1430"],
			wasser: ["#1b2b5e", "#070c24"],
			baum: "#0a1026",
		},
		regen: {
			h: ["#5d6772", "#8b949e", "#b6bdc4"],
			sonne: "#e8e8e8",
			berg: ["#6f7a85", "#56616c", "#3e4852"],
			boden: ["#5f7d56", "#3f5a3c"],
			wasser: ["#6c7f90", "#3d4c5a"],
			baum: "#2f4430",
		},
	}[zeit];
	if (m.winter) {
		P.boden = ["#f2f6fb", "#d4dfeb"];
		P.baum = zeit === "nacht" ? "#0e1a33" : "#24483a";
	}
	if (m.wueste) {
		P.boden = zeit === "nacht" ? ["#3a2f4a", "#231c33"] : ["#f0c070", "#d9984a"];
	}
	grad("himmel", P.h.map(tint));
	s += '<rect width="1200" height="800" fill="url(#himmel)"/>';
	const hor = m.meer ? r(470, 540) : r(500, 580);

	if (zeit === "nacht") {
		for (let i = 0; i < 220; i++)
			s += '<circle cx="' + r(0, W) + '" cy="' + r(0, hor - 60) + '" r="' + r(0.5, 2) + '" fill="#fff" opacity="' + r(0.3, 1) + '"/>';
	}
	/* Sonne oder Mond */
	const sx = r(250, 950),
		sy = zeit === "abend" ? hor - r(20, 90) : zeit === "morgen" ? hor - r(40, 120) : r(110, 230),
		sr = zeit === "nacht" ? r(45, 65) : r(55, 85);
	if (zeit !== "regen") {
		defs +=
			'<radialGradient id="glow"><stop offset="0" stop-color="' +
			P.sonne +
			'" stop-opacity="0.65"/><stop offset="1" stop-color="' +
			P.sonne +
			'" stop-opacity="0"/></radialGradient>';
		s += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr * 3.2 + '" fill="url(#glow)"/>';
		if (zeit === "nacht") {
			defs +=
				'<mask id="sichel"><rect width="1200" height="800" fill="#fff"/><circle cx="' +
				(sx + sr * 0.45) +
				'" cy="' +
				(sy - sr * 0.2) +
				'" r="' +
				sr * 0.9 +
				'" fill="#000"/></mask>';
			s += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr + '" fill="' + P.sonne + '" mask="url(#sichel)"/>';
		} else s += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr + '" fill="' + P.sonne + '"/>';
	}
	if (m.regenbogen) {
		const cx = r(450, 750),
			rr = r(380, 480);
		["#e63b2e", "#ff8a1f", "#ffcf33", "#2fa65a", "#2a6df4", "#5a3fc0", "#8a4fd8"].forEach(
			(c, i) =>
				(s +=
					'<path d="M' +
					(cx - rr + i * 14) +
					" " +
					hor +
					" A" +
					(rr - i * 14) +
					" " +
					(rr - i * 14) +
					" 0 0 1 " +
					(cx + rr - i * 14) +
					" " +
					hor +
					'" stroke="' +
					c +
					'" stroke-width="14" fill="none" opacity="0.55"/>'),
		);
	}
	/* Wolken */
	const wolken = zeit === "regen" ? 9 : zeit === "nacht" ? 2 : ri(2, 5);
	for (let i = 0; i < wolken; i++) {
		const cx = r(-50, W + 50),
			cy = r(60, hor - 180),
			k = r(0.6, 1.4),
			fc =
				zeit === "regen" ? pk(["#6e7782", "#7d8690", "#8d959e"]) : zeit === "abend" ? "#ffb08a" : zeit === "nacht" ? "#2a3a70" : "#ffffff";
		s +=
			'<g opacity="' +
			(zeit === "tag" ? 0.92 : 0.7) +
			'" fill="' +
			fc +
			'"><ellipse cx="' +
			cx +
			'" cy="' +
			cy +
			'" rx="' +
			90 * k +
			'" ry="' +
			28 * k +
			'"/><circle cx="' +
			(cx - 35 * k) +
			'" cy="' +
			(cy - 18 * k) +
			'" r="' +
			34 * k +
			'"/><circle cx="' +
			(cx + 20 * k) +
			'" cy="' +
			(cy - 30 * k) +
			'" r="' +
			44 * k +
			'"/><circle cx="' +
			(cx + 60 * k) +
			'" cy="' +
			(cy - 8 * k) +
			'" r="' +
			28 * k +
			'"/></g>';
	}
	if (m.voegel)
		for (let i = 0; i < ri(3, 7); i++) {
			const x = r(150, 1050),
				y = r(120, hor - 150),
				k = r(0.6, 1.3);
			s +=
				'<path d="M' +
				(x - 16 * k) +
				" " +
				y +
				" q" +
				8 * k +
				" " +
				-9 * k +
				" " +
				16 * k +
				" 0 q" +
				8 * k +
				" " +
				-9 * k +
				" " +
				16 * k +
				' 0" stroke="' +
				(zeit === "tag" || zeit === "morgen" ? "#22303f" : "#120b1d") +
				'" stroke-width="3" fill="none" stroke-linecap="round"/>';
		}
	if (m.ballon) {
		const x = r(200, 1000),
			y = r(160, hor - 200),
			c = m.farbe || pk(["#e63b2e", "#ffcf33", "#2a6df4"]);
		s +=
			'<g><ellipse cx="' +
			x +
			'" cy="' +
			y +
			'" rx="48" ry="58" fill="' +
			c +
			'"/><path d="M' +
			(x - 16) +
			" " +
			(y - 56) +
			" Q" +
			x +
			" " +
			(y + 10) +
			" " +
			(x - 16) +
			" " +
			(y + 50) +
			" M" +
			(x + 16) +
			" " +
			(y - 56) +
			" Q" +
			x +
			" " +
			(y + 10) +
			" " +
			(x + 16) +
			" " +
			(y + 50) +
			'" stroke="#ffffff" stroke-opacity="0.5" stroke-width="4" fill="none"/><path d="M' +
			(x - 20) +
			" " +
			(y + 52) +
			" L" +
			(x - 10) +
			" " +
			(y + 82) +
			" M" +
			(x + 20) +
			" " +
			(y + 52) +
			" L" +
			(x + 10) +
			" " +
			(y + 82) +
			'" stroke="#5a3a22" stroke-width="2"/><rect x="' +
			(x - 12) +
			'" y="' +
			(y + 80) +
			'" width="24" height="18" rx="3" fill="#8b5a2b"/></g>';
	}

	/* Berge */
	const bergLage = (basis, hoehe, farbe, schnee) => {
		let d = "M0 " + H + " L0 " + basis;
		const n = ri(4, 7);
		let x = 0;
		const pts = [];
		for (let i = 0; i < n; i++) {
			const xp = x + (W / n) * r(0.3, 0.7),
				yp = basis - hoehe * r(0.45, 1);
			pts.push([xp, yp]);
			x += W / n;
			const xt = Math.min(W, x),
				yt = basis - hoehe * r(0, 0.35);
			pts.push([xt, yt]);
		}
		pts.forEach((p) => (d += " L" + p[0].toFixed(0) + " " + p[1].toFixed(0)));
		d += " L" + W + " " + H + "Z";
		s += '<path d="' + d + '" fill="' + farbe + '"/>';
		if (schnee)
			pts
				.filter((p, i) => i % 2 === 0 && p[1] < basis - hoehe * 0.6)
				.forEach((p) => {
					const w = r(28, 46);
					s +=
						'<path d="M' +
						(p[0] - w) +
						" " +
						(p[1] + w * 0.9) +
						" L" +
						p[0] +
						" " +
						p[1] +
						" L" +
						(p[0] + w) +
						" " +
						(p[1] + w * 0.9) +
						" L" +
						(p[0] + w * 0.4) +
						" " +
						(p[1] + w * 0.6) +
						" L" +
						p[0] +
						" " +
						(p[1] + w * 0.95) +
						" L" +
						(p[0] - w * 0.45) +
						" " +
						(p[1] + w * 0.6) +
						'Z" fill="' +
						(zeit === "nacht" ? "#c9d3ee" : "#ffffff") +
						'" opacity="0.92"/>';
				});
	};
	if (m.berge || (!m.meer && !m.stadt && !m.wueste && rnd() < 0.5)) {
		bergLage(hor, m.berge ? r(300, 380) : r(150, 220), tint(P.berg[0]), m.berge || m.winter);
		bergLage(hor + 10, m.berge ? r(200, 280) : r(100, 160), tint(P.berg[1]), m.winter);
	}
	if (m.nebel) s += '<rect y="' + (hor - 120) + '" width="1200" height="180" fill="#ffffff" opacity="0.28"/>';
	/* Stadt */
	if (m.stadt) {
		let x = -10;
		const fen = zeit === "nacht" || zeit === "abend";
		while (x < W) {
			const bw = r(50, 120),
				bh = r(120, 360),
				c = mischen(P.berg[2], "#000000", r(0, 0.3));
			s +=
				'<rect x="' +
				x.toFixed(0) +
				'" y="' +
				(hor - bh).toFixed(0) +
				'" width="' +
				bw.toFixed(0) +
				'" height="' +
				(bh + 20).toFixed(0) +
				'" fill="' +
				tint(c) +
				'"/>';
			for (let fy = hor - bh + 14; fy < hor - 14; fy += 24)
				for (let fx = x + 10; fx < x + bw - 14; fx += 20)
					if (rnd() < (fen ? 0.45 : 0.25))
						s +=
							'<rect x="' +
							fx.toFixed(0) +
							'" y="' +
							fy.toFixed(0) +
							'" width="9" height="13" fill="' +
							(fen ? "#ffd98a" : "#cfe3f5") +
							'" opacity="' +
							(fen ? r(0.6, 1) : 0.5) +
							'"/>';
			x += bw + r(2, 10);
		}
	}
	/* Wasser oder Boden */
	if (m.meer) {
		grad("wasser", [tint(P.wasser[0]), tint(P.wasser[1])]);
		s += '<rect y="' + hor + '" width="1200" height="' + (H - hor) + '" fill="url(#wasser)"/>';
		if (zeit !== "regen")
			for (let y = hor + 6; y < H; y += r(8, 16)) {
				const w = r(10, 60) * (1 + (y - hor) / 200);
				s +=
					'<rect x="' +
					(sx - w / 2 + r(-10, 10)) +
					'" y="' +
					y.toFixed(0) +
					'" width="' +
					w.toFixed(0) +
					'" height="3" fill="' +
					P.sonne +
					'" opacity="' +
					r(0.3, 0.75) +
					'"/>';
			}
		for (let i = 0; i < 40; i++) {
			const y = r(hor + 10, H),
				w = r(20, 80);
			s += '<rect x="' + r(0, W) + '" y="' + y + '" width="' + w + '" height="2" fill="#ffffff" opacity="' + r(0.08, 0.25) + '"/>';
		}
		if (/strand|küste|insel|palme|karibik/.test(prompt.toLowerCase()) || m.palme || m.haus || m.katze) {
			s +=
				'<path d="M0 ' +
				(H - 90) +
				" Q 300 " +
				(H - 150) +
				" 700 " +
				(H - 110) +
				" T 1200 " +
				(H - 60) +
				' L1200 800 L0 800Z" fill="' +
				(zeit === "nacht" ? "#4a4258" : "#f1d39a") +
				'"/>';
		}
	} else {
		grad("boden", [tint(P.boden[0]), tint(P.boden[1])]);
		const b1 = hor + r(-20, 20);
		s +=
			'<path d="M0 ' +
			b1 +
			" Q 300 " +
			(b1 - r(10, 60)) +
			" 600 " +
			(b1 + r(-10, 20)) +
			" T 1200 " +
			(b1 - r(0, 40)) +
			' L1200 800 L0 800Z" fill="url(#boden)"/>';
		if (m.wueste) {
			s +=
				'<path d="M0 ' +
				(hor + 110) +
				" Q 400 " +
				(hor + 40) +
				" 800 " +
				(hor + 130) +
				" T 1200 " +
				(hor + 90) +
				' L1200 800 L0 800Z" fill="' +
				mischen(P.boden[1], "#000000", 0.08) +
				'"/>';
			for (let i = 0; i < ri(2, 4); i++) {
				const x = r(80, 1100),
					y = r(hor + 90, H - 60),
					k = r(0.7, 1.3);
				s +=
					'<g fill="' +
					(zeit === "nacht" ? "#1d2a22" : "#3f7a45") +
					'"><rect x="' +
					(x - 9 * k) +
					'" y="' +
					(y - 90 * k) +
					'" width="' +
					18 * k +
					'" height="' +
					90 * k +
					'" rx="' +
					9 * k +
					'"/><path d="M' +
					(x - 9 * k) +
					" " +
					(y - 45 * k) +
					" h-18 a8 8 0 0 1 -8 -8 v-26 a7 7 0 0 1 14 0 v20 h12z M" +
					(x + 9 * k) +
					" " +
					(y - 55 * k) +
					' h18 a8 8 0 0 0 8 -8 v-20 a7 7 0 0 0 -14 0 v14 h-12z"/></g>';
			}
		}
		s +=
			'<path d="M0 ' +
			(hor + 130) +
			" Q 350 " +
			(hor + 70) +
			" 700 " +
			(hor + 140) +
			" T 1200 " +
			(hor + 110) +
			' L1200 800 L0 800Z" fill="' +
			tint(mischen(P.boden[1], "#000000", 0.12)) +
			'" opacity="0.8"/>';
		if (m.wiese || (zeit === "tag" && !m.winter && !m.wueste && rnd() < 0.4)) {
			const fc = m.farbe ? [m.farbe, "#ffffff", "#ffcf33"] : ["#ff5f7a", "#ffffff", "#ffcf33", "#b46cff", "#ff8a1f"];
			for (let i = 0; i < 170; i++) {
				const x = r(0, W),
					y = r(hor + 40, H),
					k = (y - hor) / 300;
				s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (2 + 4 * k).toFixed(1) + '" fill="' + pk(fc) + '"/>';
			}
		}
	}
	/* Bäume */
	const baum = (x, y, k, art) => {
		if (art === "tanne") {
			s += '<rect x="' + (x - 5 * k) + '" y="' + (y - 20 * k) + '" width="' + 10 * k + '" height="' + 22 * k + '" fill="#3b2a1e"/>';
			for (let i = 0; i < 3; i++) {
				const w = (40 - i * 9) * k,
					yy = y - 20 * k - i * 28 * k;
				s += '<path d="M' + (x - w) + " " + yy + " L" + x + " " + (yy - 50 * k) + " L" + (x + w) + " " + yy + 'Z" fill="' + P.baum + '"/>';
				if (m.winter)
					s +=
						'<path d="M' +
						(x - w * 0.45) +
						" " +
						(yy - 28 * k) +
						" L" +
						x +
						" " +
						(yy - 50 * k) +
						" L" +
						(x + w * 0.45) +
						" " +
						(yy - 28 * k) +
						'Z" fill="#ffffff" opacity="0.9"/>';
			}
		} else {
			s +=
				'<rect x="' +
				(x - 6 * k) +
				'" y="' +
				(y - 50 * k) +
				'" width="' +
				12 * k +
				'" height="' +
				52 * k +
				'" fill="#4a3322"/><circle cx="' +
				x +
				'" cy="' +
				(y - 70 * k) +
				'" r="' +
				36 * k +
				'" fill="' +
				P.baum +
				'"/><circle cx="' +
				(x - 22 * k) +
				'" cy="' +
				(y - 55 * k) +
				'" r="' +
				24 * k +
				'" fill="' +
				P.baum +
				'"/><circle cx="' +
				(x + 22 * k) +
				'" cy="' +
				(y - 55 * k) +
				'" r="' +
				24 * k +
				'" fill="' +
				P.baum +
				'"/><circle cx="' +
				(x - 10 * k) +
				'" cy="' +
				(y - 82 * k) +
				'" r="' +
				14 * k +
				'" fill="#ffffff" opacity="0.1"/>';
		}
	};
	if (m.wald) {
		for (let i = 0; i < 34; i++) {
			const y = r(hor + 10, H + 20),
				k = 0.5 + (y - hor) / 260;
			baum(r(-20, W + 20), y, k, m.winter || rnd() < 0.6 ? "tanne" : "rund");
		}
	} else if (!m.meer && !m.stadt && !m.wueste) {
		for (let i = 0; i < ri(1, 4); i++) {
			const y = r(hor + 40, H - 40);
			baum(pk([r(30, 350), r(850, 1170)]), y, 0.7 + (y - hor) / 300, m.winter ? "tanne" : pk(["tanne", "rund"]));
		}
	}
	/* Objekte */
	if (m.haus) {
		const x = r(380, 780),
			y = m.meer ? H - 110 : hor + r(80, 150),
			k = 1.1;
		const wand = m.farbe || pk(["#f4efe6", "#e9c46a", "#e76f51", "#ffffff"]);
		s +=
			'<rect x="' +
			(x - 70 * k) +
			'" y="' +
			(y - 90 * k) +
			'" width="' +
			140 * k +
			'" height="' +
			90 * k +
			'" fill="' +
			wand +
			'"/><path d="M' +
			(x - 85 * k) +
			" " +
			(y - 88 * k) +
			" L" +
			x +
			" " +
			(y - 150 * k) +
			" L" +
			(x + 85 * k) +
			" " +
			(y - 88 * k) +
			'Z" fill="#9b2f24"/><rect x="' +
			(x - 18 * k) +
			'" y="' +
			(y - 52 * k) +
			'" width="' +
			36 * k +
			'" height="' +
			52 * k +
			'" fill="#5a3a22"/><rect x="' +
			(x + 30 * k) +
			'" y="' +
			(y - 70 * k) +
			'" width="' +
			28 * k +
			'" height="' +
			26 * k +
			'" fill="' +
			(zeit === "nacht" || zeit === "abend" ? "#ffd98a" : "#bfe0f5") +
			'"/><rect x="' +
			(x - 58 * k) +
			'" y="' +
			(y - 70 * k) +
			'" width="' +
			28 * k +
			'" height="' +
			26 * k +
			'" fill="' +
			(zeit === "nacht" || zeit === "abend" ? "#ffd98a" : "#bfe0f5") +
			'"/><rect x="' +
			(x + 38 * k) +
			'" y="' +
			(y - 142 * k) +
			'" width="' +
			16 * k +
			'" height="' +
			30 * k +
			'" fill="#6b2a22"/>';
		if (m.winter)
			s +=
				'<path d="M' +
				(x - 85 * k) +
				" " +
				(y - 88 * k) +
				" L" +
				x +
				" " +
				(y - 150 * k) +
				" L" +
				(x + 85 * k) +
				" " +
				(y - 88 * k) +
				" L" +
				(x + 70 * k) +
				" " +
				(y - 96 * k) +
				" L" +
				x +
				" " +
				(y - 140 * k) +
				" L" +
				(x - 70 * k) +
				" " +
				(y - 96 * k) +
				'Z" fill="#ffffff"/>';
	}
	if (m.leuchtturm) {
		const x = r(850, 1050),
			y = m.meer ? hor + 40 : hor + 60;
		if (m.meer)
			s +=
				'<path d="M' +
				(x - 90) +
				" " +
				(y + 34) +
				" Q" +
				(x - 70) +
				" " +
				(y - 14) +
				" " +
				(x - 20) +
				" " +
				(y - 6) +
				" Q" +
				(x + 30) +
				" " +
				(y - 22) +
				" " +
				(x + 60) +
				" " +
				(y - 2) +
				" Q" +
				(x + 100) +
				" " +
				(y + 10) +
				" " +
				(x + 110) +
				" " +
				(y + 34) +
				'Z" fill="' +
				(zeit === "nacht" ? "#1a2040" : zeit === "abend" ? "#3a2238" : "#55606b") +
				'"/>';
		s +=
			'<path d="M' +
			(x - 30) +
			" " +
			y +
			" L" +
			(x - 18) +
			" " +
			(y - 220) +
			" L" +
			(x + 18) +
			" " +
			(y - 220) +
			" L" +
			(x + 30) +
			" " +
			y +
			'Z" fill="#f4f4f4"/><path d="M' +
			(x - 27) +
			" " +
			(y - 50) +
			" L" +
			(x + 27) +
			" " +
			(y - 50) +
			" L" +
			(x + 25) +
			" " +
			(y - 90) +
			" L" +
			(x - 25) +
			" " +
			(y - 90) +
			"Z M" +
			(x - 22) +
			" " +
			(y - 140) +
			" L" +
			(x + 22) +
			" " +
			(y - 140) +
			" L" +
			(x + 20) +
			" " +
			(y - 180) +
			" L" +
			(x - 20) +
			" " +
			(y - 180) +
			'Z" fill="#d6332a"/><rect x="' +
			(x - 16) +
			'" y="' +
			(y - 250) +
			'" width="32" height="30" fill="' +
			(zeit === "nacht" || zeit === "abend" ? "#ffe08a" : "#e8f2fa") +
			'"/><path d="M' +
			(x - 22) +
			" " +
			(y - 250) +
			" L" +
			x +
			" " +
			(y - 275) +
			" L" +
			(x + 22) +
			" " +
			(y - 250) +
			'Z" fill="#2b2b2b"/>';
		if (zeit === "nacht" || zeit === "abend")
			s +=
				'<path d="M' +
				x +
				" " +
				(y - 235) +
				" L" +
				(x - 420) +
				" " +
				(y - 300) +
				" L" +
				(x - 420) +
				" " +
				(y - 180) +
				'Z" fill="#ffe08a" opacity="0.18"/>';
	}
	if (m.boot && m.meer) {
		const x = m.haus ? pk([r(150, 280), r(850, 1000)]) : r(250, 750),
			y = m.haus ? hor + r(40, 80) : hor + r(60, 140),
			k = m.haus ? r(0.7, 0.9) : r(0.9, 1.3);
		s +=
			'<path d="M' +
			(x - 70 * k) +
			" " +
			y +
			" L" +
			(x + 70 * k) +
			" " +
			y +
			" L" +
			(x + 50 * k) +
			" " +
			(y + 24 * k) +
			" L" +
			(x - 50 * k) +
			" " +
			(y + 24 * k) +
			'Z" fill="' +
			(zeit === "nacht" ? "#1a1a2a" : "#7a3b1e") +
			'"/><rect x="' +
			(x - 2 * k) +
			'" y="' +
			(y - 130 * k) +
			'" width="' +
			4 * k +
			'" height="' +
			130 * k +
			'" fill="#3a2a1e"/><path d="M' +
			(x + 4 * k) +
			" " +
			(y - 125 * k) +
			" L" +
			(x + 60 * k) +
			" " +
			(y - 12 * k) +
			" L" +
			(x + 4 * k) +
			" " +
			(y - 12 * k) +
			'Z" fill="' +
			(m.farbe || "#f4f1ea") +
			'"/><path d="M' +
			(x - 4 * k) +
			" " +
			(y - 100 * k) +
			" L" +
			(x - 48 * k) +
			" " +
			(y - 12 * k) +
			" L" +
			(x - 4 * k) +
			" " +
			(y - 12 * k) +
			'Z" fill="#e8e2d6"/>';
	}
	if (m.palme) {
		const x = pk([r(80, 260), r(940, 1120)]),
			y = H - r(70, 110);
		let d = "M" + x + " " + y;
		const tx = x + (x < 600 ? 60 : -60),
			ty = y - 300;
		s +=
			'<path d="M' +
			(x - 10) +
			" " +
			y +
			" Q" +
			(x + (x < 600 ? -30 : 30)) +
			" " +
			(y - 160) +
			" " +
			tx +
			" " +
			ty +
			" L" +
			(tx + 8) +
			" " +
			(ty + 6) +
			" Q" +
			(x + (x < 600 ? -14 : 46)) +
			" " +
			(y - 150) +
			" " +
			(x + 10) +
			" " +
			y +
			'Z" fill="' +
			(zeit === "nacht" ? "#1b1420" : "#7a5232") +
			'"/>';
		for (let i = 0; i < 7; i++) {
			const a = -Math.PI + (i * Math.PI) / 6 + r(-0.1, 0.1),
				L = r(110, 150);
			const ex = tx + Math.cos(a) * L,
				ey = ty + Math.sin(a) * L * 0.6 + 40;
			s +=
				'<path d="M' +
				tx +
				" " +
				ty +
				" Q" +
				(tx + Math.cos(a) * L * 0.5) +
				" " +
				(ty + Math.sin(a) * L * 0.5 - 40) +
				" " +
				ex +
				" " +
				ey +
				" Q" +
				(tx + Math.cos(a) * L * 0.5) +
				" " +
				(ty + Math.sin(a) * L * 0.5 - 15) +
				" " +
				tx +
				" " +
				(ty + 6) +
				'Z" fill="' +
				(zeit === "nacht" ? "#0f1a1a" : "#2e7d4a") +
				'"/>';
		}
	}
	if (m.katze) {
		const x = r(300, 900),
			y = m.meer ? H - 100 : hor + r(120, 180),
			c = zeit === "nacht" || zeit === "abend" ? "#0b0b12" : m.farbe && m.farbe !== P.boden[0] ? m.farbe : "#2b2b2b";
		s +=
			'<g fill="' +
			c +
			'"><ellipse cx="' +
			x +
			'" cy="' +
			(y - 45) +
			'" rx="42" ry="50"/><circle cx="' +
			x +
			'" cy="' +
			(y - 110) +
			'" r="30"/><path d="M' +
			(x - 27) +
			" " +
			(y - 122) +
			" L" +
			(x - 22) +
			" " +
			(y - 155) +
			" L" +
			(x - 6) +
			" " +
			(y - 135) +
			"Z M" +
			(x + 27) +
			" " +
			(y - 122) +
			" L" +
			(x + 22) +
			" " +
			(y - 155) +
			" L" +
			(x + 6) +
			" " +
			(y - 135) +
			'Z"/><path d="M' +
			(x + 38) +
			" " +
			(y - 12) +
			" Q" +
			(x + 100) +
			" " +
			(y - 10) +
			" " +
			(x + 80) +
			" " +
			(y - 70) +
			'" stroke="' +
			c +
			'" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="' +
			(x - 18) +
			'" cy="' +
			(y - 4) +
			'" rx="16" ry="8"/><ellipse cx="' +
			(x + 14) +
			'" cy="' +
			(y - 4) +
			'" rx="16" ry="8"/></g>';
		if (zeit === "nacht" || zeit === "abend")
			s +=
				'<circle cx="' +
				(x - 11) +
				'" cy="' +
				(y - 113) +
				'" r="4" fill="#ffd94a"/><circle cx="' +
				(x + 11) +
				'" cy="' +
				(y - 113) +
				'" r="4" fill="#ffd94a"/>';
	}
	if (m.herz) {
		const x = r(400, 800),
			y = r(200, hor - 60),
			k = r(1, 1.6),
			c = m.farbe || "#e63b4e";
		s +=
			'<path d="M' +
			x +
			" " +
			(y + 60 * k) +
			" C " +
			(x - 90 * k) +
			" " +
			y +
			", " +
			(x - 60 * k) +
			" " +
			(y - 70 * k) +
			", " +
			x +
			" " +
			(y - 30 * k) +
			" C " +
			(x + 60 * k) +
			" " +
			(y - 70 * k) +
			", " +
			(x + 90 * k) +
			" " +
			y +
			", " +
			x +
			" " +
			(y + 60 * k) +
			'Z" fill="' +
			c +
			'"/><circle cx="' +
			(x - 30 * k) +
			'" cy="' +
			(y - 28 * k) +
			'" r="' +
			10 * k +
			'" fill="#ffffff" opacity="0.35"/>';
	}
	/* Wetter */
	if (m.regen)
		for (let i = 0; i < 220; i++) {
			const x = r(-50, W),
				y = r(-20, H);
			s +=
				'<path d="M' + x.toFixed(0) + " " + y.toFixed(0) + ' l-8 26" stroke="#dfe7ee" stroke-width="1.6" opacity="' + r(0.25, 0.6) + '"/>';
		}
	if (m.winter)
		for (let i = 0; i < 200; i++)
			s += '<circle cx="' + r(0, W) + '" cy="' + r(0, H) + '" r="' + r(1.2, 4) + '" fill="#ffffff" opacity="' + r(0.5, 0.95) + '"/>';
	if (/gewitter|blitz/.test(prompt.toLowerCase())) {
		const x = r(300, 900);
		s +=
			'<path d="M' +
			x +
			" 120 L" +
			(x - 30) +
			" 260 L" +
			(x + 5) +
			" 260 L" +
			(x - 40) +
			" 420 L" +
			(x + 40) +
			" 230 L" +
			(x + 5) +
			" 230 L" +
			(x + 35) +
			' 120Z" fill="#fff6b0"/>';
	}
	return {
		svg:
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><defs>' + defs + "</defs>" + s + "</svg>",
		m,
	};
}
function bildBeschreibung(m, prompt) {
	const t = [];
	if (m.abstrakt || (!m.erkannt && !m.all))
		return (
			"eine abstrakte Komposition aus Flächen und Formen" +
			(m.farbe
				? " in " + (Object.keys(FARBWOERTER).find((k) => FARBWOERTER[k] === m.farbe) || "").replace(/^./, (c) => c.toUpperCase())
				: "")
		);
	if (m.all) return "eine Weltraumszene mit Planet, Mond und Sternen";
	t.push(
		m.nacht
			? "eine Nachtszene"
			: m.abend
				? "einen Sonnenuntergang"
				: m.morgen
					? "einen Sonnenaufgang"
					: m.regen
						? "einen Regentag"
						: m.winter
							? "eine Winterlandschaft"
							: "eine Landschaft",
	);
	const d = [];
	if (m.berge) d.push("Bergen");
	if (m.meer) d.push("Wasser");
	if (m.wald) d.push("Wald");
	if (m.stadt) d.push("Skyline");
	if (m.wueste) d.push("Dünen");
	if (m.wiese) d.push("Blumenwiese");
	if (m.haus) d.push("Haus");
	if (m.boot) d.push("Boot");
	if (m.leuchtturm) d.push("Leuchtturm");
	if (m.palme) d.push("Palme");
	if (m.katze) d.push("Katze");
	if (m.ballon) d.push("Ballon");
	if (m.regenbogen) d.push("Regenbogen");
	if (m.voegel) d.push("Vögeln");
	if (m.herz) d.push("Herz");
	if (m.winter) d.push("Schnee");
	return t[0] + (d.length ? " mit " + (d.length > 1 ? d.slice(0, -1).join(", ") + " und " + d[d.length - 1] : d[0]) : "");
}
