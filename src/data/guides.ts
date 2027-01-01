// Guides, one per search intent. English and German. Every figure needs a source in `sources`.
import type { Lang } from '../i18n/ui';
import { home } from './home';

interface Section {
	title: string;
	text?: string[];
	list?: string[];
	table?: { head: string[]; rows: string[][] };
	link?: { label: string; href: string };
}

export interface Guide {
	slug: string;
	short: string; // footer link
	meta: { title: string; text: string };
	h1: string;
	lede: string;
	sections: Section[];
	sources: [string, string][];
	updated?: string; // only if newer than `updated` below
}

export const updated = '2026-12-23';

// Offer terms come from the homepage, so price and conditions live in one place.
const en = home.en.offer.setter;
const de = home.de.offer.setter;

// Deel partner link: once Temo is accepted, paste the PartnerStack link here and set partner to true.
// The "Advertising" note and rel="sponsored" then appear on their own.
export const deel = { href: 'https://www.deel.com/hiring/employees/germany/', partner: false };

const eorLinks = {
	maxfeld: 'https://maxfeld.legal/en/insights/employer-of-record-germany-legal-risks/',
	orrick: 'https://www.orrick.com/en/Insights/2023/11/Employers-of-Record-EORs-in-Germany-What-You-Need-to-Know',
	law: 'https://www.gesetze-im-internet.de/a_g/BJNR113930972.html',
	own: 'https://www.sandsconsult.com/knowledge/employer-of-record-germany-own-entity/',
	price: 'https://www.deel.com/pricing/',
	// Keep the plain page here, never the partner link: sources carry no advertising note.
	germany: 'https://www.deel.com/hiring/employees/germany/',
	licence: 'https://deel.com/blog/aug-license-germany-hiring',
};

const uwg = 'https://www.gesetze-im-internet.de/uwg_2004/__7.html';
const salaryLinks = {
	repvue: 'https://www.repvue.com/salaries/sales-development-representative/DE',
	skipcall: 'https://skipcall.io/de/blog/sdr-gehalt-deutschland',
	payscale: 'https://www.payscale.com/research/DE/Job=Sales_Development_Representative_(SDR)/Salary',
	ihk: 'https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/arbeitsrecht/sozialversicherungsbeitraege-5191142',
	haufe: 'https://www.haufe.de/personal/entgelt/beitragssaetze-zur-sozialversicherung_78_493770.html',
	rates2027: 'https://www.sozialpolitik-aktuell.de/2027-1-hj.html',
	join: 'https://join.com/en/job-guides/sales-development-representative',
};

