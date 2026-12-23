// Catalogue, calculs et règles du jeu. Aucun accès à la page : ce module sert aussi au relais et aux tests.

// Pour 100 g : kcal, protéines, glucides, lipides. Puis prix estimé en €/kg, rayon, poids et nom d'une pièce.
export const F = {
  poulet: ['Blanc de poulet', 110, 23, 0, 2, 9, 'Boucherie et poisson'],
  boeuf: ['Bœuf haché 5 %', 135, 21, 0, 5, 13, 'Boucherie et poisson'],
  saumon: ['Pavé de saumon', 200, 20, 0, 13, 22, 'Boucherie et poisson'],
  pdt: ['Pommes de terre', 77, 2, 16, .1, 1.4, 'Fruits et légumes'],
  crud: ['Salade, tomate, oignon', 20, 1, 3.5, .2, 3, 'Fruits et légumes'],
  banane: ['Banane', 90, 1, 20, .3, 1.85, 'Fruits et légumes', 120, 'banane'],
  pomme: ['Pomme', 52, .3, 12, .2, 2.2, 'Fruits et légumes', 150, 'pomme'],
  fb: ['Fromage blanc 0 %', 48, 8, 4, 0, 1.85, 'Frais'],
  oeuf: ['Œufs', 145, 13, 1, 10, 4.8, 'Frais', 50, 'œuf'],
  ched: ['Cheddar', 400, 24, 1, 33, 10, 'Frais'],
  mozza: ['Mozzarella', 250, 18, 1, 19, 9, 'Frais'],
  emm: ['Emmental râpé', 380, 28, 0, 30, 9, 'Frais'],
  soja: ['Yaourt de soja nature', 50, 4, 2, 2.3, 3, 'Frais'],
  leg: ['Légumes surgelés nature', 40, 2, 6, .5, 2.25, 'Surgelés'],
  pates: ['Pâtes', 350, 12, 70, 2, 1.5, 'Épicerie'],
  riz: ['Riz', 350, 7, 78, 1, 2, 'Épicerie'],
  bun: ['Pain burger complet', 265, 9, 45, 4.5, 6, 'Épicerie', 70, 'pain'],
  pain: ['Pain complet', 240, 9, 42, 3, 4, 'Épicerie'],
  wrap: ['Tortillas de blé', 300, 8, 50, 7, 5, 'Épicerie', 60, 'tortilla'],
  hr: ['Haricots rouges égouttés', 110, 8, 14, .6, 3, 'Épicerie'],
  lent: ['Lentilles corail', 345, 25, 50, 1.5, 4, 'Épicerie'],
  coco: ['Lait de coco léger', 70, .8, 2, 6.5, 4, 'Épicerie'],
  thon: ['Thon au naturel égoutté', 115, 26, 0, 1, 12, 'Épicerie'],
  tom: ['Sauce tomate nature', 35, 1.5, 6, .3, 2.5, 'Épicerie'],
  bbq: ['Sauce barbecue', 150, 1, 35, .5, 5, 'Épicerie'],
  avoine: ['Flocons d’avoine', 370, 13, 60, 7, 1.75, 'Épicerie'],
  corn: ['Cornflakes nature', 375, 7, 82, 1, 4, 'Épicerie'],
  pb: ['Beurre de cacahuète', 600, 25, 12, 50, 7, 'Épicerie'],
  am: ['Amandes', 610, 21, 9, 51, 14, 'Épicerie'],
  tour: ['Graines de tournesol', 600, 21, 15, 51, 8, 'Épicerie'],
  choco: ['Chocolat noir', 580, 8, 35, 43, 10, 'Épicerie'],
  mout: ['Moutarde', 140, 7, 6, 9, 4, 'Épicerie'],
  huile: ['Huile d’olive', 900, 0, 0, 100, 8, 'Épicerie'],
  lev: ['Levure chimique', 0, 0, 0, 0, 10, 'Épicerie'],
  whey: ['Whey isolate', 380, 85, 4, 2, 25, 'Épicerie'],
};
export const RAYONS = ['Fruits et légumes', 'Boucherie et poisson', 'Frais', 'Surgelés', 'Épicerie'];

