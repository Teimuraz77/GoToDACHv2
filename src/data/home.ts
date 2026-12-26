// All copy for the homepage: English, German. Rule: about 70% problem, 20% solution, 10% price.
// Story order (STORIFY, Chris Hewitt): someone and tension (hero), obstacle and risk (problem), intervention and future you (last step, offer).
const en = {
	meta: {
		title: 'B2B appointment setting in Germany & DACH | GoToDACH',
		text: 'B2B appointment setting in Germany, Austria and Switzerland: 60 companies, 4 weeks, at least 3 qualified meetings, or you get 4 more weeks free.',
	},
	nav: { problem: 'The problem', offer: 'Offer', faq: 'FAQ', cta: 'Book a call' },
	hero: {
		title: ['Your team is ready to sell in DACH.', 'Your pipeline isn’t.'],
		text: 'Your product sells at home. Then someone asks how Germany is going, and you change the subject.',
		cta: 'Book a 20-minute call',
		hook: 'Free on the call: I research three of your targets live.',
		promise: 'At least 3 qualified meetings in 4 weeks. If not, I work 4 more weeks for free, once.',
		cv: '15+ years in B2B sales, including IBM and Salesforce.',
	},
	problem: {
		cost: 'You can’t tell if DACH is a bad market or a market nobody has worked properly yet.',
		list: [
			['A German appointment setter takes months', 'To hire, to train, to ramp. All that before you know whether DACH works for you at all.'],
			['Lead generation agencies book meetings, not buyers', 'A monthly bill for a full calendar of people who have no say in it.'],
			['The board wants DACH pipeline', 'One more empty quarter and DACH goes down as a failed test, before anyone really tested it.'],
		],
		title: 'Where your DACH pipeline leaks',
		steps: [
			['Today, you pick 60 companies.', 'Your best closers build the list. Every hour they spend on it is an hour they aren’t closing.'],
			['You write to all of them.', 'In English, to people who would rather buy in German. And with no reason to answer now: your “quick question” looks like every other one that week.'],
			['Almost all stay dark.', 'A few write back: “Send me some information.” Or you reached the wrong person. Your calendar stays empty, and you don’t know why.'],
			['With me as your setter, at least three light up.', 'Now your closers are talking to people who decide or have a real say. The next time someone asks about Germany, you tell them what buyers there said.'],
		],
		replies: ['“Send me some information”', '“Not my area”', '“Not now”'],
		meeting: 'Meeting',
		note: 'Illustration. The map shows cities, not real customers.',
	},
	offer: {
		setter: {
			name: 'B2B appointment setting: Temo as your setter',
			title: '60 companies, 4 weeks, at least 3 qualified meetings',
			list: ['I check every message, send it and work every reply', 'We talk once a week: who replied and what we change', 'You keep it all, plus 200 Lassolo credits'],
			price: '1,440 €',
			priceNote: 'pilot price for the first 3 clients, then 2,690 €. Plus VAT for clients in Germany.',
			cta: 'Book a 20-minute call',
			extra: 'Qualified means a held call with someone who decides on the purchase or directly influences it. Fewer than 3, and you get 4 more weeks free, once.',
		},
		diy: {
			name: 'Lassolo, with your own team',
			title: 'My tool finds the reason to write and drafts it in German. Your team sends it.',
			price: 'from 9 €',
			priceNote: 'one-off, first 3 credits free',
			cta: 'Try Lassolo free',
		},
	},
	faqTitle: 'Questions',
	example: {
		q: 'What does such a message look like?',
		note: 'Illustration with an invented company.',
		reason: 'Reason: the company opened a second warehouse near Leipzig last month and is hiring 40 people for it.',
		de: 'Guten Tag Frau Berger,\nherzlichen Glückwunsch zum neuen Lager bei Leipzig. Mehr Fläche heißt meist auch mehr Touren, die geplant werden wollen. Wir helfen Logistikern, diese Planung in Tagen statt Wochen aufzusetzen. Hätten Sie nächste Woche 15 Minuten?',
		own: 'In English: Hello Ms Berger, congratulations on the new warehouse near Leipzig. More space usually means more routes to plan. We help logistics companies set up that planning in days instead of weeks. Would you have 15 minutes next week?',
	},
	who: {
		q: 'Who is this for?',
		a: 'B2B and SaaS companies that want meetings in Germany, Austria or Switzerland and have no sales team there yet. If you need the whole market entry, start with the go-to-market packages.',
		link: 'See the go-to-market packages',
	},
	faqs: [
		{ q: 'Is cold outreach in Germany legal?', a: 'It depends on the channel. Cold email needs consent, even between businesses. Before we start, you get a one-page note on which channels we use and on what legal basis.' },
		{ q: 'Who sends the messages, and do I approve them?', a: 'You approve them in batches of 15. If I hear nothing for three working days, the batch counts as approved and goes out. I write either openly as GoToDACH, from my own domain, or from a mailbox you set up for me, ideally on a separate subdomain. LinkedIn messages always come from my own profile.' },
		{ q: 'What happens after the four weeks?', a: 'You keep all research, messages and replies, plus 200 Lassolo credits, so you can carry on yourself. A second round is possible, but never automatic.' },
	],
	demo: {
		title: 'Book your 20 minutes.',
		text: 'Name up to three companies you want to reach. I’ll research them live on the call. You keep the results, whether you hire me or not.',
		mail: 'Or write to',
		name: 'Your name', email: 'Work email', targets: 'Up to three target companies (optional)',
		send: 'Request the call', use: 'Used only to prepare the call.', privacy: 'Privacy policy', trap: 'Do not fill',
	},
	links: { about: '/about/', privacy: '/privacy/', thanks: '/thanks/', gtm: '/go-to-market/' },
	form: 'demo',
	cities: ['Leipzig', 'Stuttgart', 'Vienna'],
};

