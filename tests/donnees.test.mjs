import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as D from '../site/donnees.js';
import { CREDITS } from '../site/credits.js';

// Profil fictif
const P = { sexe: 'h', age: 30, taille: 180, poids: 130, but: 100, travail: 'assis', seances: 4 };
const opt = (non = [], x = {}) => ({ non, ...D.portions(P, non, true), graine: 5, budget: 65, temps: 40, seances: 4, ...x });

test('chaque recette ne cite que des aliments connus', () => { for (const r of Object.values(D.R)) for (const [k] of r.i) assert.ok(D.F[k], k); });

test('les portions tombent près du besoin calculé', () => {
  for (const p of [P, { ...P, poids: 160, but: 115, taille: 190, age: 40 }, { ...P, sexe: 'f', poids: 80, but: 68, taille: 165, seances: 2 }]) {
    const o = { non: [], ...D.portions(p, [], true), graine: 3 }, pr = D.composer(o), b = D.besoins(p); let k = 0, n = 0, pt = 0, e = 0;
    pr.sem.flatMap(s => s.j).forEach((j, i, a) => { const l = a[i - 1]?.d; if (!l || l === 'libre' || j.d === 'libre') return; const m = D.macros([...D.ingr(j.b, o), ...D.ingr(l, o), ...D.ingr('dessert', o), ...D.ingr('snack', o), ...D.ingr(j.d, o)]); k += m.k; pt += m.p; e += m.e; n++; });
    console.log(p.poids, 'besoin', b.kcal, 'menu', Math.round(k / n), 'prot', Math.round(pt / n), 'repère', b.prot, '€/j', (e / n).toFixed(2), o.s, o.g);
    assert.ok(Math.abs(k / n - b.kcal) / b.kcal < .06);
  }
});

test('jamais sous la dépense de repos', () => { const p = { ...P, poids: 60, but: 50, sexe: 'f', taille: 160 }; assert.ok(D.besoins(p).kcal >= 1500); });

test('les interdits sont respectés partout', () => {
  const lait = ['fb', 'ched', 'mozza', 'emm', 'whey'];
  for (const non of [['lait'], ['oeuf'], ['poisson'], ['arachide'], ['noix'], ['moutarde'], ['lait', 'soja'], ['poulet', 'boeuf']]) {
    const bad = { lait, oeuf: ['oeuf'], poisson: ['saumon', 'thon'], arachide: ['pb'], noix: ['am'], moutarde: ['mout'], soja: ['soja'], poulet: ['poulet'], boeuf: ['boeuf'] };
    for (const t of 'pdz') for (const k of D.permis(t, non)) for (const [f] of D.ingr(k, { non })) for (const n of non) assert.ok(!bad[n].includes(f), `${non} ${k} ${f}`);
    for (const k of ['snack', 'gout', 'dessert']) for (const [f] of D.ingr(k, { non })) for (const n of non) assert.ok(!bad[n].includes(f), `${non} ${k} ${f}`);
  }
});

test('programme : 28 jours, un repas libre par semaine, pas de répétition proche', () => {
  const pr = D.composer(opt()); assert.equal(pr.sem.length, 4);
  for (const s of pr.sem) { assert.equal(s.j.length, 7); assert.equal(s.j.filter(j => j.d === 'libre').length, 1); }
  const l = pr.sem.flatMap(s => s.j.map(j => j.d)).filter(d => d !== 'libre'); l.forEach((d, i) => assert.ok(!l.slice(Math.max(0, i - 3), i).includes(d)));
  assert.ok(new Set(l).size >= 10); console.log(pr.sem.map(s => s.j.map(j => j.d).join(' ')).join('\n'));
});

test('un petit budget coûte moins cher', () => { const c = b => { const o = opt([], { budget: b }); return D.composer(o).sem.flatMap(s => s.j).reduce((a, j) => a + D.macros(D.ingr(j.d, o)).e, 0); }; console.log('dîners du mois', c(50).toFixed(1), c(999).toFixed(1)); assert.ok(c(50) < c(999)); });