// t : p petit-déjeuner, d dîner, x goûter, z dessert à débloquer (y parts, v niveau). a : minuteurs Air Fryer.
const FRITES = 'Pommes de terre en quartiers, huile et paprika. Air Fryer 200 °C, 22 à 25 min, en secouant à mi-cuisson.';
export const R = {
  bowl: { n: 'Bowl avoine et banane', t: 'p', m: 3, i: [['avoine', 80], ['banane', 120], ['pb', 20], ['fb', 250]], s: ['Mélange le fromage blanc et les flocons.', 'Ajoute la banane en rondelles et le beurre de cacahuète. Se prépare aussi la veille.'] },
  tart: { n: 'Tartines aux œufs', t: 'p', m: 8, i: [['pain', 100], ['oeuf', 150], ['fb', 150], ['pomme', 150]], s: ['Brouille les œufs à feu doux jusqu’à ce qu’ils soient pris.', 'Grille le pain, pose les œufs dessus.', 'Fromage blanc et pomme à côté.'] },
  panc: { n: 'Pancakes à la banane', t: 'p', m: 12, i: [['avoine', 75], ['banane', 120], ['oeuf', 100], ['fb', 150], ['huile', 4]], s: ['Mixe les flocons, la banane et les œufs.', 'Cuis de petits pancakes à la poêle, 2 min par face.', 'Sers avec le fromage blanc.'] },
  toast: { n: 'Tartines cacahuète et banane', t: 'p', m: 4, i: [['pain', 110], ['pb', 25], ['banane', 120], ['fb', 200]], s: ['Grille le pain, tartine le beurre de cacahuète.', 'Ajoute la banane en rondelles, fromage blanc à côté.'] },
  snack: { n: 'Shaker, pomme et amandes', t: 'x', m: 2, i: [['whey', 30], ['pomme', 150], ['am', 25]], s: ['30 g de whey dans 300 ml d’eau, après la séance ou au goûter.', 'La pomme et les amandes avec.'] },
  gout: { n: 'Fromage blanc, pomme et amandes', t: 'x', m: 2, i: [['fb', 250], ['pomme', 150], ['am', 25]], s: ['Coupe la pomme en dés, mélange avec le fromage blanc et les amandes.'] },

  kebab: { n: 'Assiette kebab', t: 'd', m: 35, g: 'poulet', c: 'Sauce', i: [['poulet', 160], ['pdt', 380], ['crud', 250], ['fb', 100], ['huile', 12]], s: [FRITES, 'Émince le poulet : huile, cumin, paprika, ail. Air Fryer 190 °C, 12 à 15 min.', 'Sauce blanche : fromage blanc, ail, citron, herbes. Sers avec les crudités.'], a: [['Potatoes', 24], ['Poulet', 13]] },
  burger: { n: 'Burger maison et potatoes', t: 'd', m: 35, g: 'boeuf', c: 'Sauce', i: [['bun', 70], ['boeuf', 150], ['ched', 20], ['pdt', 300], ['crud', 200], ['fb', 60], ['mout', 10], ['huile', 8]], s: [FRITES, 'Forme le steak, sale, poivre. Poêle bien chaude, jusqu’à 71 °C au cœur.', 'Fais fondre le fromage dessus et toaste le pain.', 'Sauce au fromage blanc et cornichon. Monte le burger, le reste des crudités en salade.'], a: [['Potatoes', 24]] },
  tenders: { n: 'Tenders et potatoes', t: 'd', m: 40, g: 'poulet', c: 'Sauce', i: [['poulet', 160], ['pdt', 320], ['leg', 250], ['oeuf', 50], ['corn', 25], ['fb', 80], ['mout', 10], ['huile', 8]], s: [FRITES, 'Passe les lanières de poulet dans l’œuf battu, puis dans les cornflakes écrasés avec paprika et ail.', 'Air Fryer 190 °C, 12 à 15 min.', 'Sauce au fromage blanc, légumes à côté.'], a: [['Potatoes', 24], ['Tenders', 13]] },
  tacos: { n: 'Tacos poulet façon snack', t: 'd', m: 30, g: 'poulet', c: 'Sauce', i: [['wrap', 120], ['poulet', 160], ['pdt', 180], ['ched', 20], ['crud', 200], ['fb', 80], ['huile', 6]], s: ['Pommes de terre en bâtonnets avec l’huile. Air Fryer 200 °C, 18 à 20 min.', 'Poulet émincé au paprika. Air Fryer 190 °C, 12 à 15 min.', 'Garnis les tortillas : poulet, frites, fromage, sauce au fromage blanc. Plie et fais dorer 2 min par face à la poêle.', 'Les crudités en salade.'], a: [['Frites', 19], ['Poulet', 13]] },
  chili: { n: 'Chili con carne', t: 'd', m: 30, g: 'boeuf', i: [['boeuf', 150], ['hr', 120], ['tom', 200], ['riz', 80], ['leg', 150], ['huile', 8]], s: ['Fais dorer le bœuf avec l’huile, l’ail et le cumin.', 'Ajoute les légumes, la sauce tomate et les haricots rincés. Laisse mijoter 20 min.', 'Cuis le riz à part.'] },
  bolo: { n: 'Pâtes bolognaise', t: 'd', m: 25, g: 'boeuf', i: [['pates', 100], ['boeuf', 150], ['tom', 200], ['leg', 200], ['huile', 6]], s: ['Fais dorer le bœuf avec l’ail et l’huile.', 'Ajoute les légumes et la sauce tomate, 15 min à feu doux.', 'Mélange avec les pâtes cuites.'] },
  hachis: { n: 'Hachis parmentier', t: 'd', m: 45, g: 'boeuf', i: [['pdt', 400], ['boeuf', 160], ['leg', 200], ['tom', 100], ['emm', 20], ['fb', 60], ['huile', 6]], s: ['Cuis les pommes de terre à l’eau, écrase-les avec le fromage blanc.', 'Fais dorer le bœuf avec l’huile, puis ajoute légumes et sauce tomate.', 'Monte dans un plat compatible, fromage dessus. Air Fryer 180 °C, 12 à 15 min.'], a: [['Hachis', 13]] },
  boul: { n: 'Boulettes barbecue et potatoes', t: 'd', m: 40, g: 'boeuf', c: 'Sauce', i: [['boeuf', 160], ['pdt', 370], ['leg', 220], ['bbq', 25], ['fb', 60], ['huile', 8]], s: [FRITES, 'Forme des boulettes avec ail et paprika. Air Fryer 190 °C, 10 à 12 min, 71 °C au cœur.', 'Nappe de sauce barbecue, légumes à côté.'], a: [['Potatoes', 24], ['Boulettes', 11]] },
  saumon: { n: 'Saumon et potatoes', t: 'd', m: 35, g: 'poisson', c: 'Sauce', i: [['saumon', 150], ['pdt', 350], ['leg', 300], ['fb', 80], ['huile', 6]], s: [FRITES, 'Saumon salé, poivré, citronné. Air Fryer 180 °C, 9 à 11 min, 63 °C au cœur.', 'Sauce au fromage blanc, citron et aneth. Légumes à la vapeur.'], a: [['Potatoes', 24], ['Saumon', 10]] },
  thon: { n: 'Pâtes au thon et tomate', t: 'd', m: 15, g: 'poisson', i: [['pates', 115], ['thon', 130], ['tom', 200], ['leg', 200], ['huile', 9]], s: ['Cuis les pâtes.', 'Chauffe la sauce tomate avec les légumes, l’ail et l’huile.', 'Ajoute le thon hors du feu et mélange.'] },
  curry: { n: 'Pâtes au poulet curry', t: 'd', m: 25, g: 'poulet', i: [['poulet', 160], ['pates', 105], ['leg', 250], ['fb', 80], ['huile', 10]], s: ['Cuis les pâtes et les légumes.', 'Poulet émincé avec l’huile et le curry. Air Fryer 190 °C, 12 à 15 min.', 'Hors du feu, mélange tout avec le fromage blanc et un peu d’eau de cuisson.'], a: [['Poulet', 13]] },
  coco: { n: 'Poulet coco et riz', t: 'd', m: 25, g: 'poulet', i: [['poulet', 160], ['riz', 100], ['leg', 250], ['coco', 120], ['huile', 5]], s: ['Cuis le riz.', 'Fais dorer le poulet avec l’huile et le curry.', 'Ajoute les légumes et le lait de coco, 10 min à feu doux.'] },
  rizs: { n: 'Riz sauté poulet et œuf', t: 'd', m: 20, g: 'poulet', i: [['riz', 95], ['poulet', 130], ['oeuf', 50], ['leg', 250], ['huile', 10]], s: ['Cuis le riz et refroidis-le vite sous l’eau.', 'Fais dorer le poulet en dés, puis les légumes.', 'Ajoute l’œuf battu, puis le riz. Assaisonne avec ail, gingembre et citron.'] },
  faj: { n: 'Fajitas au poulet', t: 'd', m: 25, g: 'poulet', c: 'Sauce', i: [['wrap', 120], ['poulet', 160], ['leg', 200], ['crud', 150], ['ched', 20], ['fb', 80], ['huile', 7]], s: ['Poulet et légumes émincés avec l’huile, le paprika et le cumin. Air Fryer 190 °C, 12 à 15 min.', 'Réchauffe les tortillas 20 secondes à la poêle.', 'Garnis avec les crudités et la sauce au citron vert.'], a: [['Poulet', 13]] },
  pizza: { n: 'Pizza express sur tortilla', t: 'd', m: 20, g: 'poulet', i: [['wrap', 120], ['tom', 80], ['mozza', 80], ['poulet', 110], ['crud', 250], ['huile', 5]], s: ['Poulet en dés : Air Fryer 190 °C, 10 à 12 min.', 'Étale la sauce sur les tortillas, ajoute le poulet, le fromage et de l’origan.', 'Air Fryer 180 °C, 5 à 6 min, une tortilla à la fois.', 'Les crudités en salade avec l’huile.'], a: [['Poulet', 11], ['Pizza', 6]] },
  omel: { n: 'Omelette gratinée', t: 'd', m: 30, g: 'oeuf', i: [['oeuf', 150], ['pdt', 300], ['emm', 30], ['crud', 250], ['fb', 100], ['huile', 6]], s: ['Pommes de terre en dés avec l’huile. Air Fryer 200 °C, 18 à 20 min.', 'Verse les œufs battus dessus dans un plat compatible, ajoute le fromage.', 'Air Fryer 170 °C, 10 à 14 min, jusqu’à ce que les œufs soient bien pris.', 'Crudités en salade, fromage blanc en dessert.'], a: [['Pommes de terre', 19], ['Omelette', 12]] },
  dahl: { n: 'Dahl de lentilles et riz', t: 'd', m: 25, g: 'legumes', c: 'Sauce', i: [['lent', 100], ['riz', 65], ['tom', 150], ['coco', 80], ['leg', 150], ['fb', 100], ['huile', 5]], s: ['Fais revenir ail, curry et cumin dans l’huile.', 'Ajoute les lentilles rincées, la sauce tomate, le lait de coco et 250 ml d’eau. 15 à 18 min.', 'Ajoute les légumes, sers avec le riz et une cuillère de fromage blanc.'] },

  mug: { n: 'Gâteau minute au chocolat', t: 'z', v: 3, y: 1, m: 4, i: [['avoine', 30], ['oeuf', 50], ['banane', 60], ['choco', 10], ['lev', 3]], s: ['Écrase la banane, mélange avec l’œuf, les flocons et la levure.', 'Ajoute le chocolat haché. Micro-ondes, 1 min 30 à 2 min dans un grand bol, jusqu’à ce que le centre soit pris.'] },
  bread: { n: 'Banana bread protéiné', t: 'z', v: 7, y: 6, m: 50, i: [['banane', 360], ['oeuf', 100], ['avoine', 120], ['whey', 30], ['fb', 100], ['choco', 30], ['lev', 5]], s: ['Écrase les bananes, ajoute les œufs, le fromage blanc et la whey.', 'Ajoute les flocons et la levure, laisse reposer 10 min.', 'Chocolat haché dedans et dessus, dans un petit moule chemisé.', 'Air Fryer 160 °C, 25 à 30 min. La lame du couteau doit ressortir sèche.'], a: [['Banana bread', 28]] },
  glace: { n: 'Glace minute à la banane', t: 'z', v: 12, y: 2, m: 5, i: [['banane', 240], ['fb', 150], ['pb', 20]], s: ['Congèle les bananes en rondelles la veille.', 'Mixe avec le fromage blanc et le beurre de cacahuète. Sers aussitôt.'] },
  cook: { n: 'Cookies avoine et chocolat', t: 'z', v: 18, y: 6, m: 20, i: [['avoine', 150], ['banane', 240], ['pb', 40], ['choco', 40]], s: ['Écrase les bananes, mélange avec les flocons et le beurre de cacahuète.', 'Ajoute le chocolat haché, forme 6 cookies.', 'Air Fryer 170 °C, 10 à 12 min sur papier cuisson.'], a: [['Cookies', 11]] },
  chee: { n: 'Cheesecake léger', t: 'z', v: 25, y: 6, m: 45, i: [['fb', 600], ['oeuf', 150], ['whey', 30], ['avoine', 80], ['banane', 120], ['huile', 10]], s: ['Mélange les flocons, la banane écrasée et l’huile, tasse au fond du moule.', 'Bats le fromage blanc égoutté, les œufs et la whey, verse dessus.', 'Air Fryer 150 °C, 30 à 35 min, puis une nuit au frais.'], a: [['Cheesecake', 32]] },
};
export const nom = k => R[k]?.n || 'Repas libre';

