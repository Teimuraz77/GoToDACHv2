// Guides, one per search intent. English and German. Every figure needs a source in `sources`.
import type { Lang } from '../i18n/ui';
import { home } from './home';

interface Section {
	title: string;
	text?: string[];
	list?: string[];
	table?: { head: string[]; rows: string[][] };
}

export interface Guide {
	slug: string;
	short: string; // footer link
	meta: { title: string; text: string };
	h1: string;
	lede: string;
	sections: Section[];
	sources: [string, string][];
}

export const updated = '2026-12-23';

// Offer terms come from the homepage, so price and conditions live in one place.
const en = home.en.offer.setter;
const de = home.de.offer.setter;

const uwg = 'https://www.gesetze-im-internet.de/uwg_2004/__7.html';
const social = 'https://www.ra-plutte.de/zulaessigkeit-von-werbenachrichten-via-social-media/';
const ihk = 'https://www.ihk.de/duesseldorf/recht-und-steuern/recht/merkblaetter-von-a-bis-z/werbung-per-telefon-fax-und-e-mail-5852168';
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
	outreach: {
		en: {
			slug: 'cold-outreach-germany',
			short: 'Cold outreach rules',
			meta: {
				title: 'Is cold outreach legal in Germany? B2B rules | GoToDACH',
				text: 'Cold calls, emails, LinkedIn messages and letters to German companies: what section 7 UWG allows, what needs consent and what a mistake can cost.',
			},
			h1: 'Is cold outreach legal in Germany?',
			lede: 'By phone and letter, often yes. By email, usually no, even between businesses. I sell for a living and I’m not a lawyer, so have your own case checked.',
			sections: [
				{
					title: 'The rules by channel',
					text: ['The law is section 7 of the unfair competition act (UWG). This is what it says for contact between businesses:'],
					table: {
						head: ['Channel', 'Rule'],
						rows: [
							['Phone', 'You need at least presumed consent: a concrete reason to believe this company wants the call.'],
							['Email', 'You need express consent before the first message, also between businesses. The only exception is for existing customers, see below.'],
							['LinkedIn and Xing messages', 'Treat them like email. German lawyers read “electronic mail” that broadly and cite the Higher Regional Court of Hamm (18 U 154/22).'],
							['Letter', 'Not on the list of channels that need consent. Stop when the recipient objects.'],
						],
					},
				},
				{
					title: 'The exception for existing customers',
					text: ['You may email without separate consent if all four are true:'],
					list: [
						'You got the address when you sold them something.',
						'You advertise your own, similar products.',
						'They haven’t objected.',
						'You told them clearly that they can object at any time and at no extra cost, when you collected the address and in every email since.',
					],
				},
				{
					title: 'What a mistake can cost',
					text: ['The recipient can demand that you stop, even after a single message, and can send a lawyer’s letter that you pay for. Competitors can act too. You have to prove consent; they don’t have to prove it was missing.'],
				},
				{
					title: 'What this means for my offer',
					text: ['These rules apply to the messages I send for you, too. Before we start, you get a one-page note on which channels we use and on what legal basis.'],
				},
			],
			sources: [['Section 7 UWG (German)', uwg], ['Plutte law firm, advertising by social media message (German)', social], ['Düsseldorf Chamber of Commerce, advertising by phone, fax, email and letter (German)', ihk]],
		},
		de: {
			slug: 'kaltakquise-b2b',
			short: 'Regeln für Kaltakquise',
			meta: {
				title: 'Ist Kaltakquise im B2B erlaubt? Die Regeln | GoToDACH',
				text: 'Anruf, E-Mail, LinkedIn-Nachricht oder Brief an Firmen in Deutschland: was § 7 UWG erlaubt, wofür Sie eine Einwilligung brauchen und was ein Fehler kostet.',
			},
			h1: 'Ist Kaltakquise im B2B erlaubt?',
			lede: 'Per Telefon und Brief oft ja. Per E-Mail meist nein, auch zwischen Firmen. Ich bin Verkäufer und kein Anwalt, lassen Sie Ihren Fall also prüfen.',
			sections: [
				{
					title: 'Die Regeln je Kanal',
					text: ['Maßgeblich ist § 7 UWG. Für den Kontakt zwischen Firmen gilt:'],
					table: {
						head: ['Kanal', 'Regel'],
						rows: [
							['Telefon', 'Sie brauchen mindestens eine mutmaßliche Einwilligung: einen konkreten Grund zur Annahme, dass die Firma den Anruf will.'],
							['E-Mail', 'Sie brauchen eine ausdrückliche Einwilligung vor der ersten Nachricht, auch zwischen Firmen. Die einzige Ausnahme gilt für Bestandskunden, siehe unten.'],
							['Nachrichten auf LinkedIn und Xing', 'Behandeln Sie sie wie E-Mails. Anwälte legen „elektronische Post“ so weit aus und verweisen auf das OLG Hamm (18 U 154/22).'],
							['Brief', 'Steht nicht auf der Liste der Kanäle, die eine Einwilligung brauchen. Hören Sie auf, wenn der Empfänger widerspricht.'],
						],
					},
				},
				{
					title: 'Die Ausnahme für Bestandskunden',
					text: ['Ohne gesonderte Einwilligung dürfen Sie mailen, wenn alle vier Punkte zutreffen:'],
					list: [
						'Sie haben die Adresse bei einem Verkauf bekommen.',
						'Sie werben für eigene, ähnliche Angebote.',
						'Der Kunde hat nicht widersprochen.',
						'Sie haben klar darauf hingewiesen, dass der Kunde jederzeit und ohne Zusatzkosten widersprechen kann, bei der Erhebung und in jeder E-Mail danach.',
					],
				},
				{
					title: 'Was ein Fehler kosten kann',
					text: ['Der Empfänger kann schon nach einer einzigen Nachricht Unterlassung verlangen und Sie abmahnen lassen. Die Anwaltskosten zahlen dann Sie. Auch Mitbewerber können vorgehen. Die Einwilligung müssen Sie beweisen.'],
				},
				{
					title: 'Was das für mein Angebot heißt',
					text: ['Diese Regeln gelten auch für die Nachrichten, die ich für Sie verschicke. Vor dem Start bekommen Sie eine einseitige Notiz, welche Kanäle wir nutzen und auf welcher Rechtsgrundlage.'],
				},
			],
			sources: [['§ 7 UWG', uwg], ['Kanzlei Plutte, Werbenachrichten über Social Media', social], ['IHK Düsseldorf, Werbung per Telefon, Fax, E-Mail und Brief', ihk]],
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
};