test('un programme reçu est nettoyé', () => {
  const o = opt(['poisson']), s = D.composer(o), j = { petit_dejeuner: 'bowl', diner: 'saumon', defi: 'xx', phrase: 'a'.repeat(500) }, b = { semaines: Array.from({ length: 4 }, () => ({ conseil: 'ok', defi_semaine: 'zz', jours: Array.from({ length: 7 }, () => ({ ...j })) })) };
  const v = D.verifier(b, s, o); assert.ok(v.sem.every(w => w.j.every((x, i) => x.d !== 'saumon' && (i === 5) === (x.d === 'libre') && D.DEFIS[x.c] && x.m.length <= 130) && !D.HEBDO[w.h].vieux)); assert.equal(D.verifier({ semaines: [] }, s, o), null); assert.equal(D.verifier(null, s, o), null);
});

test('XP d’une semaine parfaite, plafond des séances et série', () => {
  const p = { start: '2026-03-02', ...D.composer(opt()) }, days = {}; const plein = { m: { 0: 1, 1: 1, 2: 1, 3: 1 }, e: 8, b: 2, c: 1, s: 1 };
  for (let i = 0; i < 7; i++) days[D.plus(p.start, i)] = plein; const r = D.bilan([p], days, D.plus(p.start, 6));
  assert.equal(r.xp, 7 * 90 + 4 * 50 + 150); assert.equal(r.serie, 7);
  const t = { ...days }; delete t[D.plus(p.start, 2)]; delete t[D.plus(p.start, 3)]; assert.equal(D.bilan([p], t, D.plus(p.start, 6)).serie, 5); delete t[D.plus(p.start, 4)]; assert.equal(D.bilan([p], t, D.plus(p.start, 6)).serie, 2);
  assert.equal(D.bilan([p], {}, D.plus(p.start, 400)).xp, 0);
});

test('niveaux et paliers', () => {
  assert.deepEqual(D.niveau(0), { n: 1, xp: 0, max: 100 }); assert.equal(D.niveau(100).n, 2); assert.equal(D.niveau(1836).n, 10); assert.equal(D.niveau(35476).n, 50);
  const l = D.paliers({ poids: 160, but: 115 }); console.log(l.join(' ')); assert.equal(l.at(-1), 115); assert.ok(l.every((v, i) => !i || v < l[i - 1])); assert.deepEqual(D.paliers({ poids: 70, but: 70 }), []);
  for (const [a, b] of [[80, 77], [90, 85], [75, 73]]) { const q = D.paliers({ poids: a, but: b }); assert.equal(q.at(-1), b); assert.ok(q.every((v, i) => !i || v < q[i - 1])); }
});

test('les courses couvrent les repas de la période', () => {
  const o = { ...opt(), whey: true }, p = [{ start: '2026-03-02', ...D.composer(o) }], c = Object.fromEntries(D.courses(p, '2026-03-02', 7, o)), besoin = {};
  for (let i = 0; i < 7; i++) { const m = D.menu(p, D.plus('2026-03-02', i), o); for (const k of [m.b, m.l, 'dessert', m.x, m.d]) for (const [f, g] of D.ingr(k, o)) besoin[f] = (besoin[f] || 0) + g; }
  for (const f in besoin) assert.ok(c[f] >= besoin[f], f);
});