/* Ce qu'il ne mange pas. Certains aliments se remplacent, d'autres retirent la recette. */
export const INTERDITS = {
  lait: 'Lait et fromage', gluten: 'Gluten', oeuf: 'Œufs', poisson: 'Poisson', arachide: 'Cacahuète', noix: 'Fruits à coque', moutarde: 'Moutarde', soja: 'Soja', poulet: 'Poulet', boeuf: 'Bœuf',
};
const GL = { pates: 'Pâtes sans gluten', bun: 'Pain burger sans gluten', pain: 'Pain sans gluten', wrap: 'Tortillas de maïs sans gluten', avoine: 'Flocons d’avoine sans gluten', corn: 'Cornflakes sans gluten' };
const BLOQUE = { oeuf: ['oeuf'], poisson: ['saumon', 'thon'], poulet: ['poulet'], boeuf: ['boeuf'] };
const remplace = (k, non) => {
  if (non.includes('lait')) { if (k === 'fb') return non.includes('soja') ? null : 'soja'; if (['ched', 'mozza', 'emm', 'whey'].includes(k)) return null; }
  if (k === 'pb' && (non.includes('arachide') || non.includes('noix'))) return 'tour';
  if (k === 'am' && (non.includes('noix') || non.includes('arachide'))) return 'tour';
  if (k === 'mout' && non.includes('moutarde')) return null;
  return k;
};
export const aliment = (k, non = []) => non.includes('gluten') && GL[k] ? GL[k] : F[k][0];
export function permis(t, non = []) {
  return Object.keys(R).filter(k => R[k].t === t && !R[k].i.some(([f]) => non.some(n => BLOQUE[n]?.includes(f)))
    && !(non.includes('lait') && (k === 'pizza' || k === 'chee' || k === 'gout' && non.includes('soja'))));
}

