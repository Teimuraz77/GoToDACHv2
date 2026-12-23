import assert from 'node:assert/strict';
import test from 'node:test';
import handler, { toHubSpot } from '../netlify/functions/submission-created.mjs';

const values = (payload) => Object.fromEntries(toHubSpot(payload).fields.map((f) => [f.name, f.value]));

test('homepage form: splits the name and keeps target companies', () => {
	const v = values({ form_name: 'demo', data: { name: 'Anna Maria Berger', email: ' a@example.com ', target_companies: 'Bosch', ip: '1.2.3.4', user_agent: 'x' } });
	assert.deepEqual(v, {
		email: 'a@example.com', firstname: 'Anna Maria', lastname: 'Berger',
		message: 'gotodach.com, Formular: demo\ntarget_companies: Bosch',
	});
});

test('contact form: company gets its own field, IP address is never passed on', () => {
	const payload = { form_name: 'kontakt', data: { name: 'Cher', email: 'c@example.com', firma: 'ACME', anliegen: 'gtm', nachricht: 'Hallo', ip: '1.2.3.4', 'bot-field': '' } };
	assert.ok(!JSON.stringify(toHubSpot(payload)).includes('1.2.3.4'));
	const v = values(payload);
	assert.equal(v.firstname, 'Cher');
	assert.equal(v.lastname, undefined);
	assert.equal(v.company, 'ACME');
	assert.match(v.message, /anliegen: gtm\nnachricht: Hallo/);
});

test('a HubSpot error is reported, not swallowed', async (t) => {
	t.mock.method(globalThis, 'fetch', async () => new Response('{"errors":[]}', { status: 400 }));
	t.mock.method(console, 'error', () => {});
	const req = new Request('http://x', { method: 'POST', body: JSON.stringify({ payload: { form_name: 'demo', data: { email: 'a@example.com' } } }) });
	assert.equal((await handler(req)).status, 502);
});

test('job applicants are not sent to the sales CRM', async (t) => {
	const f = t.mock.method(globalThis, 'fetch', async () => new Response('{}'));
	const req = new Request('http://x', { method: 'POST', body: JSON.stringify({ payload: { form_name: 'kontakt', data: { email: 'a@example.com', anliegen: 'talent-job' } } }) });
	assert.equal((await handler(req)).status, 204);
	assert.equal(f.mock.callCount(), 0);
});
