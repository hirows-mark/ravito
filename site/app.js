import * as D from './donnees.js';
import { carte } from './dessins.js';
import { CREDITS } from './credits.js';
import { RELAIS } from './config.js';

const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const typo = h => h.replace(/ ([?!:;»€])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const nb = (n, d = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CLE = 'ravito1', VIDE = { v: 1, p: null, progs: [], days: {}, w: {}, ck: {}, rew: {}, t: {}, dep: null, code: '', vu: 1 };
let S = lire(), onglet = 'accueil', jourVu = null, filtre = 'd', nbJours = 3, Q = null, attente = false, charge = false, parts = 2;

function lire() { try { return { ...structuredClone(VIDE), ...JSON.parse(localStorage.getItem(CLE) || '{}') }; } catch { return structuredClone(VIDE); } }
function sauve() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { dit('Ton téléphone refuse d’enregistrer. Vérifie que tu n’es pas en navigation privée.'); } }
let tDit; function dit(t) { const e = $('#dit'); e.textContent = t; e.classList.add('on'); clearTimeout(tDit); tDit = setTimeout(() => e.classList.remove('on'), 3200); }
const auj = () => D.iso(new Date());
const jourNom = (d, o = { weekday: 'long', day: 'numeric' }) => { const t = D.dte(d).toLocaleDateString('fr-FR', o); return t[0].toUpperCase() + t.slice(1); };
const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
const opt = () => S.p.o, ing = k => D.ingr(k, opt());
const photo = (k, grande) => `<img class="ph" src="photos/${grande ? '' : 'p/'}${k}.jpg" alt="" width="${grande ? 1000 : 320}" height="${grande ? 750 : 240}" ${grande ? '' : 'loading="lazy"'} decoding="async">`;
const fait = d => S.days[d] || {};
const poidsListe = () => Object.entries(S.w).sort(([a], [b]) => a < b ? -1 : 1);
const quant = (k, g) => { const f = D.F[k]; if (f[7]) { const n = Math.round(g / f[7] * 2) / 2; return `${nb(n, n % 1 ? 1 : 0)} ${f[8]}${n >= 2 ? (f[8] === 'pain' ? 's' : 's') : ''}`; } return g >= 1000 ? nb(g / 1000, 1) + ' kg' : nb(g) + ' g'; };

/* Le code d'accès arrive dans le lien, après le dièse : il n'est jamais envoyé à GitHub. */
{ const c = new URLSearchParams(location.hash.slice(1)).get('code'); if (c && c !== S.code) { S.code = c.slice(0, 80); sauve(); } }

/* ---------- Questionnaire ---------- */
const COMPL = { whey: 'Whey', creatine: 'Créatine', d3k2: 'Vitamines D3 K2', ashwa: 'Ashwagandha' };
const PAIRES = [['kebab', 'dahl'], ['burger', 'bolo'], ['tacos', 'thon'], ['chili', 'saumon'], ['tenders', 'curry'], ['pizza', 'hachis'], ['coco', 'boul'], ['faj', 'omel'], ['rizs', 'chili']];
const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const base = () => ({ nom: '', sexe: 'h', travail: '', seances: null, non: [], aime: [], moins: [], budget: null, temps: null, faim: '', compl: [], libre: 6, accord: false });
const duels = () => { const ds = D.permis('d', Q.r.non), l = PAIRES.filter(p => p.every(k => ds.includes(k))).slice(0, 7); if (l.length < 4) { const v = ds.filter(k => !l.flat().includes(k)); while (v.length > 1 && l.length < 5) l.push(v.splice(0, 2)); } return l; };
const prix = k => D.macros(D.ingr(k, { non: Q ? Q.r.non : opt().non, ...(Q ? {} : opt()) })).e;
const choix = (n, l, cl = '', multi) => `<div class="ch ${cl}" role="group">${l.map(([v, t]) => `<button data-a="rep" data-n="${n}" data-v="${v}" ${multi ? 'data-m="1"' : ''} aria-pressed="${multi ? Q.r[n].includes(v) : String(Q.r[n]) === String(v)}">${t}</button>`).join('')}</div>`;
const champ = (n, t, x = '') => `<label class="f">${t}<input data-q="${n}" value="${esc(Q.r[n] ?? '')}" ${x}></label>`;
const num = 'inputmode="decimal" autocomplete="off"';

const ETAPES = {
  bonjour: () => ({ t: 'Bienvenue en ville', c: `<p>Ravito te prépare un mois de repas qui te plaisent, et transforme ta semaine en trajet sur une carte. Tu gagnes des niveaux en mangeant, en buvant et en bougeant. Toutes les recettes se font à l’Air Fryer.</p><p class="g">Quelques questions, trois minutes. Rien ne part de ton téléphone sans ton accord.</p>${champ('nom', 'Ton prénom ou ton pseudo', 'maxlength="24" autocomplete="off"')}${matchMedia('(display-mode: standalone)').matches || navigator.standalone ? '' : '<div class="bl pt"><b>Avant de commencer sur iPhone :</b> dans Safari, touche Partager, puis « Sur l’écran d’accueil », et ouvre Ravito depuis son icône. L’application installée ne partage pas toujours ses données avec Safari.</div>'}`, ok: () => !!Q.r.nom.trim() || 'Il me faut un prénom ou un pseudo.' }),
  corps: () => ({ t: 'Ton point de départ', c: `<p class="g">Ces chiffres servent à calculer tes portions. Ils ne quittent pas ton téléphone.</p><div class="ch l2" role="group">${[['h', 'Homme'], ['f', 'Femme']].map(([v, t]) => `<button data-a="rep" data-n="sexe" data-v="${v}" aria-pressed="${Q.r.sexe === v}">${t}</button>`).join('')}</div>${champ('age', 'Âge', num)}${champ('taille', 'Taille en cm', num)}${champ('poids', 'Poids actuel en kg', num)}${champ('but', 'Poids visé en kg', num)}`, ok: () => {
    const r = Q.r; for (const n of ['age', 'taille', 'poids', 'but']) r[n] = parseFloat(String(r[n] ?? '').replace(',', '.'));
    if (!(r.age >= 18 && r.age < 100)) return 'Ravito est réservé aux adultes : indique ton âge, à partir de 18 ans.'; if (!(r.taille >= 130 && r.taille <= 230)) return 'Vérifie ta taille, en centimètres.'; if (!(r.poids >= 40 && r.poids <= 350)) return 'Vérifie ton poids actuel.';
    if (!(r.but > 0) || r.but > r.poids) return 'Ravito accompagne une perte de poids ou un maintien : le poids visé ne peut pas dépasser le poids actuel.'; const mini = Math.ceil(20 * (r.taille / 100) ** 2); if (r.but < mini) return `Pour ta taille, Ravito ne descend pas sous ${mini} kg.`; return true; } }),
  travail: () => ({ t: 'Tes journées', c: `<p>Au travail ou en cours, tu es surtout…</p>${choix('travail', [['assis', 'Assis'], ['debout', 'Debout ou en mouvement'], ['physique', 'Dans un travail physique']])}<p>Combien de séances de sport par semaine ?</p>${choix('seances', [0, 1, 2, 3, 4, 5].map(n => [n, n]), 'l3')}`, ok: () => Q.r.travail && Q.r.seances !== null || 'Réponds aux deux questions.' }),
  non: () => ({ t: 'Ce que tu ne manges pas', c: `<p class="g">Allergie ou dégoût, coche tout ce qu’il faut éviter. Rien à éviter ? Continue.</p>${choix('non', Object.entries(D.INTERDITS), 'l2', true)}<p class="pt g">En cas d’allergie, lis toujours les étiquettes : un aliment peut contenir des traces. Si ton allergie n’est pas dans la liste, n’utilise pas ces menus sans l’avis de ton médecin.</p>`, ok: () => D.permis('d', Q.r.non).length >= 4 && D.permis('p', Q.r.non).length > 0 || 'Avec tout ça, il reste trop peu de recettes. Décoche ce que tu peux manger de temps en temps.' }),
  duel: () => { const l = duels(), [a, b] = l[Q.d], c = k => `<button data-a="duel" data-v="${k}">${photo(k)}<h3>${D.R[k].n}</h3><span class="g pt">${D.R[k].m} min, environ ${nb(prix(k), 2)} €</span></button>`; return { t: 'Ce soir, tu prends lequel ?', c: `<p class="g">Duel ${Q.d + 1} sur ${l.length}. Le prix est une estimation par portion.</p><div class="duo">${c(a)}${c(b)}</div><div class="ch l2"><button data-a="duel" data-v="2">Les deux</button><button data-a="duel" data-v="0">Aucun</button></div>`, sans: 1 }; },
  budget: () => ({ t: 'Budget et cuisine', c: `<p>Ton budget courses pour une semaine ?</p>${choix('budget', [[50, 'Serré, je cherche le moins cher'], [65, 'Moyen, je fais attention'], [999, 'Libre, le goût d’abord']])}<p>Le soir, tu veux que ce soit prêt en combien de temps ?</p>${choix('temps', [[30, '30 min'], [45, '45 min'], [60, 'Peu importe']], 'l3')}`, ok: () => !!(Q.r.budget && Q.r.temps) || 'Réponds aux deux questions.' }),
  faim: () => ({ t: 'Tes habitudes', c: `<p>Tu as le plus faim…</p>${choix('faim', [['matin', 'Le matin'], ['aprem', 'L’après-midi'], ['soir', 'Le soir'], ['varie', 'Ça dépend']], 'l2')}<p>Ton repas libre de la semaine, tu le veux quel soir ?</p>${choix('libre', [5, 6, 0, 3].map(n => [n, JOURS[n]]), 'l2')}<p>Que prends-tu déjà ?</p>${choix('compl', Object.entries(COMPL), 'l2', true)}<p class="pt g">Garde les doses vues avec ton médecin. Ravito sert seulement de pense-bête.</p>`, ok: () => !!Q.r.faim || 'Dis-moi quand tu as le plus faim.' }),
  fin: () => ({ t: 'Ton premier mois est prêt à composer', c: `${RELAIS ? `<label class="c bl"><input type="checkbox" data-a="accord" ${Q.r.accord ? 'checked' : ''}><span><b>Faire composer mon mois par Claude</b><br><span class="pt g">Claude est une intelligence artificielle de la société Anthropic. Elle recevra tes goûts, tes aliments à éviter (allergies comprises), ton budget, ton temps de cuisine, ton nombre de séances et ton moment de faim. L’envoi passe par Cloudflare. Ton prénom, ton âge, ta taille et ton poids ne partent pas. Anthropic peut conserver la demande 30 jours.</span></span></label><p class="g">Sans cocher, l’application compose ton mois toute seule, sans rien envoyer.</p>` : '<p>L’application compose ton mois avec tes plats préférés, ton budget et ton temps.</p>'}<p class="pt g">Les portions sont une estimation pour adulte et ne remplacent pas l’avis de ton médecin. Montre-lui ce programme, surtout si tu suis un traitement.</p>`, b: 'Lancer la saison', ok: () => true }),
};
const ORDRE = ['bonjour', 'corps', 'travail', 'non', 'duel', 'budget', 'faim', 'fin'];
function questionnaire() {
  const e = ETAPES[ORDRE[Q.i]](); $('#nav').hidden = true;
  app.innerHTML = typo(`<div class="q"><div class="jauge" role="progressbar" aria-label="Avancement" aria-valuemin="0" aria-valuemax="${ORDRE.length}" aria-valuenow="${Q.i + 1}"><i style="width:${(Q.i + (Q.i === 4 ? Q.d / 7 : 0) + .4) / ORDRE.length * 100}%"></i></div><h1 tabindex="-1">${e.t}</h1>${e.c}<div class="bas"><p class="err" id="err" role="alert"></p>${e.sans ? '' : `<button class="go" data-a="suite">${e.b || 'Continuer'}</button>`}${Q.i || S.progs.length ? '<button class="lien" data-a="retour">Retour</button>' : ''}</div></div>`);
}
function suite() {
  const v = ETAPES[ORDRE[Q.i]]().ok(); if (v !== true && typeof v === 'string') { $('#err').textContent = v; return; }
  if (Q.i === ORDRE.length - 1) return lancer();
  Q.i++; if (ORDRE[Q.i] === 'duel') { Q.d = 0; Q.r.aime = []; Q.r.moins = []; } questionnaire(); scrollTo(0, 0);
}
function retour() { if (ORDRE[Q.i] === 'duel' && Q.d) { Q.d--; const p = duels()[Q.d]; for (const n of ['aime', 'moins']) Q.r[n] = Q.r[n].filter(k => !p.includes(k)); } else if (Q.i) { Q.i--; if (ORDRE[Q.i] === 'duel') { Q.d = 0; Q.r.aime = []; Q.r.moins = []; } } else { Q = null; return rendre(); } questionnaire(); scrollTo(0, 0); }
function duel(v) {
  const l = duels(), p = l[Q.d], r = Q.r; for (const n of ['aime', 'moins']) r[n] = r[n].filter(k => !p.includes(k));
  if (v === '2') r.aime.push(...p); else if (v === '0') r.moins.push(...p); else r.aime.push(v);
  if (++Q.d >= l.length) { Q.i++; Q.d = l.length - 1; } questionnaire(); scrollTo(0, 0);
}

/* ---------- Programme ---------- */
function options(r, debut) {
  const whey = r.compl.includes('whey') && !r.non.includes('lait');
  return { non: r.non, aime: r.aime, moins: r.moins, budget: r.budget, temps: r.temps, seances: r.seances, faim: r.faim, whey, libre: (r.libre - D.dte(debut).getDay() + 7) % 7, ...D.portions(r, r.non, whey), graine: 1 + Math.floor(Math.random() * 1e6) };
}
function poser(prog) { S.progs = S.progs.filter(p => p.start < prog.start).concat(prog); D.calendrier(S.progs, S.days, prog.start); }
// Le trajet se dessine pendant que les photos du jour se chargent. Le programme est déjà enregistré à ce moment-là.
const TRACE = 'M30 196L96 178L84 112L158 98L206 150L270 62';
async function chargement() {
  charge = true; $('#nav').hidden = true; scrollTo(0, 0);
  app.innerHTML = `<div class="att" role="status"><svg viewBox="0 0 300 230" aria-hidden="true"><path d="${TRACE}" class="t1"/><path d="${TRACE}" class="t2" pathLength="100"/>${[[30, 196], [96, 178], [84, 112], [158, 98], [206, 150], [270, 62]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="11" style="animation-delay:${(i * .46).toFixed(2)}s"/>`).join('')}<g class="pion"><circle r="21"/><path d="M-6 -10v7a6 6 0 0012 0v-7M0 -10v21"/></g></svg><h1>On réfléchit à tes meilleurs ravitos</h1></div>`;
  const m = D.menu(S.progs, auj(), opt()); for (const k of [m.b, m.l, m.x, m.d]) new Image().src = `photos/p/${k}.jpg`; new Image().src = `photos/${m.b}.jpg`;
  await new Promise(f => setTimeout(f, 3400)); charge = false;
}
async function lancer() {
  const d = auj(), r = Q.r; r.nom = r.nom.trim(); r.o = options(r, d); if (S.p) changer(() => { S.p = r; }); else S.p = r; S.w[d] = r.poids; depart(); if (S.dep.date === d) changer(() => { S.dep.poids = r.poids; });
  poser({ start: d, ...D.composer(r.o) }); Q = null; onglet = 'accueil'; jourVu = null; S.ck = {}; sauve(); await chargement(); rendre(); scrollTo(0, 0);
  if (r.accord) demander();
}
async function demander() {
  if (!RELAIS || attente) return; if (!S.code) return demandeCode();
  attente = true; rendre(); const o = opt(), prog = S.progs.at(-1), start = prog.start, ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 28e4);
  try {
    const rep = await fetch(RELAIS + '/programme', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json', 'x-code': S.code }, body: JSON.stringify({ non: o.non, aime: o.aime, moins: o.moins, budget: o.budget, temps: o.temps, seances: o.seances, faim: o.faim, libre: o.libre, saison: S.progs.length }) });
    const j = await rep.json(); if (j.erreur) throw Object.assign(new Error(j.erreur), { dire: 1 });
    const v = D.verifier(j, prog, o); if (!v) throw Object.assign(new Error('Le programme reçu était incomplet. Réessaie plus tard.'), { dire: 1 });
    if (S.progs.at(-1)?.start === start && S.p.o === o) { S.progs[S.progs.length - 1] = { start, ...v }; S.ck = {}; sauve(); dit('Claude a composé ton mois. Bon appétit.'); }
  } catch (e) { dit(e.dire ? e.message : 'Claude ne répond pas. Tu gardes le mois composé par l’application.'); }
  finally { clearTimeout(t); attente = false; rendre(); }
}
function ouvrir(h) { dlg.innerHTML = typo(`<div>${h}</div>`); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
function demandeCode() { ouvrir('<h2>Code d’accès</h2><p>Claude est réservé aux personnes invitées. Entre le code que tu as reçu.</p><input id="code" autocomplete="off" autocapitalize="off" aria-label="Code d’accès"><button class="go" data-a="code">Enregistrer</button><button class="lien" data-a="fermer">Plus tard</button>'); }

/* ---------- Accueil ---------- */
const NOMS = ['Matin', 'Midi', 'Goûter', 'Soir'];
function accueil() {
  const a = auj(), d = jourVu || a, m = D.menu(S.progs, d, opt()), q = m.q, B = D.bilan(S.progs, S.days, a), N = D.niveau(B.xp), f = fait(d), futur = d > a, dis = futur ? 'disabled' : '';
  const jours = Array.from({ length: 7 }, (_, i) => { const x = D.plus(q.debut, i); return { date: x, nom: jourNom(x), lettre: 'DLMMJVS'[D.dte(x).getDay()], etat: x === a ? 'auj' : x > a ? 'futur' : D.valide(fait(x)) ? 'ok' : 'rate', choisi: x === d && d !== a }; });
  const H = D.HEBDO[q.sem.h], plats = [m.b, m.l, m.x, m.d], fini = D.ecart(q.p.start, a) >= 28, mis = D.DEFIS[q.j.c], suivant = d === a ? plats.findIndex((k, i) => !f.m?.[i]) : -1;
  return `<div class="carte">${carte(q.w, jours)}<div class="hud"><div>Niveau ${N.n}<small>${N.xp} / ${N.max} XP</small><div class="jauge"><i style="width:${N.xp / N.max * 100}%"></i></div></div><div style="text-align:right">${D.QUARTIERS[q.w % 4]}<small>Semaine ${q.w % 4 + 1} sur 4</small></div></div></div>
  <section><p class="phrase">${esc(q.j.m)}</p></section>
  ${d !== a ? `<section class="r"><h2>${jourNom(d)}</h2><button class="lien" data-a="jour" data-v="${a}">Revenir à aujourd’hui</button></section>` : ''}
  ${attente ? '<section><div class="bl"><b>Claude compose ton mois.</b><p class="g pt">Une à deux minutes. Garde Ravito ouvert, tu peux déjà t’en servir.</p></div></section>' : ''}
  ${fini && !attente ? '<section><div class="bl"><h3>Ta saison est terminée</h3><p style="margin:6px 0 12px">Quatre quartiers traversés. On compose le mois suivant ?</p><button class="go" data-a="refaire">Préparer la saison suivante</button></div></section>' : ''}
  <section><p class="g">Mission du jour</p><div class="r"><h2>${mis.t}</h2><span class="xp">+${D.XP.defi} XP</span></div><p class="g" style="margin:6px 0 ${mis.v ? 0 : 12}px">${mis.d}</p>${mis.v ? `<a class="lien vid" href="https://www.youtube.com/watch?v=${mis.v}" target="_blank" rel="noopener noreferrer">Voir une vidéo</a>` : ''}${mis.m && !f.c && !futur ? `<button class="go sec" style="margin-bottom:8px" data-a="minuteur" data-v="${mis.m}" data-t="Mission">Lancer ${mis.m} min</button>` : ''}<button class="go ${f.c ? 'ok' : ''}" data-a="defi" aria-pressed="${!!f.c}" ${dis}>${f.c ? 'Mission accomplie' : 'Je l’ai fait'}</button>
  <div class="bl" style="margin-top:12px"><div class="r"><b>Cette semaine : ${H.t}</b><span class="xp">+${D.XP.hebdo} XP</span></div><div class="jauge" style="margin-top:10px"><i style="width:${Math.min(1, B.heb / H.n) * 100}%"></i></div><p class="pt g" style="margin-top:6px">${B.heb >= H.n ? 'Défi réussi.' : `${B.heb} sur ${H.n}`}</p></div></section>
  <section><h2>${d === a ? 'Tes plats du jour' : 'Au menu'}</h2>${suivant >= 0 ? `<button class="une" data-a="${plats[suivant] === 'libre' ? 'libre' : 'recette'}" data-v="${plats[suivant]}">${photo(plats[suivant], 1)}<span class="g">${NOMS[suivant]}, à venir</span><h3>${D.nom(plats[suivant])}</h3></button>` : ''}<ul class="rep">${plats.map((k, i) => `<li><button class="t" data-a="${k === 'libre' ? 'libre' : 'recette'}" data-v="${k}">${photo(k)}<span><span class="g pt">${NOMS[i]}</span><b>${D.nom(k)}</b><span class="g pt">${i === 1 ? (m.neuf ? 'À cuisiner. ' : 'Déjà prêt depuis hier soir. ') + 'Chocolat noir et pomme en dessert.' : i === 3 && k !== 'libre' ? `${D.R[k].m} min, cuisine en double pour demain midi. ${D.R[k].avant || ''}` : ''}</span></span></button><button class="co" data-a="repas" data-v="${i}" aria-pressed="${!!f.m?.[i]}" aria-label="${NOMS[i]} mangé" ${dis}>${OK}</button></li>`).join('')}</ul></section>
  <section><div class="r"><h2>Eau</h2><span class="g">${f.e || 0} verres sur 8</span></div><div class="eau">${Array.from({ length: 8 }, (_, i) => `<button data-a="eau" data-v="${i + 1}" aria-pressed="${(f.e || 0) > i}" aria-label="${i + 1} verres" ${dis}></button>`).join('')}</div></section>
  <section><h2>Séance et bilan</h2><button class="go ${f.s ? 'ok' : 'sec'}" data-a="seance" aria-pressed="${!!f.s}" ${dis}>${f.s ? 'Séance faite' : 'J’ai fait ma séance'}</button><p style="margin:16px 0 8px">Comment s’est passée ta journée ?</p><div class="ch l3" role="group">${['Dure', 'Correcte', 'Bonne'].map((t, i) => `<button data-a="bilan" data-v="${i + 1}" aria-pressed="${f.b === i + 1}" ${dis}>${t}</button>`).join('')}</div>${f.b === 1 ? '<p class="g" style="margin-top:10px">Merci de l’avoir notée. Elle rapporte autant d’XP qu’une bonne journée.</p>' : ''}</section>
  ${S.p.compl.length ? `<section><h2>Pense-bête</h2><div class="ch l2">${S.p.compl.map(k => `<button data-a="compl" data-v="${k}" aria-pressed="${!!f.k?.[k]}" ${dis}>${COMPL[k]}</button>`).join('')}</div></section>` : ''}
  <section><p class="g">${B.serie ? `Série en cours : <b style="color:#fff">${B.serie} jour${B.serie > 1 ? 's' : ''}</b>. ` : 'Trois repas du programme dans la journée lancent une série. '}Jokers restants cette semaine : ${B.jok}.</p></section>`;
}

/* ---------- Semaine ---------- */
let semaineVue = 0;
function semaine() {
  const a = auj(), base = D.place(S.progs, a), deb = D.plus(base.debut, semaineVue * 7), ps = D.permis('p', opt().non), ds = [...D.permis('d', opt().non), 'libre'], q0 = D.place(S.progs, deb);
  let cout = 0, kc = [], pr = [];
  const h = Array.from({ length: 7 }, (_, i) => { const d = D.plus(deb, i), m = D.menu(S.progs, d, opt()), mac = D.macros([m.b, m.l, m.x, 'dessert', ...(m.d === 'libre' ? [] : [m.d])].flatMap(ing)); cout += mac.e; if (m.d !== 'libre') { kc.push(mac.k); pr.push(mac.p); }
    const sel = (n, l, v) => `<select data-c="${n}" data-d="${d}" aria-label="${n === 'b' ? 'Petit-déjeuner' : 'Dîner'} du ${jourNom(d)}">${l.map(k => `<option value="${k}" ${k === v ? 'selected' : ''}>${D.nom(k)}</option>`).join('')}</select>`;
    return `<div class="jr ${d === a ? 'auj' : ''}">${photo(m.d)}<h3>${jourNom(d)}<span>${m.d === 'libre' ? 'repas libre en plus' : nb(Math.round(mac.k / 10) * 10) + ' kcal'}</span></h3><label><span class="g">Matin</span>${sel('b', ps, m.b)}</label><label><span class="g">Midi</span><b>${D.nom(m.l)}</b></label><label><span class="g">Soir</span>${sel('d', ds, m.d)}</label></div>`; }).join('');
  const moy = l => l.reduce((x, y) => x + y, 0) / (l.length || 1);
  return `<div class="page"><h1>Les plats de la semaine</h1><div class="r" style="margin:12px 0"><button class="lien" data-a="sem" data-v="-1" ${semaineVue <= 0 ? 'hidden' : ''}>Semaine d’avant</button><b>${D.QUARTIERS[q0.w % 4]}</b><button class="lien" data-a="sem" data-v="1" ${semaineVue >= 3 ? 'hidden' : ''}>Semaine d’après</button></div>
  <div class="bl"><p>${esc(q0.sem.c)}</p><p class="g pt" style="margin-top:8px">En moyenne ${nb(Math.round(moy(kc) / 10) * 10)} kcal et ${nb(moy(pr))} g de protéines par jour. Environ ${nb(cout)} € la semaine, hors repas libre. Estimations.</p></div>
  <p class="g" style="margin:14px 0">Le dîner se cuisine en double et fait le midi du lendemain. Change un plat s’il ne te dit rien.</p>${h}${RELAIS && q0.p.src !== 'claude' ? `<button class="go" data-a="claude" ${attente ? 'disabled' : ''}>${attente ? 'Claude compose ton mois' : 'Demander mon mois à Claude'}</button>` : ''}</div>`;
}

/* ---------- Recettes ---------- */
const TYPES = { d: 'Plats', p: 'Matin', z: 'Desserts' };
function recettes() {
  const n = D.niveau(D.bilan(S.progs, S.days, auj()).xp).n;
  return `<div class="page"><h1>Les recettes</h1><div class="ch l3" style="margin:14px 0">${Object.entries(TYPES).map(([k, t]) => `<button data-a="filtre" data-v="${k}" aria-pressed="${filtre === k}">${t}</button>`).join('')}</div>${filtre === 'z' ? '<p class="g" style="margin-bottom:12px">Ces desserts se débloquent en montant de niveau. Prends-les à la place du chocolat et de la pomme.</p>' : ''}<div class="liste">${D.permis(filtre, opt().non).map(k => { const r = D.R[k], v = r.v > n, m = D.macros(ing(k)), y = r.y || 1; return `<button data-a="recette" data-v="${k}" ${v ? 'disabled' : ''}>${photo(k)}<div><h3>${r.n}</h3><p class="g pt">${v ? `Se débloque au niveau ${r.v}` : `${r.m} min, ${nb(m.k / y)} kcal, ${nb(m.p / y)} g de protéines, environ ${nb(m.e / y, 2)} €`}</p></div></button>`; }).join('') || '<p>Aucun dessert ne convient à tes aliments à éviter.</p>'}</div></div>`;
}
function recette(k) {
  const r = D.R[k], z = r.t === 'z', n = r.t === 'd' ? parts : 1, l = ing(k), m = D.macros(l), y = r.y || 1;
  ouvrir(`<div class="r"><h2>${r.n}</h2><button class="lien" data-a="fermer">Fermer</button></div>${photo(k, 1)}<p class="g">${r.m} min. ${z ? `Donne ${y} part${y > 1 ? 's' : ''}. ` : ''}${nb(m.k / y)} kcal, ${nb(m.p / y)} g de protéines et environ ${nb(m.e / y, 2)} € par ${z ? 'part' : 'portion'}. Poids crus. Photo d’illustration.</p>
  ${r.t === 'd' ? `<div class="ch l2">${[[1, '1 portion'], [2, 'Soir et midi']].map(([v, t]) => `<button data-a="parts" data-k="${k}" data-v="${v}" aria-pressed="${n === v}">${t}</button>`).join('')}</div>` : ''}
  <ul class="ing">${l.map(([f, g]) => `<li><span>${D.aliment(f, opt().non)}</span><b>${quant(f, g * n)}</b></li>`).join('')}</ul><ol class="et">${r.s.map(s => `<li>${s}</li>`).join('')}</ol>
  ${r.a ? `<div class="ch l2">${r.a.map(([t, x]) => `<button data-a="minuteur" data-v="${x}" data-t="${t}">${t}, ${x} min</button>`).join('')}</div><p class="pt g">L’Air Fryer cuit mieux en une couche : pour deux portions, fais deux fournées si besoin. Préchauffe 3 min et surveille la première fois, chaque appareil chauffe différemment. Un plat « compatible » supporte 200 °C et laisse l’air circuler autour. Volaille à 74 °C au cœur.</p>` : ''}${r.t === 'd' ? '<p class="pt g">La part du midi va au frigo dans l’heure, et se réchauffe jusqu’à ce qu’elle soit fumante.</p>' : ''}`);
}

/* ---------- Courses ---------- */
function listeCourses() {
  const l = D.courses(S.progs, auj(), nbJours, opt()), tot = D.macros(l).e, reste = D.macros(l.filter(([k]) => !S.ck[k])).e;
  return `<div class="page"><h1>Les courses</h1><div class="ch l3" style="margin:14px 0">${[[1, '1 jour'], [3, '3 jours'], [7, '7 jours']].map(([v, t]) => `<button data-a="nb" data-v="${v}" aria-pressed="${nbJours === v}">${t}</button>`).join('')}</div><div class="bl r"><div><b>Environ ${nb(tot)} €</b><p class="g pt">Prix estimés, pour les quantités utilisées. À partir d’aujourd’hui.</p></div><span>reste ${nb(reste)} €</span></div>
  ${D.RAYONS.map(y => { const x = l.filter(([k]) => D.F[k][6] === y); return x.length ? `<section class="crs"><h2>${y}</h2>${x.map(([k, g]) => `<label><input type="checkbox" data-a="coche" data-v="${k}" ${S.ck[k] ? 'checked' : ''}><span>${D.aliment(k, opt().non)}</span><b>${quant(k, D.F[k][7] ? Math.ceil(g / D.F[k][7]) * D.F[k][7] : Math.ceil(g / 10) * 10)}</b></label>`).join('')}</section>` : ''; }).join('')}
  <button class="lien" data-a="decoche">Tout décocher</button><p class="g pt">Pense aussi au paprika, au cumin, au curry, à l’ail et au citron.</p></div>`;
}

/* ---------- Suivi ---------- */
function conseil(l) {
  if (l.length < 2) return 'Pèse-toi une fois par semaine, le matin, dans les mêmes conditions. Le poids ne donne ni ne retire jamais d’XP.';
  const v = D.tendance(l), p1 = l.at(-1)[1], debut = D.ecart(l[0][0], l.at(-1)[0]) < 28;
  if (v === null) return 'Il me faut au moins trois pesées sur deux semaines pour lire une tendance. Les variations d’un jour à l’autre viennent surtout de l’eau.';
  if (v > p1 * (debut ? .015 : .01)) return `Tu perds ${nb(v, 1)} kg par semaine, c’est rapide. Mange toutes tes portions, ne saute aucun repas et parles-en à ton médecin.`;
  if (v > .2) return `Tu perds ${nb(v, 1)} kg par semaine en moyenne. ${debut ? 'Au début, une partie vient de l’eau. ' : ''}Continue comme ça.`;
  if (v > -.2) return 'Ton poids est stable. Garde tes habitudes encore deux semaines, puis fais le point avec ton médecin si rien ne bouge.';
  return 'Ton poids remonte un peu. Le sommeil, le sel ou la créatine peuvent jouer. Reprends simplement au prochain repas.';
}
function courbe(l) {
  if (l.length < 2) return ''; const v = l.map(x => x[1]), lo = Math.min(...v) - 1, hi = Math.max(...v) + 1, n = D.ecart(l[0][0], l.at(-1)[0]) || 1, P = l.map(([d, p]) => [44 + D.ecart(l[0][0], d) / n * 286, 12 + (hi - p) / (hi - lo) * 116]);
  return `<svg viewBox="0 0 345 158" role="img" aria-label="Poids de ${nb(v[0], 1)} à ${nb(v.at(-1), 1)} kg" style="width:100%;margin-top:14px">${[hi - 1, lo + 1].map(y => { const p = 12 + (hi - y) / (hi - lo) * 116; return `<path d="M44 ${p}H330" stroke="#3b5060"/><text x="36" y="${p + 4}" text-anchor="end" font-size="13" fill="#b3c6d3">${nb(y)}</text>`; }).join('')}<polyline points="${P.map(p => p.map(x => x.toFixed(1)).join()).join(' ')}" fill="none" stroke="#ff5fa3" stroke-width="3" stroke-linejoin="round"/>${P.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#ffd84a"/>`).join('')}<text x="44" y="152" font-size="13" fill="#b3c6d3">${jourNom(l[0][0], { day: 'numeric', month: 'short' })}</text><text x="330" y="152" text-anchor="end" font-size="13" fill="#b3c6d3">${jourNom(l.at(-1)[0], { day: 'numeric', month: 'short' })}</text></svg>`;
}
const lesPaliers = () => D.paliers({ poids: S.dep.poids, but: S.p.but });
// Les récompenses déjà écrites suivent leur palier quand la liste change.
function changer(fn) { const av = lesPaliers().map(p => S.rew['p' + p]); fn(); const ap = lesPaliers(); for (const k of Object.keys(S.rew)) if (k[0] === 'p') delete S.rew[k]; ap.forEach((p, i) => { if (av[i]) S.rew['p' + p] = av[i]; }); }
function depart() { if (!S.p || S.dep?.poids) return; const [d, p] = poidsListe()[0] || [S.progs[0]?.start || auj(), S.p.poids]; S.dep = { date: d, poids: p }; }
function corriger(v) {
  changer(() => { if (S.p.poids === S.dep.poids) { S.p.poids = v; Object.assign(S.p.o, D.portions(S.p, S.p.o.non, S.p.o.whey)); } S.dep.poids = v; S.w[S.dep.date] = v; }); sauve();
}
const lire1 = t => { const v = parseFloat(String(t).replace(',', '.')); return Math.round(v * 10) / 10; };
function suivi() {
  const l = poidsListe(), der = l.at(-1)?.[1] ?? S.p.poids, bas = Math.min(S.dep.poids, ...l.map(x => x[1])), pal = lesPaliers(), t = Object.entries(S.t).sort(([a], [b]) => a < b ? -1 : 1), dt = t.length > 1 ? t[0][1] - t.at(-1)[1] : 0, sa = D.saisons(S.progs, S.days, auj()), n0 = sa.length;
  return `<div class="page"><h1>Le suivi</h1><section><h2>Poids</h2><p>${nb(der, 1)} kg à la dernière pesée.</p><p class="g pt">Départ : ${nb(S.dep.poids, 1)} kg le ${D.dte(S.dep.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}. <button class="lien" data-a="depart">Corriger</button></p><form class="r" id="pesee"><input name="p" ${num} placeholder="Poids en kg" aria-label="Poids en kg"><button class="go" style="width:auto">Ajouter</button></form>${courbe(l)}<p class="bl" style="margin-top:14px">${conseil(l)}</p>${l.length > 1 ? '<button class="lien" data-a="annule">Supprimer la dernière pesée</button>' : ''}</section>
  ${pal.length ? `<section><h2>Tes paliers</h2><p class="g" style="margin-bottom:8px">Calculés depuis ton poids de départ, sans date limite. Choisis une récompense pour chacun, autre chose que de la nourriture.</p><ul class="pal">${pal.map(p => `<li class="${bas <= p ? 'fait' : ''}"><b>${p} kg</b><input data-r="p${p}" value="${esc(S.rew['p' + p])}" placeholder="${bas <= p ? 'Atteint, bravo' : 'Ta récompense'}" maxlength="60" aria-label="Récompense à ${p} kg"></li>`).join('')}</ul></section>` : ''}
  <section><h2>Tour de taille</h2><p style="margin-bottom:10px">${t.length ? `${nb(t.at(-1)[1], 1)} cm à la dernière mesure.${Math.abs(dt) >= .5 ? ` ${nb(Math.abs(dt), 1)} cm de ${dt > 0 ? 'moins' : 'plus'} depuis la première.` : ''}` : 'Il peut diminuer même quand la balance ne bouge pas.'}</p><form class="r" id="taille"><input name="p" ${num} placeholder="Tour en cm" aria-label="Tour de taille en cm"><button class="go" style="width:auto">Ajouter</button></form><p class="g pt" style="margin-top:10px">Une fois par mois, debout, ventre relâché, le mètre ruban au niveau du nombril.</p>${t.length ? '<button class="lien" data-a="annuleT">Supprimer la dernière mesure</button>' : ''}</section>
  <section><h2>Bilan par saison</h2>${sa.slice(-3).reverse().map((x, i) => `<h3 style="margin:14px 0 4px">Saison ${n0 - i}${i ? '' : ', en cours'}</h3><ul class="ing"><li><span>Journées validées</span><b>${x.repas} sur ${x.n}</b></li><li><span>Missions physiques</span><b>${x.missions} sur ${x.n}</b></li><li><span>Séances de sport</span><b>${x.seances}</b></li></ul>`).join('')}</section></div>`;
}