/* Besoins : estimation Mifflin-St Jeor, déficit modéré et plafonné, jamais sous la dépense de repos. */
export function besoins(p) {
  const repos = 10 * p.poids + 6.25 * p.taille - 5 * p.age + (p.sexe === 'f' ? -161 : 5);
  const act = ({ assis: 1.3, debout: 1.4, physique: 1.55 }[p.travail] || 1.3) + .03 * Math.min(5, p.seances || 0);
  const dep = repos * act, perdre = p.but < p.poids - .5;
  const kcal = Math.max(perdre ? dep - Math.min(dep * .2, 800) : dep, repos, 1500);
  return { kcal: Math.round(kcal / 10) * 10, prot: Math.round(Math.min(190, Math.max(80, 1.6 * Math.min(p.poids, p.but))) / 5) * 5 };
}
export function paliers(p) {
  const a = p.poids, b = p.but, l = []; if (b >= a - 1) return [];
  for (const x of [a - 3, a * .95, a * .9]) { const v = Math.round(x); if (v > b && !l.includes(v)) l.push(v); }
  const d = l.length ? l.at(-1) : a, n = Math.max(1, Math.round((d - b) / 5.5));
  for (let i = 1; i <= n; i++) { const v = i === n ? b : Math.round(d - (d - b) * i / n); if (!l.includes(v)) l.push(v); }
  return l;
}

