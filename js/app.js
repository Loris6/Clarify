/* =========================================================
   Clarify – Oberfläche
   Alles, was man sieht: Chat, Eingabe, Kopfzeile, Menüs.
   Jede Antwort erscheint Buchstabe für Buchstabe.
   ========================================================= */

/* ---------- Kleine Helfer ---------- */

const $ = (id) => document.getElementById(id);

function el(tag, klasse, html) {
	const e = document.createElement(tag);
	if (klasse) e.className = klasse;
	if (html !== undefined) e.innerHTML = html;
	return e;
}

function knopf(klasse, html, beiKlick) {
	const b = el("button", klasse, html);
	b.type = "button";
	if (beiKlick) b.onclick = beiKlick;
	return b;
}

function esc(text) {
	return String(text).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[z]);
}

// **fett** wird zu <strong>fett</strong>
function fett(text) {
	return esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const ruhig = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Kleine Symbole für Knöpfe ---------- */

const SYMBOL = {
	kopieren:
		'<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.5A2 2 0 0 0 13.5 4.5H6.5A2 2 0 0 0 4.5 6.5v7a2 2 0 0 0 2 2h2"/>',
	fertig: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
	nochmal: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
	gut: '<path d="M7.5 10.5v9h-3v-9zM7.5 10.5l4-6.5c1.3 0 2.2 1.1 1.9 2.4l-.7 3h5.1a2 2 0 0 1 2 2.3l-1.1 6.4a2 2 0 0 1-2 1.7H7.5"/>',
	schlecht: '<path d="M16.5 13.5v-9h3v9zM16.5 13.5l-4 6.5c-1.3 0-2.2-1.1-1.9-2.4l.7-3H6.2a2 2 0 0 1-2-2.3l1.1-6.4a2 2 0 0 1 2-1.7h9.2"/>',
	vorlesen: '<path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
	bearbeiten: '<path d="M14.5 5.5l4 4L9 19H5v-4z"/>',
	globus: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>',
	gehirn:
		'<path d="M12 5.5v13M12 5.5a3 3 0 0 0-5.6 1.2A3 3 0 0 0 5 11.8a3 3 0 0 0 1.4 4.9A3 3 0 0 0 12 18.5M12 5.5a3 3 0 0 1 5.6 1.2 3 3 0 0 1 1.4 5.1 3 3 0 0 1-1.4 4.9 3 3 0 0 1-5.6 1.8"/>',
	icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
	loeschen: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
	pfeil: '<path d="M9 6l6 6-6 6"/>',
};

function symbol(name, groesse) {
	groesse = groesse || 20;
	return `<svg viewBox="0 0 24 24" width="${groesse}" height="${groesse}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SYMBOL[name]}</svg>`;
}

/* ---------- Speicher (nur auf diesem Gerät) ---------- */

const Speicher = {
	daten: { liste: [], aktiv: null },

	laden() {
		try {
			const x = JSON.parse(localStorage.getItem("clarify-chats") || "null");
			if (x && Array.isArray(x.liste)) this.daten = x;
		} catch (e) {}
	},

	speichern() {
		try {
			this.daten.liste = this.daten.liste.slice(0, 80);
			localStorage.setItem("clarify-chats", JSON.stringify(this.daten));
		} catch (e) {}
	},
};

Speicher.laden();

function aktiverChat() {
	return Speicher.daten.liste.find((c) => c.id === Speicher.daten.aktiv);
}

// Mit diesen Icons startet ein neuer Chat (später passt Clarify es an)
const START_ICONS = [
	"funkeln",
	"stern",
	"gluehbirne",
	"rakete",
	"sonne",
	"planet",
	"herz",
	"blitz",
	"sprechblase",
	"kompass",
	"ballon",
	"blume",
	"diamant",
	"krone",
	"note",
	"mond",
	"regenbogen",
	"geschenk",
	"pinsel",
	"schmetterling",
];

function neuerChat() {
	const c = {
		id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
		zeit: Date.now(),
		nachrichten: [],
		titel: "",
		text: "",
		icon: R.pick(START_ICONS),
		farbe: zufallsFarbe(),
		iconFest: false,
	};
	Speicher.daten.liste.unshift(c);
	Speicher.daten.aktiv = c.id;
	Speicher.speichern();
	return c;
}

// Ältere Chats bekommen ein Icon und eine Farbe
Speicher.daten.liste.forEach((c) => {
	if (!c.icon) c.icon = iconFuerText(c.titel || "") || zufallsIcon();
	if (!c.farbe) c.farbe = zufallsFarbe();
});

/* ---------- Buchstabe für Buchstabe ---------- */
/* Jeder Buchstabe startet unsichtbar und wird schnell sichtbar – einer nach dem anderen. */

function tippe(ziel, text, start, schritt) {
	let zeit = start;
	const teile = String(text).split(/(\*\*.+?\*\*)/g);

	for (const teil of teile) {
		if (!teil) continue;
		const istFett = /^\*\*.+\*\*$/.test(teil);
		const inhalt = istFett ? teil.slice(2, -2) : teil;
		const wohin = istFett ? ziel.appendChild(el("strong")) : ziel;

		for (const wort of inhalt.split(/(\s+)/)) {
			if (!wort) continue;
			if (/^\s+$/.test(wort)) {
				wohin.appendChild(document.createTextNode(wort));
				zeit += schritt;
				continue;
			}
			const w = el("span", "w");
			for (const zeichen of wort) {
				const b = el("span", "b");
				b.textContent = zeichen;
				b.style.animationDelay = Math.round(zeit) + "ms";
				w.appendChild(b);
				zeit += schritt;
			}
			wohin.appendChild(w);
		}
	}
	return zeit;
}

// Nach der Animation werden die vielen Buchstaben wieder normaler Text
function aufraeumen(bereich) {
	bereich.querySelectorAll(".b").forEach((b) => b.replaceWith(b.textContent));
	bereich.querySelectorAll(".w").forEach((w) => w.replaceWith(...w.childNodes));
	bereich.querySelectorAll(".block-auf").forEach((b) => {
		b.classList.remove("block-auf");
		b.style.animationDelay = "";
	});
	bereich.normalize();
}

function zeichenZahl(blocks) {
	let n = 0;
	for (const b of blocks) {
		if (b.x) n += b.x.length;
		if (b.l) b.l.forEach((i) => (n += typeof i === "string" ? i.length : 0));
	}
	return n;
}

/* ---------- Bausteine einer Antwort ---------- */

function textBlock(tag, klasse, text, anim) {
	const e = el(tag, klasse);
	if (anim) anim.t = tippe(e, text, anim.t, anim.s);
	else e.innerHTML = fett(text);
	return e;
}

function blockAuf(e, anim) {
	if (anim) {
		e.classList.add("block-auf");
		e.style.animationDelay = Math.round(anim.t) + "ms";
		anim.t += 120;
	}
	return e;
}

function baue(b, anim) {
	switch (b.t) {
		case "p":
			return textBlock("p", "", b.x, anim);
		case "h":
			return textBlock("h2", "", b.x, anim);
		case "ul":
		case "ol": {
			const liste = el(b.t);
			b.l.forEach((punkt) => liste.appendChild(textBlock("li", "", punkt, anim)));
			return liste;
		}
		case "formel":
			return textBlock("div", "formel", b.x, anim);
		case "zitat": {
			const f = el("div");
			f.appendChild(textBlock("p", "zitat", "„" + b.x + "“", anim));
			f.appendChild(textBlock("p", "zitat-von", "— " + b.von, anim));
			return f;
		}
		case "zahl": {
			const f = el("div", "zahl");
			f.appendChild(textBlock("b", "", b.x, anim));
			if (b.u) f.appendChild(textBlock("span", "", b.u, anim));
			return f;
		}
		case "chips":
			return blockAuf(chips(b.l), anim);
		case "quiz":
			return blockAuf(quiz(b.d), anim);
		case "blatt":
			return blockAuf(blatt(b.d), anim);
		case "bild":
			return blockAuf(bild(b.d), anim);
		case "liste":
			return blockAuf(checkliste(b.d), anim);
		case "text":
			return blockAuf(dok(b.d), anim);
		case "foto":
			return blockAuf(foto(b.d), anim);
		case "quelle":
			return blockAuf(quelle(b.d), anim);
	}
	return el("div");
}

/* Vorschläge unter einer Antwort */
function chips(liste) {
	const f = el("div", "chips");
	liste.forEach((c) => {
		const o = typeof c === "string" ? { x: c } : c;
		f.appendChild(
			knopf("", esc(o.l || o.x), () => {
				if (o.e) {
					feld.value = o.x;
					feld.focus();
					feldAnpassen();
				} else {
					senden(o.x);
				}
			}),
		);
	});
	return f;
}

/* Test mit Note */
function quiz(d) {
	d.antworten = d.antworten || [];
	const karte = el("div", "karte");
	const kopf = el("div", "karte-kopf", "<h3>" + esc(d.titel) + "</h3><span>" + d.fragen.length + " Fragen</span>");
	const balken = el("div", "balken", '<i style="width:0"></i>');
	const ergebnis = el("div", "ergebnis");
	ergebnis.hidden = true;
	karte.append(kopf, balken);

	function stand() {
		const fertig = d.antworten.filter((a) => a !== undefined && a !== null).length;
		balken.firstChild.style.width = (fertig / d.fragen.length) * 100 + "%";
		kopf.lastChild.textContent = fertig + " von " + d.fragen.length + " beantwortet";
		if (fertig < d.fragen.length) return;

		const richtig = d.fragen.filter((f, i) => (f.a >= 0 ? d.antworten[i] === f.a : d.antworten[i] === true)).length;
		const q = richtig / d.fragen.length;
		const note = q >= 0.92 ? 1 : q >= 0.81 ? 2 : q >= 0.67 ? 3 : q >= 0.5 ? 4 : q >= 0.3 ? 5 : 6;
		const wort = ["", "sehr gut", "gut", "befriedigend", "ausreichend", "mangelhaft", "ungenügend"][note];
		const lob =
			note <= 2
				? "Stark gemacht!"
				: note <= 4
					? "Gut dabei – schau dir die Fehler nochmal an."
					: "Nicht schlimm – übe die Themen und versuch es nochmal.";
		ergebnis.innerHTML =
			'<span class="note">' +
			note +
			"</span><p><strong>" +
			richtig +
			" von " +
			d.fragen.length +
			" richtig</strong> · " +
			wort +
			"<br>" +
			lob +
			"</p>";
		ergebnis.appendChild(
			knopf("knopf", "Nochmal versuchen", () => {
				d.antworten = [];
				Speicher.speichern();
				karte.replaceWith(quiz(d));
			}),
		);
		ergebnis.hidden = false;
	}

	d.fragen.forEach((f, i) => {
		const frage = el("div", "frage");
		frage.innerHTML = '<div class="frage-q"><em>' + (i + 1) + "</em><span>" + esc(f.q) + "</span></div>";

		if (f.a >= 0) {
			// Mehrere Antworten zur Auswahl
			const optionen = el("div", "optionen");
			function zeige(gewaehlt) {
				[...optionen.children].forEach((b, j) => {
					b.disabled = true;
					if (j === f.a) b.classList.add("richtig");
					else if (j === gewaehlt) b.classList.add("falsch");
					else b.classList.add("blass");
				});
				if (f.e && gewaehlt !== f.a) frage.appendChild(el("p", "erkl", esc(f.e)));
			}
			f.o.forEach((text, j) => {
				optionen.appendChild(
					knopf("", esc(text), () => {
						d.antworten[i] = j;
						zeige(j);
						Speicher.speichern();
						stand();
					}),
				);
			});
			frage.appendChild(optionen);
			if (d.antworten[i] !== undefined && d.antworten[i] !== null) zeige(d.antworten[i]);
		} else {
			// Freie Antwort
			const zeile = el("div", "frei");
			const eingabe = el("input");
			eingabe.placeholder = "Deine Antwort";
			const pruefen = knopf("knopf voll", "Prüfen");
			function zeige(ok) {
				eingabe.disabled = pruefen.disabled = true;
				eingabe.classList.add(ok ? "ok" : "nein");
				if (!ok) frage.appendChild(el("p", "erkl", "Richtig wäre: " + esc(f.frei)));
			}
			pruefen.onclick = () => {
				const ok = antwortPruefen(eingabe.value, f.frei);
				d.antworten[i] = ok;
				zeige(ok);
				Speicher.speichern();
				stand();
			};
			zeile.append(eingabe, pruefen);
			frage.appendChild(zeile);
			if (d.antworten[i] !== undefined && d.antworten[i] !== null) zeige(d.antworten[i]);
		}
		karte.appendChild(frage);
	});

	karte.appendChild(ergebnis);
	stand();
	return karte;
}

/* Arbeitsblatt */
function blatt(d) {
	d.eingaben = d.eingaben || [];
	const karte = el("div", "karte");
	const kopf = el("div", "karte-kopf", "<h3>Arbeitsblatt: " + esc(d.titel) + "</h3><span>" + d.items.length + " Aufgaben</span>");
	const gitter = el("div", "blatt");
	const info = el("p", "blatt-info");

	const felder = d.items.map((item, i) => {
		const aufgabe = el("div", "aufg");
		const id = "a" + Math.random().toString(36).slice(2, 8);
		aufgabe.innerHTML = "<em>" + (i + 1) + '</em><label for="' + id + '">' + esc(item.q) + "</label>";
		const eingabe = el("input");
		eingabe.id = id;
		eingabe.value = d.eingaben[i] || "";
		eingabe.setAttribute("autocapitalize", "off");
		eingabe.inputMode = /^[\d\s+−\-·:√²³/=(),.%]+$|=$|in cm|in €|in m|Prozent|Wie viele|Kilometer|kostet/.test(item.q) ? "decimal" : "text";
		eingabe.oninput = () => {
			d.eingaben[i] = eingabe.value;
			eingabe.classList.remove("ok", "nein");
			Speicher.speichern();
		};
		eingabe.onkeydown = (e) => {
			if (e.key !== "Enter") return;
			e.preventDefault();
			if (felder[i + 1]) felder[i + 1].eingabe.focus();
			else pruefen();
		};
		const loesung = el("div", "loes");
		loesung.hidden = true;
		loesung.textContent = "Lösung: " + item.a;
		aufgabe.append(eingabe, loesung);
		gitter.appendChild(aufgabe);
		return { eingabe, loesung, item };
	});

	function pruefen() {
		let richtig = 0;
		felder.forEach((f) => {
			const ok = antwortPruefen(f.eingabe.value, f.item.a);
			f.eingabe.classList.toggle("ok", ok);
			f.eingabe.classList.toggle("nein", !ok && f.eingabe.value.trim() !== "");
			if (ok) richtig++;
		});
		info.textContent = richtig + " von " + felder.length + " richtig" + (richtig === felder.length ? " – perfekt!" : ".");
		d.geprueft = true;
		Speicher.speichern();
	}

	const knoepfe = el("div", "knoepfe");
	const loesungKnopf = knopf("knopf", "Lösungen zeigen", () => {
		const zeigen = felder[0].loesung.hidden;
		felder.forEach((f) => (f.loesung.hidden = !zeigen));
		loesungKnopf.textContent = zeigen ? "Lösungen verbergen" : "Lösungen zeigen";
	});
	knoepfe.append(
		knopf("knopf voll", "Prüfen", pruefen),
		loesungKnopf,
		knopf("knopf", "Leeren", () => {
			d.eingaben = [];
			felder.forEach((f) => {
				f.eingabe.value = "";
				f.eingabe.classList.remove("ok", "nein");
			});
			info.textContent = "";
			Speicher.speichern();
		}),
	);

	karte.append(kopf, gitter, info, knoepfe);
	if (d.geprueft) setTimeout(pruefen, 0);
	return karte;
}

/* Gemaltes Bild */
function bild(d) {
	const figur = el("figure", "bild");
	const img = el("img");
	img.alt = d.titel;
	const svgAdresse = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(bildMalen(d.prompt, d.seed).svg);
	img.src = svgAdresse;

	// In ein echtes PNG umwandeln, damit man es auf dem iPad speichern kann
	const roh = new Image();
	roh.onload = () => {
		try {
			const leinwand = document.createElement("canvas");
			leinwand.width = 1200;
			leinwand.height = 800;
			leinwand.getContext("2d").drawImage(roh, 0, 0);
			img.src = leinwand.toDataURL("image/png");
		} catch (e) {}
	};
	roh.src = svgAdresse;
	img.onclick = () => grossZeigen(img.src, d.titel);

	const unten = el("figcaption", "", "<b>" + esc(d.titel) + "</b>");
	const knoepfe = el("div", "knoepfe");
	knoepfe.append(
		knopf("knopf", "Andere Variante", () => {
			Clarify.letzte = { art: "bild", prompt: d.prompt, seed: d.seed };
			senden("Andere Variante");
		}),
		knopf("knopf voll", "Groß ansehen", img.onclick),
	);
	unten.appendChild(knoepfe);
	figur.append(img, unten);
	return figur;
}

/* Checkliste zum Abhaken */
function checkliste(d) {
	const karte = el("div", "karte");
	const kopf = el("div", "karte-kopf", "<h3>" + esc(d.titel) + "</h3><span></span>");
	const balken = el("div", "balken", "<i></i>");
	const liste = el("ul", "punkt-liste");

	function stand() {
		const n = d.punkte.filter((p) => p.ok).length;
		kopf.lastChild.textContent = n + " von " + d.punkte.length + " erledigt";
		balken.firstChild.style.width = (d.punkte.length ? (n / d.punkte.length) * 100 : 0) + "%";
	}

	function zeile(p) {
		const li = el("li", p.ok ? "erledigt" : "");
		const haken = knopf("haken", "<span></span>", () => {
			p.ok = !p.ok;
			li.classList.toggle("erledigt", p.ok);
			stand();
			Speicher.speichern();
		});
		haken.setAttribute("aria-label", "Abhaken");
		const text = el("div", "px");
		text.textContent = p.x;
		const weg = knopf("x", "×", () => {
			d.punkte.splice(d.punkte.indexOf(p), 1);
			li.remove();
			stand();
			Speicher.speichern();
		});
		weg.setAttribute("aria-label", "Entfernen");
		li.append(haken, text, weg);
		return li;
	}

	d.punkte.forEach((p) => liste.appendChild(zeile(p)));

	const dazu = el("form", "dazu");
	const eingabe = el("input");
	eingabe.placeholder = "Eigenen Punkt hinzufügen";
	const hinzu = el("button", "knopf voll", "Hinzufügen");
	hinzu.type = "submit";
	dazu.onsubmit = (e) => {
		e.preventDefault();
		const wert = eingabe.value.trim();
		if (!wert) return;
		const p = { x: wert, ok: false };
		d.punkte.push(p);
		liste.appendChild(zeile(p));
		eingabe.value = "";
		stand();
		Speicher.speichern();
	};
	dazu.append(eingabe, hinzu);

	karte.append(kopf, balken, liste, dazu);
	stand();
	return karte;
}

/* Text-Dokument mit Kopieren */
function dok(d) {
	const karte = el("div", "dok" + (d.absatz ? " absatz" : ""));
	karte.appendChild(el("h3", "", esc(d.titel)));
	d.zeilen.forEach((z) => karte.appendChild(z ? el("p", "", fett(z)) : el("div", "leer-zeile")));
	const knoepfe = el("div", "knoepfe");
	const kopieren = knopf("knopf voll", "Text kopieren", () => {
		const text = d.titel + "\n\n" + d.zeilen.join("\n" + (d.absatz ? "\n" : ""));
		inZwischenablage(text, () => {
			kopieren.textContent = "Kopiert";
			setTimeout(() => (kopieren.textContent = "Text kopieren"), 1600);
		});
	});
	knoepfe.appendChild(kopieren);
	karte.appendChild(knoepfe);
	return karte;
}

/* Foto aus dem Internet */
function foto(d) {
	const figur = el("figure", "foto");
	const img = el("img");
	img.alt = d.titel;
	img.loading = "lazy";
	img.referrerPolicy = "no-referrer";
	img.src = d.src;
	img.onerror = () => figur.remove();
	img.onclick = () => grossZeigen(d.src, d.titel);
	figur.appendChild(img);
	return figur;
}

/* Quelle einer Internet-Antwort */
function quelle(d) {
	const box = el("div", "quelle");
	const link = el(
		"a",
		"quelle-link",
		symbol("globus", 18) +
			"<span><b>Wikipedia" +
			(d.sprache === "en" ? " (englisch)" : "") +
			"</b>" +
			esc(d.titel) +
			"</span>" +
			symbol("pfeil", 18),
	);
	link.href = d.link;
	link.target = "_blank";
	link.rel = "noopener";
	box.appendChild(link);
	if (d.weitere && d.weitere.length) {
		const mehr = el("div", "quelle-mehr");
		mehr.appendChild(el("span", "", "Mehr dazu"));
		d.weitere.forEach((w) => mehr.appendChild(knopf("", esc(w.titel), () => senden("Suche " + w.titel))));
		box.appendChild(mehr);
	}
	return box;
}

function grossZeigen(src, titel) {
	$("grossBild").src = src;
	$("grossBild").alt = titel || "";
	$("gross").hidden = false;
}

function inZwischenablage(text, fertig) {
	function notfall() {
		const feldKopie = el("textarea");
		feldKopie.value = text;
		feldKopie.style.position = "fixed";
		feldKopie.style.opacity = "0";
		document.body.appendChild(feldKopie);
		feldKopie.select();
		try {
			document.execCommand("copy");
			fertig();
		} catch (e) {}
		feldKopie.remove();
	}
	try {
		navigator.clipboard.writeText(text).then(fertig, notfall);
	} catch (e) {
		notfall();
	}
}

// Eine Antwort als reinen Text (zum Kopieren und Vorlesen)
function alsText(blocks) {
	const ohneFett = (s) => String(s || "").replace(/\*\*/g, "");
	const zeilen = [];
	blocks.forEach((b) => {
		if (["p", "h", "formel"].includes(b.t)) zeilen.push(ohneFett(b.x));
		if (b.t === "ul" || b.t === "ol") b.l.forEach((p, i) => zeilen.push((b.t === "ol" ? i + 1 + ". " : "• ") + ohneFett(p)));
		if (b.t === "zitat") zeilen.push("„" + b.x + "“ — " + b.von);
		if (b.t === "zahl") zeilen.push(b.x + (b.u ? " (" + b.u + ")" : ""));
		if (b.t === "quiz") zeilen.push(b.d.titel, ...b.d.fragen.map((f, i) => i + 1 + ". " + f.q));
		if (b.t === "blatt") zeilen.push("Arbeitsblatt: " + b.d.titel, ...b.d.items.map((f, i) => i + 1 + ". " + f.q));
		if (b.t === "liste") zeilen.push(b.d.titel, ...b.d.punkte.map((p) => "☐ " + p.x));
		if (b.t === "text") zeilen.push(b.d.titel, "", ...b.d.zeilen.map(ohneFett));
		if (b.t === "bild") zeilen.push("[Bild: " + b.d.titel + "]");
		if (b.t === "quelle") zeilen.push("Quelle: " + b.d.link);
	});
	return zeilen.join("\n");
}

/* ---------- Nachrichten ---------- */

const verlauf = $("verlauf");
const rolle = $("rolle");
const feld = $("text");

function nachricht(n, mitAnimation) {
	// Deine Nachricht: Blase rechts
	if (n.rolle === "du") {
		const m = el("article", "msg du");
		const blase = el("div", "blase");
		blase.textContent = n.text;
		if (n.text.length > 600) blase.classList.add("lang");
		m.appendChild(blase);
		const leiste = el("div", "aktionen");
		leiste.append(
			aktionKnopf("kopieren", "Kopieren", (b) => kopiertZeigen(b, n.text)),
			aktionKnopf("bearbeiten", "Bearbeiten", () => bearbeiten(n)),
		);
		m.appendChild(leiste);
		return m;
	}

	// Antwort von Clarify: Text ohne Blase
	const m = el("article", "msg clarify");
	const inhalt = el("div", "inhalt");
	let anim = null;
	if (mitAnimation && !ruhig) {
		const z = zeichenZahl(n.blocks);
		anim = { t: 0, s: Math.max(1, Math.min(9, 1300 / Math.max(1, z))) };
	}
	n.blocks.forEach((b) => inhalt.appendChild(baue(b, anim)));
	m.appendChild(inhalt);

	const leiste = el("div", "aktionen");
	const gut = aktionKnopf("gut", "Gute Antwort", () => bewerten(n, "gut", gut, schlecht));
	const schlecht = aktionKnopf("schlecht", "Schlechte Antwort", () => bewerten(n, "schlecht", gut, schlecht));
	gut.classList.toggle("an", n.bewertung === "gut");
	schlecht.classList.toggle("an", n.bewertung === "schlecht");
	leiste.append(
		aktionKnopf("kopieren", "Kopieren", (b) => kopiertZeigen(b, alsText(n.blocks))),
		gut,
		schlecht,
		aktionKnopf("vorlesen", "Vorlesen", (b) => vorlesen(b, alsText(n.blocks))),
		aktionKnopf("nochmal", "Neu antworten", () => neuAntworten(n)),
	);
	blockAuf(leiste, anim);
	m.appendChild(leiste);

	m.dauer = anim ? anim.t : 0;
	return m;
}

function aktionKnopf(name, text, beiKlick) {
	const b = knopf("aktion", symbol(name, 18));
	b.setAttribute("aria-label", text);
	b.title = text;
	b.onclick = () => beiKlick(b);
	return b;
}

function kopiertZeigen(b, text) {
	inZwischenablage(text, () => {
		b.innerHTML = symbol("fertig", 18);
		setTimeout(() => (b.innerHTML = symbol("kopieren", 18)), 1500);
	});
}

function bewerten(n, wert, gut, schlecht) {
	n.bewertung = n.bewertung === wert ? "" : wert;
	gut.classList.toggle("an", n.bewertung === "gut");
	schlecht.classList.toggle("an", n.bewertung === "schlecht");
	Speicher.speichern();
}

function vorlesen(b, text) {
	if (!window.speechSynthesis) return;
	if (speechSynthesis.speaking) {
		speechSynthesis.cancel();
		document.querySelectorAll(".aktion.spricht").forEach((x) => x.classList.remove("spricht"));
		if (b.classList.contains("spricht")) return;
	}
	const stimme = new SpeechSynthesisUtterance(text);
	stimme.lang = "de-DE";
	stimme.onend = () => b.classList.remove("spricht");
	b.classList.add("spricht");
	speechSynthesis.speak(stimme);
}

// Deine Nachricht nochmal ändern: alles ab hier fliegt raus
function bearbeiten(n) {
	if (laeuft) return;
	const c = aktiverChat();
	const stelle = c.nachrichten.indexOf(n);
	if (stelle < 0) return;
	c.nachrichten = c.nachrichten.slice(0, stelle);
	Speicher.speichern();
	allesZeigen();
	feld.value = n.text;
	feldAnpassen();
	feld.focus();
}

// Eine Antwort neu erzeugen lassen
async function neuAntworten(n) {
	if (laeuft) return;
	const c = aktiverChat();
	const stelle = c.nachrichten.indexOf(n);
	const frage = c.nachrichten
		.slice(0, stelle)
		.reverse()
		.find((x) => x.rolle === "du");
	if (!frage) return;

	// Bei Bildern eine andere Variante malen
	const altesBild = n.blocks.find((b) => b.t === "bild");
	const altesElement = verlauf.children[stelle];
	laeuft = { abbruch: new AbortController() };
	knopfStand();

	const denkt = denktZeile("Denkt nach …");
	altesElement.replaceWith(denkt);
	let antwort = await antwortHolen(frage.text, denkt);
	if (altesBild) {
		antwort.blocks.forEach((b) => {
			if (b.t === "bild") b.d.seed = altesBild.d.seed + 1 + Math.floor(Math.random() * 999);
		});
	}
	const neu = { rolle: "clarify", blocks: antwort.blocks, zeit: Date.now(), aktion: antwort.aktion || null };
	c.nachrichten[stelle] = neu;
	antwortZeigen(c, neu, denkt);
}

/* ---------- Kopfzeile: Icon, Überschrift, Zusammenfassung ---------- */

function aktionenVon(c) {
	return (c.aktionen || []).concat(c.nachrichten.filter((n) => n.aktion).map((n) => n.aktion));
}

function aufzaehlen(liste) {
	if (liste.length <= 1) return liste.join("");
	return liste.slice(0, -1).join(", ") + " und " + liste[liste.length - 1];
}

function kopfBerechnen(c) {
	if (!c.nachrichten.length) return { titel: "Clarify", text: "Neuer Chat" };

	const alle = aktionenVon(c);
	const wichtig = alle.filter((a) => a.art !== "small");

	// Überschrift aus den Themen
	let titel;
	if (!wichtig.length) {
		titel = (alle.length ? alle[alle.length - 1].titel : "") || "Kleines Gespräch";
	} else {
		const themen = [];
		wichtig.forEach((a) => {
			if (a.thema && !themen.includes(a.thema)) themen.push(a.thema);
		});
		if (themen.length <= 1) titel = wichtig[wichtig.length - 1].titel || themen[0];
		else if (themen.length === 2) titel = themen[0] + " und " + themen[1];
		else titel = themen[0] + ", " + themen[1] + " und mehr";
	}
	if (titel.length > 52) titel = titel.slice(0, 52).replace(/\s\S*$/, "") + " …";

	// Zusammenfassung aus den Notizen
	const notizen = [];
	(wichtig.length ? wichtig : alle).forEach((a) => {
		if (a.notiz && !notizen.includes(a.notiz)) notizen.push(a.notiz);
	});
	let text;
	if (!notizen.length) text = "Ihr habt gerade angefangen.";
	else if (notizen.length <= 3) text = "Clarify hat " + aufzaehlen(notizen) + ".";
	else text = "Clarify hat " + notizen[0] + " und " + notizen[1] + ", zuletzt " + notizen[notizen.length - 1] + ".";

	return { titel, text };
}

let kopfUhr = null;

function kopfZeigen(c, mitAnimation) {
	const k = kopfBerechnen(c);
	clearTimeout(kopfUhr);
	const titel = $("titel");
	const text = $("zusammenfassung");
	const neu = k.titel !== titel.dataset.wert || k.text !== text.dataset.wert;
	titel.dataset.wert = k.titel;
	text.dataset.wert = k.text;

	if (mitAnimation && neu && !ruhig) {
		titel.textContent = "";
		text.textContent = "";
		const schritt = Math.max(4, Math.min(16, 900 / (k.titel.length + k.text.length)));
		const ende = tippe(titel, k.titel, 0, schritt * 1.4);
		tippe(text, k.text, ende * 0.6, schritt);
		kopfUhr = setTimeout(
			() => {
				titel.textContent = k.titel;
				text.textContent = k.text;
			},
			ende + k.text.length * schritt + 600,
		);
	} else {
		titel.textContent = k.titel;
		text.textContent = k.text;
	}
	text.title = k.text;
	c.titel = k.titel;
	c.text = k.text;
	document.title = c.nachrichten.length ? k.titel + " – Clarify" : "Clarify";
	kreisZeigen(c);
}

function kreisZeigen(c) {
	const kreis = $("kreis");
	kreis.innerHTML = icon(c.icon, c.farbe, 28);
	kreis.style.background = c.farbe + "33";
	kreis.style.borderColor = c.farbe + "55";
}

/* ---------- Leerer Chat: Begrüßung ---------- */

const VORSCHLAEGE = [
	["klemmbrett", "Test über Bruchrechnung"],
	["pinsel", "Male einen Leuchtturm bei Sonnenuntergang"],
	["uebersetzen", "12 Englisch-Vokabeln zum Üben"],
	["stift", "Gedicht über den Herbst"],
	["kalender", "Plane meine Woche"],
	["globus+lupe", "Suche im Internet: Eiffelturm"],
	["gluehbirne", "Wie entsteht ein Regenbogen?"],
	["rechner", "Löse 3x + 5 = 20"],
	["rakete", "Male das Weltall mit Saturn"],
	["dna", "Test über Biologie"],
	["smiley", "Erzähl mir einen Witz"],
	["koffer", "Packliste für den Urlaub"],
];

function leerZeigen(c) {
	$("leerIcon").innerHTML = icon(c.icon, c.farbe, 44);
	$("leerIcon").style.background = c.farbe + "26";
	const name = (Gedaechtnis.d.name || "").trim();
	const gruss = "Hallo" + (name ? " " + name : "") + ", was steht an?";
	const h = $("gruss");
	h.textContent = "";
	if (ruhig) h.textContent = gruss;
	else tippe(h, gruss, 80, 22);

	const box = $("vorschlaege");
	box.innerHTML = "";
	const auswahl = R.mix(VORSCHLAEGE).slice(0, 4);
	auswahl.forEach(([name, text], i) => {
		const b = knopf("", icon(name, ICON_FARBEN[(i * 7 + 3) % 29], 22) + "<span>" + esc(text) + "</span>", () => senden(text));
		box.appendChild(b);
	});
}

/* ---------- Alles neu zeichnen ---------- */

function allesZeigen() {
	let c = aktiverChat();
	if (!c) c = neuerChat();
	verlauf.innerHTML = "";
	c.nachrichten.forEach((n) => verlauf.appendChild(nachricht(n, false)));
	const leer = !c.nachrichten.length;
	$("leer").hidden = !leer;
	document.body.classList.toggle("ist-leer", leer);
	if (leer) leerZeigen(c);
	kopfZeigen(c, false);
	chatsZeigen();
	rolle.scrollTop = leer ? 0 : rolle.scrollHeight;
}

/* ---------- Senden ---------- */

let laeuft = null; // gerade beschäftigt? { abbruch, timer, element }

function denktZeile(text) {
	const m = el("article", "msg clarify");
	m.appendChild(el("div", "denkt", "<i></i><span>" + esc(text) + "</span>"));
	return m;
}

// Clarify fragen – und wenn nötig im Internet nachsehen
async function antwortHolen(text, denkt) {
	let antwort;
	try {
		antwort = Clarify.antworte(text);
	} catch (e) {
		console.error(e);
		antwort = {
			blocks: [{ t: "p", x: "Da ist bei mir etwas schiefgelaufen. Formuliere es bitte etwas anders – ich versuche es dann nochmal." }],
		};
	}
	if (!antwort) antwort = { blocks: [{ t: "p", x: "Schreib mir einfach, was du brauchst." }] };

	await warte(ruhig ? 60 : Math.min(600, 240 + text.length * 3));

	if (antwort.web && Internet.an && laeuft && !laeuft.gestoppt) {
		denkt.querySelector("span").textContent = "Durchsucht das Web …";
		denkt.firstChild.classList.add("web");
		const ergebnis = await Internet.suche(antwort.web.q, laeuft.abbruch.signal);
		if (ergebnis && !laeuft.gestoppt) antwort = Clarify.webAntwort(ergebnis, antwort.web);
	}
	return antwort;
}

async function senden(text) {
	text = (text || "").trim();
	if (!text || laeuft) return;
	let c = aktiverChat();
	if (!c) c = neuerChat();

	laeuft = { abbruch: new AbortController() };
	$("leer").hidden = true;
	document.body.classList.remove("ist-leer");

	const du = { rolle: "du", text, zeit: Date.now() };
	c.nachrichten.push(du);
	const m = nachricht(du, false);
	verlauf.appendChild(m);
	feld.value = "";
	feldAnpassen();

	const denkt = denktZeile("Denkt nach …");
	verlauf.appendChild(denkt);
	rolle.scrollTo({ top: Math.max(0, m.offsetTop - 90), behavior: ruhig ? "auto" : "smooth" });

	const antwort = await antwortHolen(text, denkt);
	const n = { rolle: "clarify", blocks: antwort.blocks, zeit: Date.now(), aktion: antwort.aktion || null };
	c.nachrichten.push(n);

	// Beim ersten Mal ein passendes Icon suchen
	if (!c.iconFest && c.nachrichten.length <= 2) {
		const passend = iconFuerText(text + " " + (n.aktion ? n.aktion.thema || "" : ""));
		if (passend) c.icon = passend;
	}
	antwortZeigen(c, n, denkt);
}

function antwortZeigen(c, n, denkt) {
	c.zeit = Date.now();
	Speicher.daten.liste = [c].concat(Speicher.daten.liste.filter((x) => x.id !== c.id));
	Speicher.speichern();

	const animieren = !laeuft.gestoppt;
	const m = nachricht(n, animieren);
	denkt.replaceWith(m);
	laeuft.element = m;
	kopfZeigen(c, true);
	chatsZeigen();
	Speicher.speichern();
	laeuft.timer = setTimeout(fertig, m.dauer + 450);
}

function fertig() {
	if (!laeuft) return;
	clearTimeout(laeuft.timer);
	if (laeuft.element) aufraeumen(laeuft.element);
	laeuft = null;
	knopfStand();
}

// Stopp-Knopf: Suche abbrechen oder Text sofort ganz zeigen
function stoppen() {
	if (!laeuft) return;
	laeuft.gestoppt = true;
	laeuft.abbruch.abort();
	if (laeuft.element) fertig();
}

/* ---------- Eingabefeld ---------- */

const sendeKnopf = $("senden");

function feldAnpassen() {
	feld.style.height = "auto";
	feld.style.height = Math.min(220, feld.scrollHeight) + "px";
	knopfStand();
}

function knopfStand() {
	sendeKnopf.classList.toggle("stopp-an", !!laeuft);
	sendeKnopf.setAttribute("aria-label", laeuft ? "Stoppen" : "Senden");
	sendeKnopf.disabled = !laeuft && !feld.value.trim();
}

feld.addEventListener("input", feldAnpassen);
feld.addEventListener("keydown", (e) => {
	if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
		e.preventDefault();
		senden(feld.value);
	}
});
$("form").addEventListener("submit", (e) => {
	e.preventDefault();
	if (laeuft) stoppen();
	else senden(feld.value);
});

