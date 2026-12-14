/* =========================================================
   Clarify – Internet
   Wenn Clarify etwas nicht selbst weiß, schlägt es bei
   Wikipedia nach. Das kann man im ⋯-Menü ausschalten.
   ========================================================= */

const Internet = {
	// Ist die Suche eingeschaltet? (wird auf dem Gerät gespeichert)
	an: true,

	laden() {
		try {
			this.an = localStorage.getItem("clarify-internet") !== "aus";
		} catch (e) {}
	},

	umschalten() {
		this.an = !this.an;
		try {
			localStorage.setItem("clarify-internet", this.an ? "an" : "aus");
		} catch (e) {}
	},

	// Frage aufräumen: "Was ist ein Schwarzes Loch?" → "Schwarzes Loch"
	aufraeumen(frage) {
		let q = String(frage)
			.replace(/[„“"»«?!.]/g, " ")
			.replace(/\s+/g, " ")
			.trim();
		const weg = [
			/^(bitte\s+)?(such|suche|google|googel|recherchiere|finde|schau|schlag)(\s+mal)?(\s+bitte)?(\s+im\s+(internet|web|netz))?(\s+nach)?(\s+(über|ueber|zu|nach))?\s+/i,
			/^(im\s+(internet|web|netz)\s+)/i,
			/^(erkläre|erklaere|erklär|erklaer)(\s+mir)?(\s+bitte)?\s+/i,
			/^(was|wer|wie|wo|wann|warum|wieso|weshalb|welche[rsmn]?)\s+(ist|sind|war|waren|bedeutet|heißt|heisst|funktioniert|entsteht|entstehen|liegt|lebt|hat|macht)\s+/i,
			/^(wie|wo)\s+(hoch|groß|gross|alt|lang|weit|schwer|tief|schnell|viele?)\s+(ist|sind|war|waren|wird)\s+/i,
			/^(was\s+weißt\s+du\s+(über|ueber)|was\s+weisst\s+du\s+(über|ueber)|erzähl\s+mir\s+(was|etwas)\s+(über|ueber))\s+/i,
			/^(der|die|das|ein|eine|einen|den|dem)\s+/i,
		];
		for (let i = 0; i < 3; i++) {
			for (const r of weg) q = q.replace(r, "");
		}
		q = q.replace(/\s+(nach|bitte|im internet|im web|auf wikipedia)$/i, "").trim();
		return q || String(frage).trim();
	},

	// Daten von einer Adresse holen, mit Zeitlimit
	async holen(adresse, abbruch) {
		const zeit = new AbortController();
		const uhr = setTimeout(() => zeit.abort(), 8000);
		if (abbruch) abbruch.addEventListener("abort", () => zeit.abort());
		try {
			const antwort = await fetch(adresse, { signal: zeit.signal });
			if (!antwort.ok) return null;
			return await antwort.json();
		} catch (e) {
			return null;
		} finally {
			clearTimeout(uhr);
		}
	},

	// In einer Sprache suchen ("de" oder "en")
	async wikipedia(q, sprache, abbruch) {
		const adresse =
			"https://" +
			sprache +
			".wikipedia.org/w/api.php?" +
			new URLSearchParams({
				action: "query",
				format: "json",
				origin: "*",
				generator: "search",
				gsrsearch: q,
				gsrlimit: "6",
				prop: "extracts|pageimages|info",
				exintro: "1",
				explaintext: "1",
				exlimit: "max",
				piprop: "thumbnail",
				pithumbsize: "900",
				inprop: "url",
				redirects: "1",
			}).toString();

		const daten = await this.holen(adresse, abbruch);
		if (!daten || !daten.query || !daten.query.pages) return null;

		const seiten = Object.values(daten.query.pages).sort((a, b) => (a.index || 0) - (b.index || 0));

		// Begriffsklärungen und leere Seiten überspringen
		const gut = seiten.filter((s) => {
			const text = (s.extract || "").trim();
			return text.length > 80 && !/(steht für|bezeichnet|may refer to|refers to):?\s*$/i.test(text.split("\n")[0]);
		});
		if (!gut.length) return null;

		const haupt = gut[0];
		return {
			titel: haupt.title,
			text: this.kuerzen(haupt.extract),
			bild: haupt.thumbnail ? haupt.thumbnail.source : "",
			link: haupt.fullurl || "https://" + sprache + ".wikipedia.org/wiki/" + encodeURIComponent(haupt.title),
			sprache: sprache,
			weitere: gut.slice(1, 4).map((s) => ({ titel: s.title, link: s.fullurl })),
		};
	},

	// Höchstens etwa 900 Zeichen, an einem Satzende abgeschnitten
	kuerzen(text) {
		text = String(text || "")
			.replace(/\s*\([^()]*\)/g, (m) => (m.length > 60 ? "" : m))
			.replace(/\n+/g, "\n")
			.trim();
		if (text.length <= 900) return text;
		const stueck = text.slice(0, 900);
		const ende = Math.max(stueck.lastIndexOf(". "), stueck.lastIndexOf(".\n"));
		return ende > 200 ? stueck.slice(0, ende + 1) : stueck + " …";
	},

	// Die eigentliche Suche: erst Deutsch, dann Englisch
	async suche(frage, abbruch) {
		if (!this.an) return null;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return null;
		const q = this.aufraeumen(frage);
		if (q.length < 2) return null;
		return (await this.wikipedia(q, "de", abbruch)) || (await this.wikipedia(q, "en", abbruch));
	},
};

Internet.laden();