/* Portions : on ajuste d'abord les féculents, puis l'ensemble si nécessaire. */
const FEC = ['pdt', 'pates', 'riz', 'pain', 'avoine', 'lent'];
const DESSERT = [['choco', 20], ['pomme', 150]];
const arr = (k, g) => { const u = F[k][7]; return ['oeuf', 'bun', 'wrap'].includes(k) ? Math.max(1, Math.round(g / u)) * u : g < 15 ? Math.max(1, Math.round(g)) : Math.round(g / 5) * 5; };
export function ingr(k, o = {}) {
  const l = k === 'dessert' ? DESSERT : R[k]?.i; if (!l) return [];
  const non = o.non || [], fixe = k === 'dessert' || R[k].t === 'z' || R[k].t === 'x', s = fixe ? 1 : o.s ?? 1, g = fixe ? 1 : o.g ?? 1, out = [];
  for (const [f, q] of l) { const r = remplace(f, non); if (r) out.push([r, arr(r, q * g * (FEC.includes(f) ? s : 1))]); }
  return out;
}
export const macros = l => l.reduce((a, [k, g]) => { const f = F[k]; a.k += f[1] * g / 100; a.p += f[2] * g / 100; a.g += f[3] * g / 100; a.l += f[4] * g / 100; a.e += f[5] * g / 1000; return a; }, { k: 0, p: 0, g: 0, l: 0, e: 0 });
export function portions(p, non, whey) {
  const kc = (l, fec) => macros(l.filter(([f]) => FEC.includes(f) === fec)).k, moy = (t, fec) => { const l = permis(t, non); return l.reduce((a, k) => a + kc(ingr(k, { non }), fec), 0) / (l.length || 1); };
  const fixe = macros([...ingr('dessert', { non }), ...ingr(whey ? 'snack' : 'gout', { non })]).k, but = besoins(p).kcal - fixe;
  const base = moy('p', false) + 2 * moy('d', false), fec = moy('p', true) + 2 * moy('d', true);
  const s = Math.min(1.4, Math.max(.5, (but - base) / fec));
  return { s: +s.toFixed(2), g: +Math.min(1.25, Math.max(.55, but / (base + s * fec))).toFixed(2) };
}