export const guides: Record<string, Record<Lang, Guide>> = {
	setter: {
		en: {
			slug: 'choose-appointment-setter-germany',
			short: 'Setter, agency or SDR?',
			meta: {
				title: 'How to choose an appointment setter in Germany | GoToDACH',
				text: 'Setter, agency or your own SDR? What each one suits, where it goes wrong, and five questions to ask before you sign.',
			},
			h1: 'Setter, agency or SDR: who should book your meetings in Germany?',
			lede: 'Three ways to get meetings with German buyers when you have nobody there yet. I sell one of them, so read this with that in mind.',
			sections: [
				{
					title: 'What a setter does',
					text: ['A setter finds a reason to contact a company, gets in touch, handles the replies and puts a meeting in your calendar. Closing the deal stays with you.'],
				},
				{
					title: 'The three options',
					table: {
						head: ['Option', 'Fits when', 'Watch out for'],
						rows: [
							['Your own SDR', 'You know the market buys and want steady volume.', 'You pay the salary before the first meeting. Hiring and ramp-up come first.'],
							['Agency', 'You want several people and channels at once.', 'Ask how a meeting is counted and what happens when nobody shows up.'],
							['Freelance setter', 'You want to test the market with a short list.', 'One person has limited hours. Ask what happens during holidays and illness.'],
						],
					},
				},
				{
					title: 'Five questions before you sign',
					list: [
						'What counts as a qualified meeting? Booked or held, and with whom?',
						'Who writes the messages, and do you see them before they go out?',
						'Whose name and domain do they come from?',
						'Which channels are used, and on what legal basis? German law is strict on cold email, also between businesses (section 7 of the unfair competition act, UWG).',
						'Who keeps the research, contacts and replies at the end?',
					],
				},
				{
					title: 'How I answer them',
					list: [
						en.extra,
						'You approve the messages in batches of 15.',
						'I write openly as GoToDACH or from a mailbox you set up for me.',
						'Before we start, you get a one-page note on the legal basis and the channels.',
						'You keep all research, messages and replies.',
						`Price: ${en.price}, ${en.priceNote}`,
					],
				},
				{
					title: 'When I’m the wrong choice',
					text: ['You need hundreds of new contacts a month, or a whole team on the phone. I am one person. Hire, or take an agency.'],
				},
			],
			sources: [['Section 7 UWG (German)', uwg]],
		},
		de: {
			slug: 'terminvereinbarung-auslagern',
			short: 'Setter, Agentur oder SDR?',
			meta: {
				title: 'Terminvereinbarung auslagern: Setter oder Agentur? | GoToDACH',
				text: 'Setter, Agentur oder eigener SDR? Wann was passt, woran es scheitert und fünf Fragen, die Sie vor der Unterschrift stellen sollten.',
			},
			h1: 'Setter, Agentur oder SDR: Wer soll Ihre Termine in DACH holen?',
			lede: 'Drei Wege zu Terminen, wenn Sie vor Ort noch niemanden haben. Einen davon verkaufe ich selbst, lesen Sie das also entsprechend.',
			sections: [
				{
					title: 'Was ein Setter macht',
					text: ['Ein Setter findet einen Anlass, nimmt Kontakt zur Firma auf, bearbeitet die Antworten und trägt den Termin in Ihren Kalender ein. Der Abschluss bleibt bei Ihnen.'],
				},
				{
					title: 'Die drei Möglichkeiten',
					table: {
						head: ['Möglichkeit', 'Passt, wenn', 'Darauf achten'],
						rows: [
							['Eigener SDR', 'Sie wissen, dass der Markt kauft, und dauerhaft Menge brauchen.', 'Das Gehalt läuft vor dem ersten Termin. Erst kommen Suche und Einarbeitung.'],
							['Agentur', 'Sie mehrere Leute und Kanäle gleichzeitig wollen.', 'Fragen Sie, wie ein Termin gezählt wird und was gilt, wenn niemand erscheint.'],
							['Freier Setter', 'Sie den Markt mit einer kurzen Liste testen wollen.', 'Eine Person hat begrenzt Zeit. Fragen Sie nach Urlaub und Krankheit.'],
						],
					},
				},
				{
					title: 'Fünf Fragen vor der Unterschrift',
					list: [
						'Was zählt als qualifizierter Termin? Gebucht oder geführt, und mit wem?',
						'Wer schreibt die Nachrichten, und sehen Sie sie vor dem Versand?',
						'Unter welchem Namen und von welcher Domain kommen sie?',
						'Welche Kanäle werden genutzt, und auf welcher Rechtsgrundlage? Bei kalten E-Mails ist das Gesetz auch zwischen Firmen streng (§ 7 UWG).',
						'Wem gehören am Ende Recherche, Kontakte und Antworten?',
					],
				},
				{
					title: 'Meine Antworten darauf',
					list: [
						de.extra,
						'Sie geben die Nachrichten in Paketen zu je 15 frei.',
						'Ich schreibe offen als GoToDACH oder aus einem Postfach, das Sie mir einrichten.',
						'Vor dem Start bekommen Sie eine einseitige Notiz zur Rechtsgrundlage und zu den Kanälen.',
						'Alle Recherchen, Nachrichten und Antworten gehören Ihnen.',
						`Preis: ${de.price}, ${de.priceNote}`,
					],
				},
				{
					title: 'Wann ich der Falsche bin',
					text: ['Sie brauchen Hunderte neue Kontakte im Monat oder ein ganzes Team am Telefon. Ich bin eine Person. Stellen Sie ein, oder nehmen Sie eine Agentur.'],
				},
			],
			sources: [['§ 7 UWG', uwg]],
		},
	},
	sdr: {
		en: {
			slug: 'sdr-cost-germany',
			short: 'What a German SDR costs',
			meta: {
				title: 'What does an SDR in Germany cost? | GoToDACH',
				text: 'About 4,500 to 7,500 € a month on target, before recruiting, tools and ramp-up. The calculation with sources, so you can use your own numbers.',
			},
			h1: 'What does an SDR in Germany cost?',
			lede: 'About 4,500 to 7,500 € a month if they hit target, before recruiting, tools and ramp-up. Here is the calculation, so you can put in your own numbers.',
			sections: [
				{
					title: 'The salary',
					text: ['Salary sites disagree, because they count different jobs and companies. Treat the numbers as a range.'],
					list: [
						'RepVue: 39,536 to 49,760 € base, 57,271 to 74,710 € in total (December 2025).',
						'Skipcall: 45,000 € on target for a junior, up to 75,000 € for a senior, median about 53,000 € (2026).',
						'Payscale: 36,631 € base on average (2026).',
					],
				},
				{
					title: 'What you pay on top',
					text: [
						'The employer’s share of social insurance is about 21.15% of gross pay in 2026: pension 9.3%, unemployment 1.3%, health 8.75% (with the average add-on) and long-term care 1.8%. Health and care stop at 69,750 € of pay a year, so the share falls above that.',
						'For the first half of 2027 the published rates are the same, but the ceilings rise. Accident insurance and smaller levies come on top.',
					],
					table: {
						head: ['Pay on target', 'Employer share', 'Per year', 'Per month'],
						rows: [
							['45,000 € (junior)', '9,518 €', '54,518 €', '4,543 €'],
							['53,000 € (median)', '11,210 €', '64,210 €', '5,351 €'],
							['75,000 € (senior)', '15,309 €', '90,309 €', '7,526 €'],
						],
					},
				},
				{
					title: 'What the table leaves out',
					list: [
						'Recruiting. Join puts the time to fill the job at 30 to 50 days.',
						'Data, phone and email tools.',
						'Your time for training and weekly reviews.',
						'Payroll in Germany, if you have no company there.',
					],
				},
				{
					title: 'SDR now, or test first?',
					text: [
						'Hire when you know German companies buy from you and you need meetings every week. Before that, you pay a salary to find out whether the market works.',
						`My offer covers the step before: ${en.title}. Price: ${en.price}, ${en.priceNote} It doesn’t replace a full-time SDR.`,
					],
				},
			],
			sources: [
				['RepVue, SDR salary in Germany', salaryLinks.repvue],
				['Skipcall, SDR salary 2026 (German)', salaryLinks.skipcall],
				['Payscale, SDR salary in Germany', salaryLinks.payscale],
				['IHK Frankfurt, contribution rates 2026 (German)', salaryLinks.ihk],
				['Haufe, average health add-on 2026 (German)', salaryLinks.haufe],
				['Sozialpolitik aktuell, rates for early 2027 (German)', salaryLinks.rates2027],
				['Join, hiring an SDR in Germany', salaryLinks.join],
			],
		},
		de: {
			slug: 'sdr-kosten',
			short: 'Was ein SDR kostet',
			meta: {
				title: 'Was kostet ein SDR in Deutschland? | GoToDACH',
				text: 'Rund 4.500 bis 7.500 € im Monat bei voller Zielerreichung, ohne Suche, Tools und Einarbeitung. Die Rechnung mit Quellen zum Nachrechnen.',
			},
			h1: 'Was kostet ein SDR in Deutschland?',
			lede: 'Rund 4.500 bis 7.500 € im Monat bei voller Zielerreichung, ohne Suche, Tools und Einarbeitung. Hier ist die Rechnung, damit Sie Ihre eigenen Zahlen einsetzen können.',
			sections: [
				{
					title: 'Das Gehalt',
					text: ['Die Gehaltsportale sind sich nicht einig, weil sie verschiedene Stellen und Firmen zählen. Nehmen Sie die Zahlen als Spanne.'],
					list: [
						'RepVue: 39.536 bis 49.760 € fix, 57.271 bis 74.710 € insgesamt (Dezember 2025).',
						'Skipcall: 45.000 € Zielgehalt für Junioren, bis 75.000 € für Senioren, im Median rund 53.000 € (2026).',
						'Payscale: im Schnitt 36.631 € fix (2026).',
					],
				},
				{
					title: 'Was Sie zusätzlich zahlen',
					text: [
						'Der Arbeitgeberanteil zur Sozialversicherung liegt 2026 bei rund 21,15 % vom Brutto: Rente 9,3 %, Arbeitslosigkeit 1,3 %, Krankenversicherung 8,75 % (mit durchschnittlichem Zusatzbeitrag) und Pflege 1,8 %. Kranken- und Pflegeversicherung fallen nur bis 69.750 € Jahresgehalt an, darüber sinkt der Anteil.',
						'Für das erste Halbjahr 2027 sind dieselben Sätze veröffentlicht, die Grenzen steigen aber. Unfallversicherung und kleinere Umlagen kommen dazu.',
					],
					table: {
						head: ['Zielgehalt', 'Arbeitgeberanteil', 'Pro Jahr', 'Pro Monat'],
						rows: [
							['45.000 € (Junior)', '9.518 €', '54.518 €', '4.543 €'],
							['53.000 € (Median)', '11.210 €', '64.210 €', '5.351 €'],
							['75.000 € (Senior)', '15.309 €', '90.309 €', '7.526 €'],
						],
					},
				},
				{
					title: 'Was in der Tabelle fehlt',
					list: [
						'Die Suche. Join rechnet mit 30 bis 50 Tagen, bis die Stelle besetzt ist.',
						'Tools für Daten, Telefon und E-Mail.',
						'Ihre Zeit für Einarbeitung und wöchentliche Gespräche.',
						'Eine deutsche Lohnabrechnung, falls Sie hier keine Firma haben.',
					],
				},
				{
					title: 'Gleich einstellen oder erst testen?',
					text: [
						'Stellen Sie ein, wenn Sie wissen, dass deutsche Firmen bei Ihnen kaufen, und Sie jede Woche Termine brauchen. Vorher zahlen Sie ein Gehalt, um herauszufinden, ob der Markt funktioniert.',
						`Mein Angebot deckt den Schritt davor ab: ${de.title}. Preis: ${de.price}, ${de.priceNote} Einen SDR in Vollzeit ersetzt es nicht.`,
					],
				},
			],
			sources: [
				['RepVue, SDR-Gehalt in Deutschland (Englisch)', salaryLinks.repvue],
				['Skipcall, SDR-Gehalt 2026', salaryLinks.skipcall],
				['Payscale, SDR-Gehalt in Deutschland (Englisch)', salaryLinks.payscale],
				['IHK Frankfurt, Beitragssätze 2026', salaryLinks.ihk],
				['Haufe, durchschnittlicher Zusatzbeitrag 2026', salaryLinks.haufe],
				['Sozialpolitik aktuell, Beitragssätze 1. Halbjahr 2027', salaryLinks.rates2027],
				['Join, SDR in Deutschland einstellen (Englisch)', salaryLinks.join],
			],
		},
	},
	hire: {
		en: {
			slug: 'hire-in-germany-without-company',
			short: 'Hire without a German company',
			updated: '2027-01-01',
			meta: {
				title: 'Hire a salesperson in Germany without a company | GoToDACH',
				text: 'Three ways to employ someone in Germany before you have a company there, what an employer of record costs, and the 18-month limit to plan for.',
			},
			h1: 'How do you hire in Germany without a German company?',
			lede: 'Usually through an employer of record: a provider that employs the person for you. It is quick, but German law limits it to 18 months in a row per person. Plan for that on day one.',
			sections: [
				{
					title: 'The three ways',
					table: {
						head: ['Way', 'Fits when', 'The catch'],
						rows: [
							['Employer of record (EOR)', 'You want one or two people soon and are still testing the market.', 'A monthly fee per person, and the 18-month limit.'],
							['Employ them directly from abroad', 'You have one or two people who don’t sell.', 'You need a German employer number, payroll and a representative with a German address.'],
							['Your own GmbH', 'You know the market buys and you want a team.', 'At least 25,000 € share capital, at least 12,500 € of it paid in before registration. One adviser estimates 1 to 11 months.'],
						],
					},
				},
				{
					title: 'What it costs',
					text: [
						'Deel, one of the large providers, lists its employer of record from $599 per person per month. Salary and the employer’s share of social insurance come on top.',
						'For a salesperson on 53,000 € on target that means about 64,210 € a year for salary and employer share, plus at least $7,188 in fees. Ask whether there is a deposit before you sign.',
						'Deel estimates employer costs higher, at 23.45% of salary, because it also counts accident insurance and smaller levies. It lists a one-off fee of $80 for the contract too.',
					],
				},
				{
					title: 'The catch: 18 months',
					list: [
						'The same person can work for you through a provider for 18 months in a row at most, unless a collective agreement says otherwise. Changing the provider does not restart the clock. Only a break of more than three months does.',
						'As a rule, after nine months at the latest they must get the same pay as comparable staff of yours.',
						'The provider needs a German licence for supplying workers. Without one, the person can legally become your employee.',
						'Someone who signs contracts for you in Germany can make your company taxable here. Ask a tax adviser before the first contract, not after.',
					],
				},
				{
					title: 'Before you sign with a provider',
					list: [
						'Ask to see the licence. Deel says it has one.',
						'Ask what happens in month 19, and get the answer in writing.',
						'Ask for the full monthly invoice for your salary, with every extra fee.',
					],
					link: { label: 'See Deel’s page for Germany', href: deel.href },
				},
				{
					title: 'Do you need to hire yet?',
					text: [
						'If no German company has bought from you, a salary is an expensive way to find out why.',
						`I offer the step before: ${en.title}. Price: ${en.price}, ${en.priceNote}`,
						'This page is general information, not legal or tax advice.',
					],
				},
			],
			sources: [
				['Maxfeld, employer of record in Germany: legal risks', eorLinks.maxfeld],
				['Orrick, employers of record in Germany', eorLinks.orrick],
				['German law on supplying workers, AÜG (German)', eorLinks.law],
				['S&S Consult, direct employment, branch or GmbH', eorLinks.own],
				['Deel, prices', eorLinks.price],
				['Deel, employer costs in Germany', eorLinks.germany],
				['Skipcall, SDR salary 2026 (German)', salaryLinks.skipcall],
				['IHK Frankfurt, contribution rates 2026 (German)', salaryLinks.ihk],
				['Sozialpolitik aktuell, rates for early 2027 (German)', salaryLinks.rates2027],
				['Deel, licence for Germany', eorLinks.licence],
			],
		},
		de: {
			slug: 'mitarbeiter-ohne-deutsche-firma',
			short: 'Einstellen ohne deutsche Firma',
			updated: '2027-01-01',
			meta: {
				title: 'In Deutschland einstellen ohne eigene Firma | GoToDACH',
				text: 'Drei Wege, jemanden in Deutschland zu beschäftigen, bevor Sie hier eine Firma haben. Mit Kosten und der Grenze von 18 Monaten.',
			},
			h1: 'Wie stellen Sie in Deutschland ein, ohne hier eine Firma zu haben?',
			lede: 'Meist über einen Employer of Record: Ein Anbieter stellt die Person für Sie an. Das geht schnell, ist in Deutschland aber auf 18 Monate am Stück pro Person begrenzt. Planen Sie das vom ersten Tag an ein.',
			sections: [
				{
					title: 'Die drei Wege',
					table: {
						head: ['Weg', 'Passt, wenn', 'Der Haken'],
						rows: [
							['Employer of Record (EOR)', 'Sie bald ein oder zwei Leute brauchen und den Markt noch testen.', 'Monatliche Gebühr pro Person und die Grenze von 18 Monaten.'],
							['Direkt aus dem Ausland anstellen', 'Sie ein oder zwei Leute haben, die nicht verkaufen.', 'Sie brauchen eine Betriebsnummer, eine deutsche Lohnabrechnung und einen Bevollmächtigten mit deutscher Adresse.'],
							['Eigene GmbH', 'Sie wissen, dass der Markt kauft, und ein Team aufbauen wollen.', 'Mindestens 25.000 € Stammkapital, davon mindestens 12.500 € vor der Eintragung eingezahlt. Eine Beratung rechnet mit 1 bis 11 Monaten.'],
						],
					},
				},
				{
					title: 'Was es kostet',
					text: [
						'Deel, einer der großen Anbieter, nennt für den Employer of Record ab 599 US-Dollar pro Person und Monat. Gehalt und Arbeitgeberanteil kommen dazu.',
						'Bei 53.000 € Zielgehalt sind das rund 64.210 € im Jahr für Gehalt und Arbeitgeberanteil, plus mindestens 7.188 US-Dollar Gebühren. Fragen Sie vor der Unterschrift, ob eine Kaution anfällt.',
						'Deel setzt die Arbeitgeberkosten höher an, mit 23,45 % vom Gehalt, weil dort auch Unfallversicherung und kleinere Umlagen mitzählen. Dazu nennt Deel einmalig 80 US-Dollar für den Vertrag.',
					],
				},
				{
					title: 'Der Haken: 18 Monate',
					list: [
						'Dieselbe Person darf höchstens 18 Monate am Stück über einen Anbieter für Sie arbeiten, sofern kein Tarifvertrag etwas anderes regelt. Ein neuer Anbieter setzt die Frist nicht zurück. Das tut nur eine Pause von mehr als drei Monaten.',
						'In der Regel steht ihr spätestens nach neun Monaten dasselbe Gehalt zu wie vergleichbaren Leuten bei Ihnen.',
						'Der Anbieter braucht eine deutsche Erlaubnis zur Arbeitnehmerüberlassung. Fehlt sie, kann die Person rechtlich Ihr Arbeitnehmer werden.',
						'Wer in Deutschland Verträge für Sie abschließt, kann Ihre Firma hier steuerpflichtig machen. Fragen Sie eine Steuerberatung vor dem ersten Vertrag, nicht danach.',
					],
				},
				{
					title: 'Bevor Sie bei einem Anbieter unterschreiben',
					list: [
						'Lassen Sie sich die Erlaubnis zeigen. Deel hat nach eigenen Angaben eine.',
						'Fragen Sie, was im 19. Monat passiert, und lassen Sie sich die Antwort schriftlich geben.',
						'Lassen Sie sich eine vollständige Monatsrechnung für Ihr Gehalt zeigen, mit allen Zusatzgebühren.',
					],
					link: { label: 'Zur Deutschland-Seite von Deel', href: deel.href },
				},
				{
					title: 'Müssen Sie schon einstellen?',
					text: [
						'Wenn noch keine deutsche Firma bei Ihnen gekauft hat, ist ein Gehalt ein teurer Weg, den Grund herauszufinden.',
						`Ich biete den Schritt davor an: ${de.title}. Preis: ${de.price}, ${de.priceNote}`,
						'Diese Seite ist eine allgemeine Information, keine Rechts- oder Steuerberatung.',
					],
				},
			],
			sources: [
				['Maxfeld, Employer of Record in Deutschland: Risiken (Englisch)', eorLinks.maxfeld],
				['Orrick, Employer of Record in Deutschland (Englisch)', eorLinks.orrick],
				['Arbeitnehmerüberlassungsgesetz (AÜG)', eorLinks.law],
				['S&S Consult, Direktanstellung, Niederlassung oder GmbH (Englisch)', eorLinks.own],
				['Deel, Preise (Englisch)', eorLinks.price],
				['Deel, Arbeitgeberkosten in Deutschland (Englisch)', eorLinks.germany],
				['Skipcall, SDR-Gehalt 2026', salaryLinks.skipcall],
				['IHK Frankfurt, Beitragssätze 2026', salaryLinks.ihk],
				['Sozialpolitik aktuell, Beitragssätze 1. Halbjahr 2027', salaryLinks.rates2027],
				['Deel, Erlaubnis für Deutschland (Englisch)', eorLinks.licence],
			],
		},
	},
};