/* ---------- Seitenleiste mit allen Chats ---------- */

function schublade(auf) {
	document.body.classList.toggle("schublade-auf", auf);
	if (auf) {
		$("chatSuche").value = "";
		chatsZeigen();
	}
}

function chatsZeigen() {
	const nav = $("chats");
	nav.innerHTML = "";
	const suche = norm($("chatSuche").value || "").trim();
	const liste = Speicher.daten.liste.filter((c) => {
		if (!c.nachrichten.length && c.id !== Speicher.daten.aktiv) return false;
		if (!suche) return true;
		const inhalt = norm((c.titel || "") + " " + c.nachrichten.map((n) => n.text || "").join(" "));
		return inhalt.includes(suche);
	});
	if (!liste.length) nav.appendChild(el("p", "nichts", "Keine Chats gefunden."));

	liste.forEach((c) => {
		const titel = c.nachrichten.length && c.titel ? c.titel : "Neuer Chat";
		const b = knopf(
			"zeile" + (c.id === Speicher.daten.aktiv ? " aktiv" : ""),
			'<span class="mini" style="background:' + c.farbe + '2e">' + icon(c.icon, c.farbe, 20) + "</span><span>" + esc(titel) + "</span>",
			() => {
				Speicher.daten.aktiv = c.id;
				Speicher.speichern();
				allesZeigen();
				schublade(false);
			},
		);
		nav.appendChild(b);
	});

	const fuss = $("schubladeFuss");
	fuss.innerHTML = "";
	fuss.append(
		knopf("zeile", symbol("gehirn") + "<span>Was Clarify sich merkt</span>", () => {
			schublade(false);
			senden("Was weißt du alles?");
		}),
		knopf("zeile", symbol("globus") + '<span>Internetsuche</span><i class="schalter' + (Internet.an ? " an" : "") + '"></i>', () => {
			Internet.umschalten();
			chatsZeigen();
		}),
	);
}

