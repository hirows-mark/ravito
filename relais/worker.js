// Relais entre l'application et Claude. Il garde la clé secrète, vérifie le code d'accès et n'enregistre rien.
import Anthropic from '@anthropic-ai/sdk';
import { R, DEFIS, HEBDO, INTERDITS, hebdos, permis, ingr, macros } from '../site/donnees.js';

const garde = (l, ok, max) => Array.isArray(l) ? [...new Set(l)].filter(x => ok.includes(x)).slice(0, max) : [];
const parmi = (v, l, d) => l.includes(v) ? v : d;
export function nettoyer(b) {
  const plats = Object.keys(R).filter(k => R[k].t === 'd');
  return { non: garde(b?.non, Object.keys(INTERDITS), 10), aime: garde(b?.aime, plats, 20), moins: garde(b?.moins, plats, 20), budget: parmi(b?.budget, [50, 65, 999], 65), temps: parmi(b?.temps, [30, 45, 60], 45), seances: parmi(b?.seances, [0, 1, 2, 3, 4, 5], 3), faim: parmi(b?.faim, ['matin', 'aprem', 'soir', 'varie'], 'varie'), libre: parmi(b?.libre, [0, 1, 2, 3, 4, 5, 6], 5), saison: Number.isInteger(b?.saison) ? Math.min(99, Math.max(1, b.saison)) : 1 };
}

const obj = p => ({ type: 'object', properties: p, required: Object.keys(p), additionalProperties: false });
const rep = (n, p, ref) => Object.fromEntries(Array.from({ length: n }, (_, i) => [p + (i + 1), { $ref: '#/$defs/' + ref }]));
export function schema(ds, ps, hs = hebdos(5)) {
  return { ...obj(rep(4, 's', 'semaine')), $defs: {
    jour: obj({ petit_dejeuner: { type: 'string', enum: ps }, diner: { type: 'string', enum: [...ds, 'libre'] }, defi: { type: 'string', enum: Object.keys(DEFIS) }, phrase: { type: 'string' } }),
    semaine: obj({ conseil: { type: 'string' }, defi_semaine: { type: 'string', enum: hs }, ...rep(7, 'j', 'jour') }),
  } };
}

const CONSIGNE = `Tu composes un mois de repas pour un adulte qui perd du poids à un rythme modéré, suivi par son médecin. Il aime les jeux vidéo et veut manger des plats qui lui font plaisir.

L'application calcule elle-même les portions, les calories et les courses. Tu choisis uniquement les plats du catalogue, les défis et les textes.

Fonctionnement : le dîner est cuisiné en double et sert de déjeuner le lendemain. Un même plat revient donc sur deux repas. Un dîner par semaine est « libre ».

Règles de composition :
- Mets « libre » au dîner du jour indiqué, et à aucun autre.
- Fais revenir souvent les plats aimés, et évite les plats écartés.
- Laisse au moins trois jours entre deux dîners identiques, y compris d'une semaine à l'autre, et évite deux soirs de suite la même famille de protéines.
- Propose un poisson une fois par semaine si le catalogue le permet.
- Respecte le budget et le temps de cuisine. Avec un budget serré, privilégie les plats les moins chers.
- Si la faim vient le matin, choisis surtout des petits-déjeuners aux œufs ou au fromage blanc.
- Varie les petits-déjeuners. N'utilise pas deux fois la même mission dans une semaine, et alterne marche, renforcement et mobilité.
- Semaines s1 et s2 : uniquement des missions de niveau 1. Semaines s3 et s4 : mélange les niveaux 1 et 2.
- Toutes les recettes se cuisinent à l'Air Fryer. Seuls les pâtes et le riz cuisent à l'eau.

Règles d'écriture :
- Français simple, tutoiement, ton chaleureux d'un grand frère. Sans émoji, sans tiret long.
- « phrase » : une phrase positive de 100 caractères au plus, différente chaque jour, sur la régularité, la cuisine ou l'énergie.
- « conseil » : une ou deux phrases pratiques, 180 caractères au plus, liées aux plats de la semaine.
- Ne parle jamais de poids, de calories, d'apparence, de culpabilité, de compensation ou de repas à sauter. Ne donne aucun conseil médical ni sur les compléments.`;