const de: typeof en = {
	meta: {
		title: 'B2B-Terminvereinbarung im DACH-Raum | GoToDACH',
		text: 'B2B-Terminvereinbarung in Deutschland, Österreich und der Schweiz: 60 Firmen, 4 Wochen, mindestens 3 qualifizierte Termine, sonst 4 weitere Wochen gratis.',
	},
	nav: { problem: 'Das Problem', offer: 'Angebot', faq: 'FAQ', cta: 'Gespräch buchen' },
	hero: {
		title: ['Ihr Team ist bereit, in DACH zu verkaufen.', 'Ihre Pipeline noch nicht.'],
		text: 'Zu Hause verkauft sich Ihr Produkt. Dann fragt jemand, wie es in Deutschland läuft, und Sie wechseln das Thema.',
		cta: '20-Minuten-Gespräch buchen',
		hook: 'Gratis im Gespräch: Ich recherchiere live drei Ihrer Zielfirmen.',
		promise: 'Mindestens 3 qualifizierte Termine in 4 Wochen. Sonst arbeite ich einmalig 4 weitere Wochen gratis.',
		cv: 'Über 15 Jahre B2B-Vertrieb, unter anderem bei IBM und Salesforce.',
	},
	problem: {
		cost: 'Sie wissen nicht, ob DACH ein schlechter Markt ist oder ob ihn nur noch niemand richtig bearbeitet hat.',
		list: [
			['Ein eigener Setter für Termine braucht Monate', 'Suchen, einarbeiten, hochfahren. Und das alles, bevor Sie wissen, ob DACH für Sie überhaupt funktioniert.'],
			['Agenturen für Leadgenerierung buchen Termine, keine Käufer', 'Jeden Monat eine Rechnung für einen vollen Kalender mit Leuten, die nichts mitzuentscheiden haben.'],
			['Die Geschäftsführung will DACH-Pipeline', 'Noch ein leeres Quartal, und DACH gilt als gescheitert, bevor es jemand richtig getestet hat.'],
		],
		title: 'Wo Ihre DACH-Pipeline Kunden verliert',
		steps: [
			['Heute wählen Sie 60 Firmen.', 'Ihre besten Verkäufer bauen die Liste. Jede Stunde, die sie damit verbringen, fehlt beim Abschluss.'],
			['Sie schreiben alle an.', 'Auf Englisch, an Leute, die lieber auf Deutsch kaufen. Und ohne Grund, jetzt zu antworten: Ihre „kurze Frage“ sieht aus wie jede andere in dieser Woche.'],
			['Fast alle bleiben dunkel.', 'Ein paar schreiben zurück: „Schicken Sie mir Infos.“ Oder es war die falsche Person. Ihr Kalender bleibt leer, und Sie wissen nicht, warum.'],
			['Mit mir als Setter leuchten mindestens drei auf.', 'Jetzt sprechen Ihre Verkäufer mit Leuten, die entscheiden oder mitentscheiden. Fragt wieder jemand nach Deutschland, erzählen Sie, was die Käufer dort gesagt haben.'],
		],
		replies: ['„Schicken Sie mir Infos“', '„Nicht zuständig“', '„Nicht jetzt“'],
		meeting: 'Termin',
		note: 'Veranschaulichung. Die Karte zeigt Städte, keine echten Kunden.',
	},
	offer: {
		setter: {
			name: 'B2B-Terminvereinbarung: Temo als Ihr Setter',
			title: '60 Firmen, 4 Wochen, mindestens 3 qualifizierte Termine',
			list: ['Ich prüfe jede Nachricht, versende sie und bearbeite jede Antwort', 'Wir sprechen einmal pro Woche: wer geantwortet hat und was wir ändern', 'Sie behalten alles, dazu 200 Lassolo-Credits'],
			price: '1.440 €',
			priceNote: 'Pilotpreis für die ersten 3 Kunden, danach 2.690 €. Für Kunden in Deutschland zzgl. USt.',
			cta: '20-Minuten-Gespräch buchen',
			extra: 'Qualifiziert heißt: ein geführtes Gespräch mit jemandem, der über den Kauf entscheidet oder ihn direkt beeinflusst. Bei weniger als 3 bekommen Sie einmalig 4 weitere Wochen gratis.',
		},
		diy: {
			name: 'Lassolo, mit Ihrem eigenen Team',
			title: 'Mein Tool findet den Anlass und entwirft die Nachricht auf Deutsch. Ihr Team verschickt sie.',
			price: 'ab 9 €',
			priceNote: 'einmalig, die ersten 3 Credits sind gratis',
			cta: 'Lassolo kostenlos testen',
		},
	},
	faqTitle: 'Fragen',
	example: {
		q: 'Wie sieht so eine Nachricht aus?',
		note: 'Veranschaulichung mit einer erfundenen Firma.',
		reason: 'Anlass: Die Firma hat letzten Monat ein zweites Lager bei Leipzig eröffnet und stellt dafür 40 Leute ein.',
		de: 'Guten Tag Frau Berger,\nherzlichen Glückwunsch zum neuen Lager bei Leipzig. Mehr Fläche heißt meist auch mehr Touren, die geplant werden wollen. Wir helfen Logistikern, diese Planung in Tagen statt Wochen aufzusetzen. Hätten Sie nächste Woche 15 Minuten?',
		own: '',
	},
	who: {
		q: 'Für wen ist das?',
		a: 'Für B2B- und SaaS-Firmen, die Termine in Deutschland, Österreich oder der Schweiz wollen und dort noch kein Vertriebsteam haben. Wenn es um den ganzen Markteintritt geht, passen die Go-to-Market-Pakete besser.',
		link: 'Zu den Go-to-Market-Paketen',
	},
	faqs: [
		{ q: 'Ist Kaltakquise in Deutschland legal?', a: 'Das hängt vom Kanal ab. Kalte E-Mails brauchen eine Einwilligung, auch zwischen Firmen. Vor dem Start bekommen Sie eine einseitige Notiz, welche Kanäle wir nutzen und auf welcher Rechtsgrundlage.' },
		{ q: 'Wer versendet die Nachrichten, und gebe ich sie frei?', a: 'Sie geben sie in Paketen zu je 15 frei. Höre ich drei Werktage lang nichts, gilt das Paket als freigegeben und geht raus. Ich schreibe entweder offen als GoToDACH, von meiner eigenen Domain, oder aus einem Postfach, das Sie mir einrichten, am besten auf einer eigenen Subdomain. LinkedIn-Nachrichten kommen immer von meinem eigenen Profil.' },
		{ q: 'Was passiert nach den vier Wochen?', a: 'Sie behalten alle Recherchen, Nachrichten und Antworten, dazu 200 Lassolo-Credits, damit Sie selbst weitermachen können. Eine zweite Runde ist möglich, aber nie automatisch.' },
	],
	demo: {
		title: '20-Minuten-Gespräch buchen.',
		text: 'Nennen Sie bis zu drei Firmen, die Sie erreichen wollen. Ich recherchiere sie live im Gespräch. Die Ergebnisse behalten Sie, auch wenn Sie mich nicht beauftragen.',
		mail: 'Oder schreiben Sie an',
		name: 'Ihr Name', email: 'Geschäftliche E-Mail', targets: 'Bis zu drei Zielfirmen (optional)',
		send: 'Gespräch anfragen', use: 'Nur zur Vorbereitung des Gesprächs.', privacy: 'Datenschutzerklärung', trap: 'Bitte nicht ausfüllen',
	},
	links: { about: '/de/ueber-temo/', privacy: '/de/datenschutz/', thanks: '/de/danke/', gtm: '/de/go-to-market/' },
	form: 'demo-de',
	cities: ['Leipzig', 'Stuttgart', 'Wien'],
};

export const home = { en, de };
