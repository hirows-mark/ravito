import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import relais, { nettoyer, schema } from '../relais/worker.js';
import { composer, verifier, portions } from '../site/donnees.js';

let recu, mode = 'ok';
const mois = s => { const v = s.$defs, j = { petit_dejeuner: v.jour.properties.petit_dejeuner.enum[0], diner: v.jour.properties.diner.enum[0], defi: 'marche', phrase: 'Bravo.' }, w = { conseil: 'Cuisine en double.', defi_semaine: 'bouge', ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(i => ['j' + i, j])) }; return { s1: w, s2: w, s3: w, s4: w }; };
const faux = http.createServer((q, r) => { let b = ''; q.on('data', d => b += d).on('end', () => { recu = { corps: JSON.parse(b), tetes: q.headers }; r.setHeader('content-type', 'application/json');
  if (mode === 'cle') { r.statusCode = 401; return r.end('{"type":"error","error":{"type":"authentication_error","message":"x"}}'); }
  r.end(JSON.stringify({ id: 'm', type: 'message', role: 'assistant', model: 'claude-opus-5-6', stop_reason: mode === 'refus' ? 'refusal' : 'end_turn', content: mode === 'refus' ? [] : [{ type: 'text', text: JSON.stringify(mois(recu.corps.output_config.format.schema)) }], usage: { input_tokens: 1, output_tokens: 1 } })); }); });
await new Promise(r => faux.listen(0, '127.0.0.1', r)); after(() => faux.close());
const O = 'https://exemple.test', env = { ORIGINE: O, ANTHROPIC_API_KEY: 'factice', CODE_ACCES: 'essai', ANTHROPIC_BASE_URL: `http://127.0.0.1:${faux.address().port}` };
const appel = (h = {}, corps = {}, e = env, method = 'POST') => relais.fetch(new Request('https://r.test/programme', { method, headers: { origin: O, 'x-code': 'essai', ...h }, body: method === 'POST' ? JSON.stringify(corps) : undefined }), e, { waitUntil() {} });

test('refuse les demandes non autorisées', async () => {
  assert.equal((await appel({ origin: 'https://autre.test' })).status, 403); assert.equal((await appel({ 'x-code': 'faux' })).status, 401); assert.equal((await appel({ 'x-code': '' })).status, 401);
  assert.equal((await appel({}, {}, { ...env, CODE_ACCES: '' })).status, 503); assert.equal((await appel({}, { x: 'a'.repeat(5000) })).status, 413); assert.equal((await appel({}, {}, { ...env, LIMITE: { limit: async () => ({ success: false }) } })).status, 429); assert.equal((await appel({}, {}, env, 'OPTIONS')).status, 204); assert.equal(recu, undefined);
});
test('compose, sans transmettre de donnée personnelle', async () => {
  const c = { non: ['poisson', '<x>'], aime: ['burger', 'inconnu'], budget: 50, libre: 2, nom: 'Zorglub', poids: 987, taille: 654 }, j = await (await appel({}, c)).json(), s = JSON.stringify(recu.corps);
  assert.equal(j.semaines.length, 4); for (const x of ['Zorglub', '987', '654', '<x>', 'inconnu', 'saumon :']) assert.ok(!s.includes(x), x);
  assert.equal(recu.corps.model, 'claude-opus-5-6'); assert.ok(!recu.corps.output_config.format.schema.$defs.jour.properties.diner.enum.includes('saumon')); assert.match(recu.corps.messages[0].content, /jour j3/);
  const p = { sexe: 'h', age: 30, taille: 180, poids: 130, but: 100, travail: 'assis', seances: 3 }, o = { ...nettoyer(c), ...portions(p, ['poisson'], true), graine: 2 }; const v = verifier(j, composer(o), o); assert.equal(v.src, 'claude'); assert.equal(v.sem[0].j[2].d, 'libre');
});
test('refus et mauvaise clé donnent un message clair', async () => { mode = 'refus'; assert.match((await (await appel()).json()).erreur, /pas pu/); mode = 'cle'; assert.match((await (await appel()).json()).erreur, /clé/); mode = 'ok'; });
test('schéma : tous les champs sont fermés et obligatoires', () => { const v = s => { if (s.type === 'object') { assert.equal(s.additionalProperties, false); assert.deepEqual(s.required, Object.keys(s.properties)); Object.values(s.properties).forEach(v); } }; const s = schema(['a'], ['b']); v(s); Object.values(s.$defs).forEach(v); });