export function demande(o) {
  const ds = permis('d', o.non), ps = permis('p', o.non), ligne = k => `${k} : ${R[k].n}, ${R[k].g || 'petit-déjeuner'}, ${R[k].m} min, ${macros(ingr(k, { non: o.non })).e.toFixed(2)} €`;
  const dire = { 50: 'serré', 65: 'moyen', 999: 'libre' }, faim = { matin: 'le matin', aprem: "l'après-midi", soir: 'le soir', varie: 'à des moments variables' };
  return { ds, ps, texte: `Saison ${o.saison}.\nPlats aimés : ${o.aime.filter(k => ds.includes(k)).join(', ') || 'aucun en particulier'}.\nPlats écartés : ${o.moins.filter(k => ds.includes(k)).join(', ') || 'aucun'}.\nBudget : ${dire[o.budget]}. Temps de cuisine le soir : ${o.temps === 60 ? 'peu importe' : o.temps + ' min'}. Séances de sport : ${o.seances} par semaine. Faim surtout ${faim[o.faim]}.\nDîner libre : jour j${o.libre + 1} de chaque semaine.\n\nPetits-déjeuners :\n${ps.map(ligne).join('\n')}\n\nDîners (prix par portion) :\n${ds.map(ligne).join('\n')}\n\nMissions physiques du jour :\n${Object.entries(DEFIS).map(([k, x]) => `${k} (niveau ${x.n}) : ${x.t}`).join('\n')}\n\nDéfis de la semaine :\n${hebdos(o.seances).map(k => `${k} : ${HEBDO[k].t}`).join('\n')}` };
}

async function composer(o, env) {
  const { ds, ps, texte } = demande(o); if (ds.length < 4 || !ps.length) return { erreur: 'Il reste trop peu de recettes avec ces aliments à éviter.' };
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL, maxRetries: 1, timeout: 240000 });
  const r = await client.beta.messages.create({
    model: 'claude-opus-5-6', max_tokens: 16000, thinking: { type: 'adaptive' },
    betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: schema(ds, ps, hebdos(o.seances)) } },
    system: CONSIGNE, messages: [{ role: 'user', content: texte }],
  });
  if (r.stop_reason !== 'end_turn') { console.error('arrêt', r.stop_reason); return { erreur: 'Claude n’a pas pu composer ce mois. Réessaie dans quelques minutes.' }; }
  const j = JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
  return { semaines: [1, 2, 3, 4].map(s => ({ conseil: j['s' + s].conseil, defi_semaine: j['s' + s].defi_semaine, jours: [1, 2, 3, 4, 5, 6, 7].map(d => j['s' + s]['j' + d]) })) };
}

async function memeCode(a, b) {
  const h = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), [x, y] = await Promise.all([h(a), h(b)]);
  return x.reduce((d, v, i) => d | (v ^ y[i]), 0) === 0;
}

export default {
  async fetch(req, env, ctx) {
    const tete = { 'access-control-allow-origin': env.ORIGINE, vary: 'origin', 'cache-control': 'no-store', 'content-type': 'application/json; charset=utf-8' };
    const non = (erreur, status) => new Response(JSON.stringify({ erreur }), { status, headers: tete });
    if (new URL(req.url).pathname !== '/programme') return non('Adresse inconnue.', 404);
    if (req.headers.get('origin') !== env.ORIGINE) return non('Origine refusée.', 403);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...tete, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type, x-code', 'access-control-max-age': '86400' } });
    if (req.method !== 'POST') return non('Méthode refusée.', 405);
    if (!env.ANTHROPIC_API_KEY || !env.CODE_ACCES) return non('Le relais n’est pas encore configuré.', 503);
    if (env.LIMITE && !(await env.LIMITE.limit({ key: req.headers.get('cf-connecting-ip') || 'x' })).success) return non('Trop de demandes. Attends une minute.', 429);
    if (!(await memeCode(req.headers.get('x-code') || '', env.CODE_ACCES))) return non('Code d’accès refusé. Vérifie-le dans Profil, puis Réglages.', 401);
    const brut = await req.text(); if (brut.length > 4000) return non('Demande trop longue.', 413);
    let o; try { o = nettoyer(JSON.parse(brut)); } catch { return non('Demande illisible.', 400); }

    // L'iPhone coupe une connexion muette : on envoie une espace toutes les 10 s, puis le JSON.
    const { readable, writable } = new TransformStream(), w = writable.getWriter(), enc = new TextEncoder();
    ctx.waitUntil((async () => {
      const bat = setInterval(() => w.write(enc.encode(' ')).catch(() => {}), 10000); let rep;
      try { rep = await composer(o, env); } catch (e) {
        console.error(e?.status || '', e?.name || 'erreur');
        rep = { erreur: e instanceof Anthropic.AuthenticationError ? 'La clé de Claude est refusée. Préviens la personne qui gère Ravito.' : e instanceof Anthropic.RateLimitError ? 'Claude est très demandé. Réessaie dans quelques minutes.' : 'Claude ne répond pas. Tu gardes le mois composé par l’application.' };
      } finally { clearInterval(bat); }
      await w.write(enc.encode(JSON.stringify(rep))).catch(() => {}); await w.close().catch(() => {});
    })());
    return new Response(readable, { headers: tete });
  },
};
