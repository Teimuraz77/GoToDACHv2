// Netlify ruft diese Datei bei jeder geprüften Formular-Einsendung auf (der Dateiname ist das Ereignis).
// Sie legt den Kontakt zusätzlich in HubSpot an. Einsendung und E-Mail bei Netlify bleiben wie bisher,
// fällt HubSpot aus, geht also keine Anfrage verloren.

const PORTAL_ID = '149836390';
const FORM_ID = '0cfb6088-1d10-4ece-a733-3d809eb52208'; // öffentlich, kein Geheimnis
const HUBSPOT = `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_ID}`;

// Eigene HubSpot-Felder haben nur Name, E-Mail und Firma. Alles andere steht lesbar in der Nachricht.
const OWN_FIELD = ['name', 'email', 'firma'];
const SKIP = ['form-name', 'bot-field', 'ip', 'user_agent', 'referrer'];

export function toHubSpot(payload) {
	const data = payload.data ?? {};
	const name = (data.name ?? '').trim();
	const cut = name.lastIndexOf(' ');
	const details = Object.entries(data)
		.filter(([key, value]) => value && !OWN_FIELD.includes(key) && !SKIP.includes(key))
		.map(([key, value]) => `${key}: ${value}`);
	const fields = {
		email: (data.email ?? '').trim(),
		firstname: cut > 0 ? name.slice(0, cut) : name,
		lastname: cut > 0 ? name.slice(cut + 1) : '',
		company: (data.firma ?? '').trim(),
		message: [`gotodach.com, Formular: ${payload.form_name}`, ...details].join('\n'),
	};
	return {
		fields: Object.entries(fields)
			.filter(([, value]) => value)
			.map(([key, value]) => ({ objectTypeId: '0-1', name: key, value })),
		context: { pageName: `gotodach.com: ${payload.form_name}` },
	};
}

export default async (req) => {
	const { payload } = await req.json();
	// Bewerbungen gehören nicht ins Vertriebs-CRM (Datenschutzerklärung, Ziffer 5)
	if (payload.data?.anliegen === 'talent-job') return new Response(null, { status: 204 });
	const res = await fetch(HUBSPOT, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(toHubSpot(payload)),
	});
	// Nur den Fehler protokollieren, keine Kontaktdaten
	if (!res.ok) console.error('HubSpot hat die Einsendung abgelehnt', res.status, (await res.text()).slice(0, 500));
	return new Response(null, { status: res.ok ? 200 : 502 });
};