/* Défis */
export const DEFIS = {
  marche: 'Marche 15 minutes après un repas', debout: 'Lève-toi entre deux parties, cinq fois', manette: 'Garde une bouteille d’eau à côté de la manette', ecran: 'Prends un repas sans aucun écran', legume: 'Ajoute une poignée de légumes à un plat', soda: 'Remplace une boisson sucrée par de l’eau',
  etire: 'Étire-toi 5 minutes', chaise: 'Assieds-toi et relève-toi 10 fois d’une chaise', veille: 'Prépare ton petit-déjeuner de demain', coucher: 'Couche-toi 30 minutes plus tôt', epice: 'Teste une épice que tu n’utilises jamais', photo: 'Prends en photo ta plus belle assiette', souffle: 'Respire lentement pendant 5 minutes', dehors: 'Passe 20 minutes dehors',
  boite: 'Prépare ta boîte du midi à l’avance', lent: 'Pose ta fourchette entre deux bouchées', chambre: 'Laisse ton téléphone hors de la chambre', musique: 'Marche le temps de quatre chansons', partage: 'Fais goûter un plat à quelqu’un', range: 'Range ton plan de travail avant de jouer',
};
export const HEBDO = {
  maison: { t: '3 dîners du programme', n: 3, f: (d, j) => d.m?.[3] && j?.d !== 'libre' }, eau: { t: '5 jours avec tes 8 verres d’eau', n: 5, f: d => d.e >= 8 }, bilan: { t: '5 bilans du soir', n: 5, f: d => d.b },
  seance: { t: '3 séances', n: 3, f: d => d.s }, matin: { t: '5 petits-déjeuners', n: 5, f: d => d.m?.[0] }, missions: { t: '4 missions du jour', n: 4, f: d => d.c },
};
export const PHRASES = ['Tu avances un repas à la fois, et ça compte.', 'Chaque assiette de la carte te rapproche du quartier suivant.', 'Tu as le droit de prendre ton temps. Tu es sur la route.', 'Ce que tu fais aujourd’hui rendra demain plus facile.', 'Une bonne journée commence par un bon petit-déjeuner.', 'Tu apprends à cuisiner pour toi, et ça reste pour la vie.', 'Même une petite mission fait avancer la partie.', 'Ton énergie se construit ici, plat après plat.', 'Sois fier de ce que tu as déjà coché.', 'Un verre d’eau, une respiration, et on y va.', 'Tu peux compter sur ce que tu as préparé hier.', 'La régularité est ton meilleur équipement.', 'Aujourd’hui, fais-toi plaisir à table.', 'Tu connais la route, continue à ton rythme.', 'Bouger un peu suffit pour changer une journée.', 'Tu prends soin de toi, et ça se voit dans tes choix.', 'Une journée moyenne reste une journée de plus sur la route.', 'Le prochain niveau se joue dans les gestes simples.', 'Ton corps travaille avec toi.', 'Tu as déjà réussi des choses plus dures que ça.', 'Ce soir, tu pourras être content de ta journée.', 'Chaque séance te rend plus solide.', 'Tu es le personnage principal de cette partie.', 'Cuisiner ce soir, c’est offrir un repas à toi de demain midi.', 'Repose-toi quand il faut, ça fait partie du jeu.', 'Une étape de plus, et la carte s’agrandit.', 'Tu fais ça pour toi, et c’est une bonne raison.', 'Regarde le chemin déjà parcouru.'];
export const QUARTIERS = ['Le port', 'Le marché', 'Le parc', 'Les hauteurs'];
const CONSEILS = ['Prends tes marques : coche tes repas et bois ton eau.', 'Cuisine en double le soir pour être tranquille le midi.', 'Garde le rythme et teste une recette que tu ne connais pas.', 'Termine la saison en choisissant tes plats préférés.'];