$("kreis").onclick = () => schublade(true);
$("schleier").onclick = () => schublade(false);
$("chatSuche").addEventListener("input", chatsZeigen);

function neuerChatKlick() {
	if (laeuft) stoppen();
	const c = aktiverChat();
	if (!c || c.nachrichten.length) neuerChat();
	allesZeigen();
	schublade(false);
	menueZu();
	feld.focus();
}
$("neu").onclick = neuerChatKlick;
$("neu2").onclick = neuerChatKlick;

/* ---------- Menü hinter den drei Punkten ---------- */

function menueZu() {
	$("menue").hidden = true;
}

$("mehr").onclick = (e) => {
	e.stopPropagation();
	const menue = $("menue");
	if (!menue.hidden) return menueZu();
	const c = aktiverChat();
	menue.innerHTML = "";

	const loeschen = knopf("zeile rot", symbol("loeschen") + "<span>Chat löschen</span>");
	loeschen.onclick = (ev) => {
		ev.stopPropagation();
		if (!loeschen.classList.contains("sicher")) {
			loeschen.classList.add("sicher");
			loeschen.lastChild.textContent = "Wirklich löschen?";
			return;
		}
		Speicher.daten.liste = Speicher.daten.liste.filter((x) => x.id !== c.id);
		const rest = Speicher.daten.liste.find((x) => x.nachrichten.length);
		if (rest) Speicher.daten.aktiv = rest.id;
		else neuerChat();
		Speicher.speichern();
		menueZu();
		allesZeigen();
	};

	menue.append(
		knopf("zeile", symbol("globus") + '<span>Internetsuche</span><i class="schalter' + (Internet.an ? " an" : "") + '"></i>', (ev) => {
			ev.stopPropagation();
			Internet.umschalten();
			ev.currentTarget.querySelector(".schalter").classList.toggle("an", Internet.an);
			chatsZeigen();
		}),
		knopf("zeile", symbol("icon") + "<span>Icon ändern</span>", () => {
			menueZu();
			iconFensterZeigen();
		}),
		knopf("zeile", symbol("gehirn") + "<span>Was Clarify sich merkt</span>", () => {
			menueZu();
			senden("Was weißt du alles?");
		}),
		knopf("zeile", symbol("kopieren") + "<span>Chat kopieren</span>", (ev) => {
			const knopfDa = ev.currentTarget;
			const text = c.nachrichten.map((n) => (n.rolle === "du" ? "Du: " + n.text : "Clarify: " + alsText(n.blocks))).join("\n\n");
			inZwischenablage(text, () => {
				knopfDa.lastChild.textContent = "Kopiert";
				setTimeout(menueZu, 700);
			});
		}),
		el("div", "trenner"),
		loeschen,
	);
	menue.hidden = false;
};