test('missions physiques : douces au début, sans doublon dans la semaine', () => {
  for (const seances of [0, 2, 5]) { const pr = D.composer(opt([], { seances })); pr.sem.forEach((s, w) => { assert.equal(new Set(s.j.map(j => j.c)).size, 7); assert.ok(s.j.every(j => D.DEFIS[j.c] && D.DEFIS[j.c].n <= (w > 1 ? 2 : 1))); assert.ok(D.hebdos(seances).includes(s.h), s.h); }); }
});
test('un ancien programme est converti sans perdre d’XP', () => {
  const p = { start: '2026-03-02', ...D.composer(opt()) }, days = {}; p.sem.forEach((s, w) => { s.h = ['eau', 'bilan', 'matin', 'maison'][w]; s.j.forEach(j => j.c = 'ancien'); });
  for (let i = 0; i < 9; i++) days[D.plus(p.start, i)] = { m: { 0: 1, 1: 1, 2: 1 }, e: 8, b: 1, c: 1 }; const a = D.plus(p.start, 8), av = D.bilan([p], days, a).xp; D.migrer([p], days, a, 4);
  assert.equal(D.bilan([p], days, a).xp, av); assert.ok(p.sem.every(s => s.j.every(j => D.DEFIS[j.c]))); assert.equal(p.sem[0].h, 'eau'); assert.ok(p.sem.slice(1).every(s => !D.HEBDO[s.h].vieux));
});
test('chaque recette cuite passe par l’Air Fryer', () => { for (const [k, r] of Object.entries(D.R)) if (r.t !== 'x') { assert.ok(r.a?.length, k); assert.ok(r.s.some(x => x.includes('Air Fryer')), k); assert.ok(!r.s.some(x => /poêle|micro-ondes/i.test(x)), k); } });
test('chaque plat a sa photo, sa vignette et son crédit', () => { for (const k of [...Object.keys(D.R), 'libre']) { assert.equal(CREDITS[k]?.length, 3, k); for (const d of ['', 'p/']) assert.ok(existsSync(new URL(`../site/photos/${d}${k}.jpg`, import.meta.url)), d + k); } });
test('calendrier de 84 missions : progressif, sans doublon dans la semaine', () => {
  assert.equal(D.CALENDRIER.length, 84); assert.deepEqual(new Set(D.CALENDRIER), new Set(Object.keys(D.DEFIS)));
  for (let w = 0; w < 12; w++) { const s = D.CALENDRIER.slice(w * 7, w * 7 + 7); assert.equal(new Set(s).size, 7); assert.ok(s.every(k => D.DEFIS[k].n <= (w < 2 ? 1 : w < 8 ? 2 : 3)), 'semaine ' + (w + 1)); }
  for (let n = 0; n < 400; n++) assert.ok(D.DEFIS[D.mission(n)]); for (const x of Object.values(D.DEFIS)) if (x.v) assert.match(x.v, /^[\w-]{11}$/);
});
test('le calendrier continue quand la saison est refaite, et garde les missions faites', () => {
  const f = s => ({ start: s, ...D.composer(opt()) }), p = [f('2026-03-02'), f('2026-03-12'), f('2026-06-01')], c = i => p[i].sem.flatMap(s => s.j.map(j => j.c));
  p[1].sem[0].j[0].c = 'velo'; D.calendrier(p, { '2026-03-12': { c: 1 } }, '2026-03-12');
  assert.equal(c(1)[0], 'velo'); assert.equal(c(1)[1], D.CALENDRIER[11]); assert.deepEqual(c(2), D.CALENDRIER.slice(38, 66)); assert.deepEqual(c(0), D.CALENDRIER.slice(0, 28));
});
test('tendance : résiste à une pesée ratée, et attend assez de mesures', () => {
  const l = [150, 149.3, 148.6, 147.9, 147.2].map((p, i) => [D.plus('2026-03-02', i * 7), p]); assert.ok(Math.abs(D.tendance(l) - .7) < .01);
  const r = structuredClone(l); r[4][1] = 151; assert.ok(D.tendance(r) > .2 && D.tendance(r) < .9, String(D.tendance(r)));
  assert.equal(D.tendance(l.slice(0, 2)), null); assert.equal(D.tendance([]), null); assert.equal(D.tendance([['2026-03-02', 150], ['2026-03-03', 149], ['2026-03-05', 149]]), null);
});
test('bilan par saison', () => {
  const p = ['2026-03-02', '2026-03-12'].map(start => ({ start })), d = { '2026-03-02': { m: { 0: 1, 1: 1, 2: 1 }, s: 1 }, '2026-03-12': { c: 1 } }, b = D.saisons(p, d, '2026-03-14');
  assert.deepEqual(b.map(x => [x.n, x.repas, x.seances, x.missions]), [[10, 1, 1, 0], [3, 0, 0, 1]]); assert.equal(D.saisons(p, d, '2026-06-01')[1].n, 28);
});