/* Programme de quatre semaines composé par l'application */
export function composer(o) {
  let x = o.graine || 1; const al = () => (x = x * 16807 % 2147483647) / 2147483647;
  const ds = permis('d', o.non), ps = permis('p', o.non); if (ds.length < 4) return null;
  const cout = k => macros(ingr(k, o)).e, moy = ds.reduce((a, k) => a + cout(k), 0) / ds.length, serre = { 50: 1.6, 65: .8 }[o.budget] || .1;
  const defis = Object.keys(DEFIS).sort(() => al() - .5), heb = ['maison', 'eau', 'missions', o.seances >= 3 ? 'seance' : 'bilan'], vus = [], sem = [];
  for (let w = 0; w < 4; w++) { const j = [];
    for (let d = 0; d < 7; d++) { let best = null;
      if (d === (o.libre ?? 5)) best = 'libre';
      else { const h = vus.slice(-6), hier = R[vus.at(-1)]?.g; let sc = -1e9; for (const k of ds) { const der = h.lastIndexOf(k); const v = (o.aime?.includes(k) ? 1.6 : 0) - (o.moins?.includes(k) ? 1.4 : 0) - (der >= 0 ? 6 : 0) - vus.filter(z => z === k).length * .9 - (R[k].g === hier ? 1.2 : 0) - (cout(k) - moy) * serre - (R[k].m > (o.temps || 60) ? 1.5 : 0) + (R[k].g === 'poisson' && !j.some(q => R[q.d]?.g === 'poisson') && d > 1 ? 1.2 : 0) + al() * .8; if (v > sc) { sc = v; best = k; } } }
      vus.push(best); const n = w * 7 + d; j.push({ b: ps.length ? ps[(n + (n / 7 | 0)) % ps.length] : 'bowl', d: best, c: defis[n % defis.length], m: PHRASES[(n + (o.graine || 0)) % PHRASES.length] }); }
    sem.push({ t: QUARTIERS[w], c: CONSEILS[w], h: heb[w], j }); }
  return { sem, src: 'app' };
}
// Vérifie un programme reçu : tout ce qui sort du catalogue autorisé est remplacé par la version de l'application.
export function verifier(brut, secours, o) {
  const ds = [...permis('d', o.non), 'libre'], ps = permis('p', o.non), txt = (v, m, d) => typeof v === 'string' && v.trim() ? v.trim().slice(0, m) : d;
  if (!Array.isArray(brut?.semaines) || brut.semaines.length !== 4 || brut.semaines.some(s => s?.jours?.length !== 7)) return null;
  const sem = brut.semaines.map((s, w) => { const z = secours.sem[w]; return { t: QUARTIERS[w], c: txt(s.conseil, 200, z.c), h: HEBDO[s.defi_semaine] ? s.defi_semaine : z.h, j: s.jours.map((j, d) => { const y = z.j[d]; let di = ds.includes(j.diner) ? j.diner : y.d; if (d === (o.libre ?? 5)) di = 'libre'; else if (di === 'libre') di = y.d; return { b: ps.includes(j.petit_dejeuner) ? j.petit_dejeuner : y.b, d: di, c: DEFIS[j.defi] ? j.defi : y.c, m: txt(j.phrase, 130, y.m) }; }) }; });
  return { sem, src: 'claude' };
}