document.addEventListener("click", (e) => {
	if (!$("menue").hidden && !$("menue").contains(e.target)) menueZu();
});

/* ---------- Werkzeuge hinter dem Plus ---------- */

const WERKZEUGE = [
	["bild", "Bild erstellen", "Male "],
	["klemmbrett", "Test erstellen", "Erstelle einen Test über "],
	["checkliste", "Aufgaben zum Üben", "Erstelle 10 Aufgaben zu "],
	["stift", "Text schreiben", "Schreibe ein Gedicht über "],
	["kalender", "Plan machen", "Plane "],
	["dokument", "Zusammenfassen", "Fasse zusammen: "],
	["globus+lupe", "Im Web suchen", "Suche im Internet nach "],
	["gluehbirne", "Erklären", "Erkläre "],
	["rechner", "Rechnen", "Berechne "],
	["uebersetzen", "Übersetzen", "Übersetze ins Englische: "],
];

function auswahl(auf) {
	$("auswahl").hidden = !auf;
	document.body.classList.toggle("auswahl-auf", auf);
}

WERKZEUGE.forEach(([name, text, anfang], i) => {
	const farbe = ICON_FARBEN[(i * 3) % 29];
	const b = knopf(
		"werkzeug",
		'<span class="mini" style="background:' + farbe + '26">' + icon(name, farbe, 24) + "</span><span>" + esc(text) + "</span>",
		() => {
			auswahl(false);
			feld.value = anfang;
			feldAnpassen();
			feld.focus();
			try {
				feld.setSelectionRange(anfang.length, anfang.length);
			} catch (e) {}
		},
	);
	$("auswahlListe").appendChild(b);
});