/* ---------- Profil ---------- */
const regle = (t, c) => `<details><summary>${t}</summary><div>${c}</div></details>`;
function profil() {
  const B = D.bilan(S.progs, S.days, auj()), N = D.niveau(B.xp), X = D.XP, o = opt(), b = D.besoins(S.p), mis = Object.values(S.days).filter(d => d.c).length, sea = Object.values(S.days).filter(d => d.s).length;
  const but = [...new Set([...D.TITRES.map(t => t[0]), ...Object.values(D.R).filter(r => r.v).map(r => r.v)])].sort((a, b) => a - b).filter(n => n > N.n).slice(0, 4);
  const gain = [['Un repas du programme, repas libre compris', X.repas], ['Tes 8 verres d’eau', X.eau], ['Le bilan de ta journée, même mauvaise', X.bilan], ['Ta mission physique du jour', X.defi], ['Une séance de sport, 4 par semaine au plus', X.seance], ['Le défi de la semaine', X.hebdo]];
  return `<div class="page"><p class="g">${D.titre(N.n)}</p><h1>${esc(S.p.nom)}</h1><div class="bl" style="margin-top:14px"><div class="r"><h2>Niveau ${N.n}</h2><span class="xp">${N.xp} / ${N.max} XP</span></div><div class="jauge" style="margin-top:10px"><i style="width:${N.xp / N.max * 100}%"></i></div></div>
  <dl class="st">${[[nb(B.xp), 'XP au total'], [B.total, B.total > 1 ? 'jours validés' : 'jour validé'], [B.max, 'meilleure série'], [mis, mis > 1 ? 'missions faites' : 'mission faite'], [sea, sea > 1 ? 'séances' : 'séance'], [B.jok, B.jok > 1 ? 'jokers restants' : 'joker restant']].map(([v, t]) => `<div><dd>${v}</dd><dt>${t}</dt></div>`).join('')}</dl>
  <section id="regles"><h2>Les règles du jeu</h2><p>Chaque semaine est un trajet sur la carte de la ville, et chaque jour une étape. Tu avances en mangeant tes repas, en buvant et en bougeant. Une saison dure quatre semaines et traverse quatre quartiers.</p>
  <h3 style="margin:18px 0 4px">Ce qui rapporte des XP</h3><ul class="ing">${gain.map(([t, x]) => `<li><span>${t}</span><b class="xp">+${x}</b></li>`).join('')}</ul>
  ${regle('Valider une journée', '<p>Coche au moins trois repas sur quatre : l’étape devient rose sur la carte. Tu as oublié de cocher ? Touche un jour passé de la semaine en cours et rattrape-le.</p>')}
  ${regle('La série et les jokers', '<p>Des journées validées à la suite forment une série. Tu as 2 jokers par semaine : un jour manqué en utilise un et ta série tient bon. Sans joker, la série repart de zéro, mais tu gardes tous tes XP et ton niveau.</p>')}
  ${regle('Les missions physiques', '<p>Une mission par jour, faisable à la maison ou dehors. Elles sont douces les deux premières semaines, puis progressent sur trois mois. Certaines proposent une vidéo YouTube pour voir le geste : fais-en moins qu’elle si tu veux. Tu peux toujours en faire moins, aller plus lentement ou marcher à la place : la mission compte.</p><p>Arrête-toi en cas de douleur. Une douleur dans la poitrine, un malaise ou un essoufflement anormal : appelle le 15 ou le 112. Demande à ton médecin si un mouvement t’est déconseillé.</p>')}
  ${regle('Le défi de la semaine', '<p>Il change à chaque quartier et porte toujours sur le mouvement. La jauge de l’accueil montre où tu en es. Il se gagne une fois par semaine.</p>')}
  ${regle('Les niveaux et les récompenses', `<p>Le niveau 2 demande ${D.pour(1)} XP, puis chaque niveau en demande 26 de plus que le précédent. À raison de 700 XP par semaine, compte environ 3 semaines pour le niveau 10, 2 mois pour le 20 et un an pour le 50.</p><p>En montant, tu débloques des desserts, des titres et de vrais cadeaux aux niveaux ${D.CADEAUX.join(', ')}. Écris-les plus bas avec la personne qui te les offre.</p>`)}
  ${regle('Ce qui ne compte jamais', '<p>Ton poids et tes compléments ne donnent ni ne retirent d’XP. Sauter un repas ne rapporte rien. Personne ne perd de niveau, et il n’y a pas de classement.</p>')}</section>
  <section><h2>Prochains déblocages</h2><ul class="pal">${but.map(n => `<li><b>Niv. ${n}</b><div>${D.butin(n).filter(x => x !== 'Un vrai cadeau').join('<br>')}${D.CADEAUX.includes(n) ? `<input data-r="n${n}" value="${esc(S.rew['n' + n])}" placeholder="Un vrai cadeau à choisir" maxlength="60" aria-label="Cadeau du niveau ${n}" style="margin-top:6px">` : ''}</div></li>`).join('')}</ul></section>
  <section><h2>Tes repères</h2><p>Environ ${nb(b.kcal)} kcal et ${b.prot} g de protéines par jour, d’après tes réponses. C’est une estimation à montrer à ton médecin.</p></section>
  <section><h2>Réglages</h2><div class="liste" style="gap:8px"><button class="go sec" style="display:block;text-align:center" data-a="refaire">Refaire le questionnaire</button><button class="go sec" style="display:block;text-align:center" data-a="copier">Copier ma sauvegarde</button><button class="go sec" style="display:block;text-align:center" data-a="restaurer">Restaurer une sauvegarde</button>${RELAIS ? '<button class="go sec" style="display:block;text-align:center" data-a="ouvreCode">Changer le code d’accès</button>' : ''}</div><p class="g pt" style="margin-top:12px">Tout est enregistré sur ce téléphone. Copie ta sauvegarde dans Notes de temps en temps : effacer les données de Safari ou supprimer l’icône peut tout faire disparaître.</p><button class="lien" data-a="effacer">Effacer toutes mes données</button></section>
  <section>${regle('Crédits des photos', `<p class="pt">Photos d’illustration publiées sur Unsplash : ${Object.entries(CREDITS).map(([k, [n, u, i]]) => `${k === 'libre' ? 'Repas libre' : D.nom(k)} par <a href="https://unsplash.com/photos/${encodeURIComponent(i)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join(', ')}.</p>`)}</section></div>`;
}

/* ---------- Rendu ---------- */
const ICO = { accueil: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', semaine: 'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5', recettes: 'M6 2v8M3 2v5a3 3 0 006 0V2M6 10v12M17 2c-3 2-3 9 0 11v9', courses: 'M2 3h3l3 12h11l2-8H6M9 20h.01M18 20h.01', suivi: 'M3 20h18M5 16l5-6 4 3 6-9', profil: 'M12 12a4.500 4.500 0 100-9 4.500 4.500 0 000 9zM3.500 21c1-4.500 4.500-6 8.500-6s7.500 1.500 8.500 6' };
const VUES = { accueil, semaine, recettes, courses: listeCourses, suivi, profil };
function rendre() {
  if (charge) return;
  if (Q) return questionnaire(); if (!S.p || !S.progs.length) { Q = { i: 0, d: 0, r: base() }; return questionnaire(); }
  app.innerHTML = typo(VUES[onglet]()); $('#nav').hidden = false;
  $('#nav').innerHTML = Object.entries({ accueil: 'Accueil', semaine: 'Semaine', recettes: 'Recettes', courses: 'Courses', suivi: 'Suivi', profil: 'Profil' }).map(([k, t]) => `<button data-a="onglet" data-v="${k}" ${k === onglet ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>${t}</button>`).join('');
}
function maj(fn) {
  const d = jourVu || auj(); if (d > auj()) return; const av = D.bilan(S.progs, S.days, auj()), x = S.days[d] = { ...fait(d) }; fn(x); sauve(); rendre();
  const ap = D.bilan(S.progs, S.days, auj()), n = D.niveau(ap.xp).n, g = ap.xp - av.xp;
  if (n > (S.vu || 1)) { const b = []; for (let i = S.vu + 1; i <= n; i++) b.push(...D.butin(i).map(t => t === 'Un vrai cadeau' && S.rew['n' + i] ? 'Cadeau : ' + S.rew['n' + i] : t)); S.vu = n; sauve(); ouvrir(`<h1>Niveau ${n}</h1><p>Bien joué ${esc(S.p.nom)}. ${b.length ? 'Tu débloques :' : `Encore un cran sur la carte. Le niveau suivant demande ${D.pour(n)} XP.`}</p>${b.length ? `<ul class="ing">${b.map(t => `<li><b style="white-space:normal">${esc(t)}</b></li>`).join('')}</ul>` : ''}<button class="go" data-a="fermer">Continuer</button>`); }
  else if (g >= D.XP.hebdo) dit(`Défi de la semaine réussi, +${g} XP`); else if (g > 0) dit(`+${g} XP`);
}

/* ---------- Minuteur ---------- */
let M = null, tM, son;
function minuteur(min, t) { son ??= new (window.AudioContext || window.webkitAudioContext)(); son.resume?.(); M = { fin: Date.now() + min * 6e4, t, sonne: false }; clearInterval(tM); tM = setInterval(tic, 500); tic(); if (dlg.open) dlg.close(); dit('Garde Ravito ouvert pour entendre la sonnerie.'); }
function tic() { const e = $('#minuteur'); if (!M) { e.hidden = true; clearInterval(tM); return; } const s = Math.max(0, Math.ceil((M.fin - Date.now()) / 1000)); e.hidden = false; e.innerHTML = `<span>${esc(M.t)}</span><b>${s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'C’est prêt'}</b><button data-a="stop">Arrêter</button>`;
  if (!s && !M.sonne) { M.sonne = true; for (let i = 0; i < 6; i++) { const o = son.createOscillator(), g = son.createGain(); o.frequency.value = i % 2 ? 880 : 660; g.gain.value = .25; o.connect(g).connect(son.destination); o.start(son.currentTime + i * .3); o.stop(son.currentTime + i * .3 + .2); } } }

/* ---------- Actions ---------- */
const bascule = (o, k) => { if (o[k]) delete o[k]; else o[k] = 1; };
const A = {
  suite, retour, duel, fermer: () => dlg.close(), claude: () => S.p.accord ? demander() : ouvrir('<h2>Demander à Claude</h2><p>Tes goûts, tes aliments à éviter (allergies comprises), ton budget, ton temps de cuisine, ton nombre de séances et ton moment de faim seront envoyés à Claude, l’intelligence artificielle d’Anthropic, en passant par Cloudflare. Ton prénom, ton âge, ta taille et ton poids ne partent pas. Anthropic peut conserver la demande 30 jours.</p><button class="go" data-a="accepte">J’accepte et je lance</button><button class="lien" data-a="fermer">Non merci</button>'),
  accepte: () => { S.p.accord = true; sauve(); dlg.close(); demander(); },
  rep: (v, e) => { const n = e.dataset.n, r = Q.r; if (e.dataset.m) { r[n] = r[n].includes(v) ? r[n].filter(x => x !== v) : [...r[n], v]; } else r[n] = ['seances', 'budget', 'temps', 'libre'].includes(n) ? +v : v; const y = scrollY; questionnaire(); scrollTo(0, y); $(`[data-n="${n}"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  accord: (v, e) => { Q.r.accord = e.checked; },
  onglet: v => { onglet = v; jourVu = null; semaineVue = 0; rendre(); scrollTo(0, 0); },
  jour: v => { jourVu = v === auj() ? null : v; rendre(); },
  defi: () => maj(x => bascule(x, 'c')), seance: () => maj(x => bascule(x, 's')),
  repas: v => maj(x => { x.m = { ...x.m }; bascule(x.m, v); }), compl: v => maj(x => { x.k = { ...x.k }; bascule(x.k, v); }),
  eau: v => maj(x => { x.e = x.e === +v ? +v - 1 : +v; }), bilan: v => maj(x => { x.b = x.b === +v ? 0 : +v; }),
  libre: () => ouvrir('<h2>Repas libre</h2><p>Mange ce qui te fait plaisir, seul ou avec des amis. Il fait partie du programme et rapporte les mêmes XP que les autres.</p><button class="go" data-a="fermer">Compris</button>'),
  recette, parts: (v, e) => { parts = +v; recette(e.dataset.k); }, filtre: v => { filtre = v; rendre(); }, minuteur: (v, e) => minuteur(+v, e.dataset.t), stop: () => { M = null; tic(); },
  sem: v => { semaineVue += +v; rendre(); scrollTo(0, 0); }, nb: v => { nbJours = +v; rendre(); },
  coche: (v, e) => { if (e.checked) S.ck[v] = 1; else delete S.ck[v]; sauve(); const y = scrollY; rendre(); scrollTo(0, y); $(`[data-a="coche"][data-v="${v}"]`)?.focus({ preventScroll: true }); }, decoche: () => { S.ck = {}; sauve(); rendre(); },
  refaire: () => { dlg.close(); Q = { i: 1, d: 0, r: { ...base(), ...structuredClone(S.p), poids: poidsListe().at(-1)?.[1] ?? S.p.poids } }; delete Q.r.o; questionnaire(); scrollTo(0, 0); },
  annule: () => { const d = poidsListe().at(-1)[0]; delete S.w[d]; sauve(); rendre(); },
  annuleT: () => { delete S.t[Object.keys(S.t).sort().at(-1)]; sauve(); rendre(); },
  depart: () => ouvrir(`<h2>Corriger le poids de départ</h2><p>À utiliser seulement si le chiffre du questionnaire était faux. Tes paliers seront recalculés, et tes portions si elles en dépendent. Pour ton poids du jour, ajoute plutôt une pesée.</p><label class="f">Poids de départ en kg<input id="dep" ${num} value="${String(S.dep.poids).replace('.', ',')}"></label><p class="err" id="edep" role="alert"></p><button class="go" data-a="corrige">Corriger</button><button class="lien" data-a="fermer">Annuler</button>`),
  corrige: () => { const v = lire1($('#dep').value); if (!(v >= 40 && v <= 350)) { $('#edep').textContent = 'Vérifie ce poids.'; return; } if (v < S.p.but) { $('#edep').textContent = `Il ne peut pas être sous ton poids visé, ${nb(S.p.but)} kg.`; return; } corriger(v); dlg.close(); rendre(); dit('Départ corrigé.'); },
  copier: async () => { const t = JSON.stringify({ ...S, code: '' }); try { await navigator.clipboard.writeText(t); dit('Sauvegarde copiée. Colle-la dans Notes.'); } catch { ouvrir(`<h2>Ta sauvegarde</h2><p>Sélectionne tout et copie.</p><textarea rows="8" readonly aria-label="Sauvegarde">${esc(t)}</textarea><button class="go" data-a="fermer">Fermer</button>`); } },
  restaurer: () => ouvrir('<h2>Restaurer</h2><p>Colle ta sauvegarde. Elle remplacera ce qui est sur ce téléphone.</p><textarea id="sv" rows="7" aria-label="Sauvegarde"></textarea><p class="err" id="esv" role="alert"></p><button class="go" data-a="restaure">Remplacer mes données</button><button class="lien" data-a="fermer">Annuler</button>'),
  restaure: () => { try { const j = JSON.parse($('#sv').value); if (j.v !== 1 || !j.p?.o || !Array.isArray(j.progs) || !j.progs.length) throw 0; const o = j.p.o; j.progs = j.progs.map(p => { if (!/^\d{4}-\d\d-\d\d$/.test(p.start)) throw 0; return { start: p.start, src: p.src === 'claude' ? 'claude' : 'app', sem: p.sem.slice(0, 4).map(s => { if (s.j.length !== 7 || !D.HEBDO[s.h]) throw 0; s.j.forEach(x => { if (!D.R[x.b] || !(D.R[x.d] || x.d === 'libre')) throw 0; }); return s; }) }; }); if (j.progs.some(p => p.sem.length !== 4)) throw 0; D.portions(j.p, o.non, o.whey); S = { ...structuredClone(VIDE), ...j, code: S.code }; if (!(S.dep?.poids > 0 && /^\d{4}-\d\d-\d\d$/.test(S.dep.date))) S.dep = null; depart(); D.migrer(S.progs, S.days, auj(), S.p.seances); sauve(); dlg.close(); onglet = 'accueil'; rendre(); dit('Sauvegarde restaurée.'); } catch { $('#esv').textContent = 'Ce texte n’est pas une sauvegarde Ravito complète.'; } },
  effacer: () => ouvrir('<h2>Tout effacer ?</h2><p>Niveaux, repas cochés et pesées disparaîtront de ce téléphone. Sans sauvegarde copiée, rien ne pourra les récupérer.</p><button class="go" data-a="efface">Effacer définitivement</button><button class="lien" data-a="fermer">Garder mes données</button>'),
  efface: () => { const c = S.code; S = { ...structuredClone(VIDE), code: c }; sauve(); dlg.close(); Q = null; rendre(); scrollTo(0, 0); },
  ouvreCode: demandeCode, code: () => { const v = $('#code').value.trim(); if (!v) return; S.code = v.slice(0, 80); sauve(); dlg.close(); if (S.p?.accord && S.progs.at(-1)?.src !== 'claude') demander(); else dit('Code enregistré.'); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset.v, b); else if (e.target === dlg) dlg.close(); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[data-a]')) { e.preventDefault(); A.jour(e.target.dataset.v); } });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.q) Q.r[t.dataset.q] = t.value; if (t.dataset.r) { S.rew[t.dataset.r] = t.value; sauve(); } });
document.addEventListener('change', e => { const t = e.target; if (!t.dataset.c) return; const q = D.place(S.progs, t.dataset.d); q.j[t.dataset.c] = t.value; sauve(); const y = scrollY; rendre(); scrollTo(0, y); dit('Plat changé, les courses suivent.'); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'taille') { const c = lire1(e.target.p.value); if (!(c >= 50 && c <= 250)) return dit('Vérifie cette mesure, en centimètres.'); S.t[auj()] = c; sauve(); rendre(); return dit('Mesure enregistrée.'); } if (e.target.id !== 'pesee') return; const v = lire1(e.target.p.value), der = poidsListe().at(-1)?.[1] ?? S.p.poids; if (!(v >= 40 && v <= 350) || Math.abs(v - der) > der * .15) return dit('Ce poids paraît faux. Vérifie le chiffre.'); const bas = Math.min(...Object.values(S.w), S.dep.poids); S.w[auj()] = v; sauve(); rendre(); const p = lesPaliers().filter(x => v <= x && bas > x).at(-1); if (p) ouvrir(`<h1>Palier ${p} kg</h1><p>${S.rew['p' + p] ? 'Ta récompense : <b>' + esc(S.rew['p' + p]) + '</b>.' : 'Tu l’as atteint. Choisis-toi une récompense.'}</p><button class="go" data-a="fermer">Continuer</button>`); else dit('Pesée enregistrée.'); });
let jourRendu = auj(); document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (M) tic(); if (auj() !== jourRendu) { jourRendu = auj(); jourVu = null; rendre(); } } });
if (S.p && S.progs.length) { depart(); D.migrer(S.progs, S.days, auj(), S.p.seances); sauve(); }
navigator.storage?.persist?.().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
rendre();