/* Dates */
export const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
export const dte = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c, 12); };
export const plus = (s, n) => { const d = dte(s); d.setDate(d.getDate() + n); return iso(d); };
export const ecart = (a, b) => Math.round((dte(b) - dte(a)) / 864e5);

/* Le midi, c'est le dîner de la veille en double. Sans dîner la veille (premier jour, repas libre), un plat rapide. */
export const rapide = o => { const ds = permis('d', o.non); return ds.includes('omel') ? 'omel' : ds.sort((a, b) => R[a].m - R[b].m)[0]; };
export function menu(progs, date, o) {
  const q = place(progs, date); if (!q) return null;
  const v = place(progs, plus(date, -1))?.j.d, neuf = !v || v === 'libre';
  return { b: q.j.b, l: neuf ? rapide(o) : v, neuf, x: o.whey ? 'snack' : 'gout', d: q.j.d, q };
}
export function courses(progs, debut, n, o) {
  const t = {}, met = l => l.forEach(([k, g]) => t[k] = (t[k] || 0) + g);
  for (let i = 0; i < n; i++) { const m = menu(progs, plus(debut, i), o); if (!m) continue;
    for (const k of [m.b, m.x, 'dessert', ...(m.d === 'libre' ? [] : [m.d, m.d]), ...(m.neuf ? [m.l] : [])]) met(ingr(k, o)); }
  return Object.entries(t);
}

/* Jeu */
export const XP = { repas: 10, eau: 10, bilan: 10, seance: 50, defi: 30, hebdo: 150 };
export const pour = n => 100 + 26 * (n - 1);
export function niveau(xp) { let n = 1; while (xp >= pour(n)) { xp -= pour(n); n++; } return { n, xp, max: pour(n) }; }
export const TITRES = [[1, 'Nouveau en ville'], [5, 'Habitué du quartier'], [10, 'Chef de rue'], [15, 'Pilier du marché'], [20, 'Figure de la ville'], [30, 'Patron de l’avenue'], [40, 'Légende locale'], [50, 'Maire de la ville']];
export const CADEAUX = [10, 20, 30, 40, 50];
export const titre = n => TITRES.filter(t => t[0] <= n).at(-1)[1];
export const butin = n => [TITRES.find(t => t[0] === n && n > 1) && `Titre : ${titre(n)}`, ...Object.values(R).filter(r => r.v === n).map(r => `Recette : ${r.n}`), CADEAUX.includes(n) && 'Un vrai cadeau'].filter(Boolean);
export const valide = d => [0, 1, 2, 3].filter(i => d?.m?.[i]).length >= 3;
export const saison = (progs, date) => progs.filter(p => p.start <= date).at(-1);
export function place(progs, date) { const p = saison(progs, date); if (!p) return null; const n = ecart(p.start, date), w = Math.floor(n / 7); return { p, n, w, d: n % 7, sem: p.sem[w % 4], j: p.sem[w % 4].j[n % 7], debut: plus(p.start, w * 7) }; }
export function bilan(progs, days, auj) {
  let xp = 0, serie = 0, max = 0, total = 0, jok = 2, cle = '', se = 0, heb = 0, gagne = false; if (!progs.length) return { xp, serie, max, total, jok, heb };
  for (let d = progs[0].start; d <= auj; d = plus(d, 1)) {
    const q = place(progs, d), r = days[d] || {}, k = q.p.start + q.w; if (k !== cle) { cle = k; jok = 2; se = 0; heb = 0; gagne = false; }
    xp += [0, 1, 2, 3].filter(i => r.m?.[i]).length * XP.repas + (r.e >= 8 ? XP.eau : 0) + (r.b ? XP.bilan : 0) + (r.c ? XP.defi : 0);
    if (r.s && ++se <= 4) xp += XP.seance;
    const h = HEBDO[q.sem.h]; if (h.f(r, q.j)) heb++; if (!gagne && heb >= h.n) { gagne = true; xp += XP.hebdo; }
    if (valide(r)) { serie++; total++; max = Math.max(max, serie); } else if (d < auj && serie) { if (jok > 0) jok--; else serie = 0; }
  }
  return { xp, serie, max, total, jok, heb, se };
}