$("plus").onclick = () => auswahl($("auswahl").hidden);

/* ---------- Fenster: Icon wählen ---------- */

function iconFensterZeigen() {
	const c = aktiverChat();
	const farben = $("farben");
	const gitter = $("iconGitter");

	function zeichnen() {
		farben.innerHTML = "";
		ICON_FARBEN.forEach((f) => {
			const b = knopf("farbe" + (f === c.farbe ? " an" : ""), "", () => {
				c.farbe = f;
				Speicher.speichern();
				kreisZeigen(c);
				if (!c.nachrichten.length) leerZeigen(c);
				zeichnen();
			});
			b.style.background = f;
			b.setAttribute("aria-label", "Farbe " + f);
			farben.appendChild(b);
		});

		let html = "";
		ICON_NAMEN.forEach((name) => {
			html +=
				'<button type="button" class="wahl' +
				(name === c.icon ? " an" : "") +
				'" data-name="' +
				name +
				'" title="' +
				name.replace("+", " + ") +
				'">' +
				icon(name, c.farbe, 30) +
				"</button>";
		});
		gitter.innerHTML = html;
	}

	gitter.onclick = (e) => {
		const b = e.target.closest(".wahl");
		if (!b) return;
		c.icon = b.dataset.name;
		c.iconFest = true;
		Speicher.speichern();
		kreisZeigen(c);
		chatsZeigen();
		if (!c.nachrichten.length) leerZeigen(c);
		$("iconFenster").hidden = true;
	};

	zeichnen();
	$("iconFenster").hidden = false;
}

$("iconZu").onclick = () => ($("iconFenster").hidden = true);
$("iconFenster").onclick = (e) => {
	if (e.target.id === "iconFenster") $("iconFenster").hidden = true;
};

/* ---------- Großansicht und Tasten ---------- */

$("grossZu").onclick = () => ($("gross").hidden = true);
$("gross").onclick = (e) => {
	if (e.target.id === "gross") $("gross").hidden = true;
};

document.addEventListener("keydown", (e) => {
	if (e.key !== "Escape") return;
	$("gross").hidden = true;
	$("iconFenster").hidden = true;
	menueZu();
	auswahl(false);
	schublade(false);
});

document.addEventListener("click", (e) => {
	if (!$("auswahl").hidden && !$("auswahl").contains(e.target) && !$("plus").contains(e.target)) auswahl(false);
});

/* ---------- Start ---------- */

// Leere Chats von früher aufräumen
Speicher.daten.liste = Speicher.daten.liste.filter((c) => c.nachrichten.length || c.id === Speicher.daten.aktiv);
allesZeigen();
knopfStand();
