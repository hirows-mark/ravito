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
const LEGU = 'Légumes encore surgelés avec un filet d’huile. Air Fryer 200 °C, 12 à 15 min, en secouant à mi-cuisson.';
export const R = {
  bowl: { n: 'Gâteau d’avoine à la banane', t: 'p', m: 20, i: [['avoine', 80], ['banane', 120], ['pb', 20], ['fb', 250], ['lev', 3]], s: ['Écrase la banane, mélange avec les flocons, la levure et la moitié du fromage blanc.', 'Verse dans un petit plat compatible. Air Fryer 170 °C, 15 à 18 min, jusqu’à ce que le centre soit pris.', 'Ajoute le reste du fromage blanc et le beurre de cacahuète. Se prépare aussi la veille.'], a: [['Gâteau d’avoine', 17]] },
  tart: { n: 'Tartines aux œufs', t: 'p', m: 14, i: [['pain', 100], ['oeuf', 150], ['fb', 150], ['pomme', 150]], s: ['Bats les œufs dans un petit plat compatible. Air Fryer 160 °C, 8 à 10 min, en remuant deux fois, jusqu’à ce qu’ils soient bien pris.', 'Pain dans le panier. Air Fryer 180 °C, 3 min.', 'Pose les œufs sur le pain. Fromage blanc et pomme à côté.'], a: [['Œufs', 9], ['Pain', 3]] },
  panc: { n: 'Pancake géant à la banane', t: 'p', m: 20, i: [['avoine', 75], ['banane', 120], ['oeuf', 100], ['fb', 150], ['huile', 4], ['lev', 3]], s: ['Mixe les flocons, la banane, les œufs et la levure.', 'Verse dans un petit plat huilé. Air Fryer 170 °C, 12 à 15 min, jusqu’à ce que la lame ressorte sèche.', 'Sers avec le fromage blanc.'], a: [['Pancake', 14]] },
  toast: { n: 'Tartines cacahuète et banane rôtie', t: 'p', m: 10, i: [['pain', 110], ['pb', 25], ['banane', 120], ['fb', 200]], s: ['Banane coupée en deux dans la longueur, sur papier cuisson. Air Fryer 190 °C, 5 à 6 min.', 'Pain dans le panier. Air Fryer 180 °C, 3 min.', 'Tartine le beurre de cacahuète, pose la banane chaude. Fromage blanc à côté.'], a: [['Banane', 6], ['Pain', 3]] },
  snack: { n: 'Shaker, pomme et amandes', t: 'x', m: 2, i: [['whey', 30], ['pomme', 150], ['am', 25]], s: ['30 g de whey dans 300 ml d’eau, après la séance ou au goûter.', 'La pomme et les amandes avec.'] },
  gout: { n: 'Fromage blanc, pomme et amandes', t: 'x', m: 2, i: [['fb', 250], ['pomme', 150], ['am', 25]], s: ['Coupe la pomme en dés, mélange avec le fromage blanc et les amandes.'] },

  kebab: { n: 'Assiette kebab', t: 'd', m: 35, g: 'poulet', c: 'Sauce', i: [['poulet', 160], ['pdt', 380], ['crud', 250], ['fb', 100], ['huile', 12]], s: [FRITES, 'Émince le poulet : huile, cumin, paprika, ail. Air Fryer 190 °C, 12 à 15 min.', 'Sauce blanche : fromage blanc, ail, citron, herbes. Sers avec les crudités.'], a: [['Potatoes', 24], ['Poulet', 13]] },
  burger: { n: 'Burger maison et potatoes', t: 'd', m: 40, g: 'boeuf', c: 'Sauce', i: [['bun', 70], ['boeuf', 150], ['ched', 20], ['pdt', 300], ['crud', 200], ['fb', 60], ['mout', 10], ['huile', 8]], s: [FRITES, 'Forme le steak, sale, poivre. Air Fryer 190 °C, 9 à 11 min, en retournant à mi-cuisson, 71 °C au cœur.', 'Pose le fromage dessus et le pain à côté. Air Fryer 180 °C, 1 à 2 min.', 'Sauce au fromage blanc et cornichon. Monte le burger, le reste des crudités en salade.'], a: [['Potatoes', 24], ['Steak', 10]] },
  tenders: { n: 'Tenders et potatoes', t: 'd', m: 40, g: 'poulet', c: 'Sauce', i: [['poulet', 160], ['pdt', 320], ['leg', 250], ['oeuf', 50], ['corn', 25], ['fb', 80], ['mout', 10], ['huile', 8]], s: [FRITES, 'Passe les lanières de poulet dans l’œuf battu, puis dans les cornflakes écrasés avec paprika et ail.', 'Air Fryer 190 °C, 12 à 15 min.', LEGU, 'Sauce au fromage blanc.'], a: [['Potatoes', 24], ['Tenders', 13], ['Légumes', 14]] },
  tacos: { n: 'Tacos poulet façon snack', t: 'd', m: 40, g: 'poulet', c: 'Sauce', i: [['wrap', 120], ['poulet', 160], ['pdt', 180], ['ched', 20], ['crud', 200], ['fb', 80], ['huile', 6]], s: ['Pommes de terre en bâtonnets avec l’huile. Air Fryer 200 °C, 18 à 20 min.', 'Poulet émincé au paprika. Air Fryer 190 °C, 12 à 15 min.', 'Garnis les tortillas : poulet, frites, fromage, sauce au fromage blanc. Plie, pose la pliure dessous. Air Fryer 200 °C, 4 à 5 min.', 'Les crudités en salade.'], a: [['Frites', 19], ['Poulet', 13], ['Tacos', 5]] },
  chili: { n: 'Potatoes au chili con carne', t: 'd', m: 45, g: 'boeuf', i: [['boeuf', 150], ['pdt', 330], ['hr', 120], ['tom', 200], ['leg', 150], ['huile', 8]], s: [FRITES, 'Bœuf émietté avec ail et cumin dans un plat compatible. Air Fryer 190 °C, 8 min, en remuant à mi-cuisson.', 'Ajoute les légumes, la sauce tomate et les haricots rincés. Air Fryer 180 °C, 14 à 16 min, en remuant une fois, jusqu’à ce que la sauce bouillonne.', 'Verse le chili sur les potatoes.'], a: [['Potatoes', 24], ['Bœuf', 8], ['Chili', 15]] },
  bolo: { n: 'Gratin de pâtes bolognaise', t: 'd', m: 40, g: 'boeuf', i: [['pates', 100], ['boeuf', 140], ['tom', 200], ['leg', 200], ['emm', 15], ['huile', 5]], s: ['Cuis les pâtes à l’eau, 2 min de moins que sur le paquet.', 'Bœuf émietté avec l’ail et l’huile dans un plat compatible. Air Fryer 190 °C, 8 min, en remuant à mi-cuisson.', 'Ajoute les légumes et la sauce tomate. Air Fryer 180 °C, 12 min, en remuant une fois.', 'Mélange avec les pâtes, fromage dessus. Air Fryer 190 °C, 5 min.'], a: [['Bœuf', 8], ['Sauce', 12], ['Gratin', 5]] },
  hachis: { n: 'Hachis parmentier', t: 'd', m: 55, g: 'boeuf', i: [['pdt', 400], ['boeuf', 160], ['leg', 200], ['tom', 100], ['emm', 20], ['fb', 60], ['huile', 6]], s: ['Pommes de terre en petits dés avec l’huile. Air Fryer 180 °C, 20 min, puis écrase-les avec le fromage blanc et un peu d’eau chaude.', 'Bœuf émietté, légumes et sauce tomate dans un plat compatible. Air Fryer 190 °C, 15 min, en remuant deux fois.', 'Étale la purée et le fromage dessus. Air Fryer 190 °C, 8 à 10 min.'], a: [['Pommes de terre', 20], ['Bœuf', 15], ['Hachis', 9]] },
  boul: { n: 'Boulettes barbecue et potatoes', t: 'd', m: 45, g: 'boeuf', c: 'Sauce', i: [['boeuf', 160], ['pdt', 370], ['leg', 220], ['bbq', 25], ['fb', 60], ['huile', 8]], s: [FRITES, 'Forme des boulettes avec ail et paprika. Air Fryer 190 °C, 10 à 12 min, 71 °C au cœur.', LEGU, 'Nappe les boulettes de sauce barbecue.'], a: [['Potatoes', 24], ['Boulettes', 11], ['Légumes', 14]] },
  saumon: { n: 'Saumon et potatoes', t: 'd', m: 45, g: 'poisson', c: 'Sauce', i: [['saumon', 150], ['pdt', 350], ['leg', 300], ['fb', 80], ['huile', 6]], s: [FRITES, LEGU, 'Saumon salé, poivré, citronné. Air Fryer 180 °C, 9 à 11 min, 63 °C au cœur.', 'Sauce au fromage blanc, citron et aneth.'], a: [['Potatoes', 24], ['Légumes', 14], ['Saumon', 10]] },
  thon: { n: 'Gratin de pâtes au thon', t: 'd', m: 25, g: 'poisson', i: [['pates', 110], ['thon', 130], ['tom', 200], ['leg', 200], ['emm', 15], ['huile', 6]], s: ['Cuis les pâtes à l’eau, avec les légumes les 4 dernières minutes. Égoutte.', 'Mélange avec la sauce tomate, le thon, l’ail et l’huile dans un plat compatible, fromage dessus.', 'Air Fryer 190 °C, 8 à 10 min, jusqu’à ce que le dessus soit doré.'], a: [['Gratin', 9]] },
  curry: { n: 'Pâtes au poulet curry', t: 'd', m: 30, g: 'poulet', i: [['poulet', 160], ['pates', 105], ['leg', 250], ['fb', 80], ['huile', 10]], s: ['Poulet émincé avec la moitié de l’huile et le curry. Air Fryer 190 °C, 12 à 15 min.', LEGU, 'Pendant ce temps, cuis les pâtes à l’eau.', 'Hors du feu, mélange tout avec le fromage blanc et un peu d’eau de cuisson.'], a: [['Poulet', 13], ['Légumes', 14]] },
  coco: { n: 'Poulet coco et riz', t: 'd', m: 35, g: 'poulet', i: [['poulet', 160], ['riz', 100], ['leg', 250], ['coco', 120], ['huile', 5]], s: ['Cuis le riz à l’eau.', 'Poulet en dés avec l’huile et le curry dans un plat compatible. Air Fryer 190 °C, 10 min, en remuant à mi-cuisson.', 'Ajoute les légumes et le lait de coco. Air Fryer 180 °C, 14 à 16 min, en remuant une fois. Poulet à 74 °C au cœur.'], a: [['Poulet', 10], ['Poulet coco', 15]] },
  rizs: { n: 'Riz croustillant poulet et œuf', t: 'd', m: 35, g: 'poulet', i: [['riz', 95], ['poulet', 130], ['oeuf', 50], ['leg', 250], ['huile', 10]], s: ['Cuis le riz à l’eau et refroidis-le vite sous l’eau froide.', 'Poulet en dés avec la moitié de l’huile. Air Fryer 190 °C, 10 à 12 min.', 'Riz, légumes et reste d’huile dans un plat compatible. Air Fryer 200 °C, 14 min, en remuant deux fois.', 'Ajoute le poulet et l’œuf battu, mélange. Air Fryer 180 °C, 4 min, jusqu’à ce que l’œuf soit pris. Ail, gingembre et citron.'], a: [['Poulet', 11], ['Riz', 14], ['Œuf', 4]] },
  faj: { n: 'Fajitas au poulet', t: 'd', m: 30, g: 'poulet', c: 'Sauce', i: [['wrap', 120], ['poulet', 160], ['leg', 200], ['crud', 150], ['ched', 20], ['fb', 80], ['huile', 7]], s: ['Poulet et légumes émincés avec l’huile, le paprika et le cumin. Air Fryer 190 °C, 14 à 16 min, en secouant deux fois.', 'Tortillas emballées dans du papier aluminium. Air Fryer 160 °C, 3 min.', 'Garnis avec les crudités, le fromage et la sauce au citron vert.'], a: [['Poulet et légumes', 15], ['Tortillas', 3]] },
  pizza: { n: 'Pizza express sur tortilla', t: 'd', m: 20, g: 'poulet', i: [['wrap', 120], ['tom', 80], ['mozza', 80], ['poulet', 110], ['crud', 250], ['huile', 5]], s: ['Poulet en dés : Air Fryer 190 °C, 10 à 12 min.', 'Étale la sauce sur les tortillas, ajoute le poulet, le fromage et de l’origan.', 'Air Fryer 180 °C, 5 à 6 min, une tortilla à la fois.', 'Les crudités en salade avec l’huile.'], a: [['Poulet', 11], ['Pizza', 6]] },
  omel: { n: 'Omelette gratinée', t: 'd', m: 30, g: 'oeuf', i: [['oeuf', 150], ['pdt', 300], ['emm', 30], ['crud', 250], ['fb', 100], ['huile', 6]], s: ['Pommes de terre en dés avec l’huile. Air Fryer 200 °C, 18 à 20 min.', 'Verse les œufs battus dessus dans un plat compatible, ajoute le fromage.', 'Air Fryer 170 °C, 10 à 14 min, jusqu’à ce que les œufs soient bien pris.', 'Crudités en salade, fromage blanc en dessert.'], a: [['Pommes de terre', 19], ['Omelette', 12]] },
  dahl: { n: 'Falafels de lentilles et potatoes', t: 'd', m: 45, g: 'legumes', c: 'Sauce', avant: 'Fais tremper les lentilles dès ce matin.', i: [['lent', 110], ['pdt', 280], ['crud', 250], ['fb', 120], ['huile', 12]], s: ['La veille ou le matin : fais tremper les lentilles au moins 3 h au frigo dans beaucoup d’eau froide.', FRITES, 'Égoutte bien les lentilles. Mixe avec ail, cumin, persil et sel, forme des boulettes et badigeonne d’huile.', 'Air Fryer 190 °C, 15 à 18 min, en retournant à mi-cuisson. L’intérieur doit être bien cuit.', 'Sauce au fromage blanc et citron, crudités à côté.'], a: [['Potatoes', 24], ['Falafels', 17]] },

  mug: { n: 'Petit gâteau au chocolat', t: 'z', v: 3, y: 1, m: 15, i: [['avoine', 30], ['oeuf', 50], ['banane', 60], ['choco', 10], ['lev', 3]], s: ['Écrase la banane, mélange avec l’œuf, les flocons et la levure.', 'Ajoute le chocolat haché et verse dans un ramequin. Air Fryer 170 °C, 10 à 12 min, jusqu’à ce que le centre soit pris.'], a: [['Gâteau', 11]] },
  bread: { n: 'Banana bread protéiné', t: 'z', v: 7, y: 6, m: 50, i: [['banane', 360], ['oeuf', 100], ['avoine', 120], ['whey', 30], ['fb', 100], ['choco', 30], ['lev', 5]], s: ['Écrase les bananes, ajoute les œufs, le fromage blanc et la whey.', 'Ajoute les flocons et la levure, laisse reposer 10 min.', 'Chocolat haché dedans et dessus, dans un petit moule chemisé.', 'Air Fryer 160 °C, 25 à 30 min. La lame du couteau doit ressortir sèche.'], a: [['Banana bread', 28]] },
  rotie: { n: 'Bananes rôties au chocolat', t: 'z', v: 12, y: 2, m: 12, i: [['banane', 240], ['fb', 200], ['choco', 20], ['am', 15]], s: ['Fends les bananes dans la longueur, glisse le chocolat dedans.', 'Emballe-les dans du papier cuisson. Air Fryer 190 °C, 8 à 10 min.', 'Sers avec le fromage blanc et les amandes concassées.'], a: [['Bananes', 9]] },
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

// Perte moyenne en kg par semaine : médiane des pentes entre les pesées des 28 derniers jours, pour qu'une pesée ratée ne fausse pas la lecture.
export function tendance(l) {
  if (!l.length) return null; const fin = l.at(-1)[0], v = l.filter(([d]) => ecart(d, fin) <= 28); if (v.length < 3 || ecart(v[0][0], fin) < 13) return null;
  const s = []; v.forEach(([a, p], i) => v.slice(i + 1).forEach(([b, q]) => { const e = ecart(a, b); if (e >= 3) s.push((p - q) / e * 7); })); s.sort((a, b) => a - b);
  const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
// Bilan de chaque saison commencée. Une saison refaite en cours de route s'arrête où la suivante commence.
export const saisons = (progs, days, auj) => progs.filter(p => p.start <= auj).map((p, i, t) => {
  const n = Math.min(28, ecart(p.start, auj) + 1, t[i + 1] ? ecart(p.start, t[i + 1].start) : 28), j = Array.from({ length: n }, (_, k) => days[plus(p.start, k)] || {});
  return { start: p.start, n, repas: j.filter(valide).length, seances: j.filter(x => x.s).length, missions: j.filter(x => x.c).length };
});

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

/* Missions du jour : du mouvement doux pour les articulations. n 1 : semaines 1 et 2. n 2 : à partir de la semaine 3. m : minuteur. */
const DOUX = 'À ton rythme, en gardant assez de souffle pour parler.';
export const DEFIS = {
  marche10: { t: 'Marche 10 minutes après un repas', d: DOUX, n: 1, m: 10 }, marche: { t: 'Marche 15 minutes après un repas', d: DOUX, n: 1, m: 15 },
  pause: { t: 'Marche 2 minutes entre deux parties, cinq fois', d: 'Lance le minuteur à chaque pause, même dans l’appartement.', n: 1, m: 2 },
  chaise: { t: 'Lève-toi d’une chaise, 3 séries de 8', d: 'Chaise contre un mur, descends doucement. Aide-toi des mains si besoin. Une minute de repos entre les séries.', n: 1, v: 'NXdv3SpVXcc' },
  mur: { t: 'Pompes contre un mur, 3 séries de 8', d: 'Mains à hauteur d’épaules, corps droit. Plus tes pieds sont près du mur, plus c’est facile.', n: 1, v: 'emhF1efZ-38' },
  place: { t: 'Marche sur place pendant 5 minutes', d: 'Balance les bras et lève les genoux à la hauteur qui te convient.', n: 1, m: 5 },
  musique: { t: 'Marche le temps de quatre chansons', d: 'Choisis ta playlist avant de sortir.', n: 1 },
  epaules: { t: 'Réveille tes épaules et ton dos, 8 minutes', d: 'Cercles d’épaules, bras vers le plafond, rotations lentes du buste. Aucun geste ne doit faire mal.', n: 1, m: 8, v: 'v9Jhass4RDc' },
  gainage: { t: 'Gainage contre un mur, 4 fois 20 secondes', d: 'Avant-bras sur le mur, pieds en arrière, ventre serré. Continue de respirer.', n: 1, v: '-0hmwo-OHtQ' },
  danse: { t: 'Danse pendant 10 minutes', d: 'Dans ta chambre, sans témoin, ça compte aussi.', n: 1, m: 10, v: '5uDkkt7r9fA' },
  bouteilles: { t: 'Porte deux bouteilles d’eau, 6 allers-retours', d: 'Une bouteille dans chaque main, dos droit, dans le couloir ou le salon.', n: 1 },
  mollets: { t: 'Monte sur la pointe des pieds, 3 séries de 12', d: 'Mains posées sur une table ou un mur. Redescends lentement.', n: 1 },
  trajet: { t: 'Fais un trajet à pied au lieu de la voiture', d: 'Même court. Tu peux aussi te garer plus loin ou descendre un arrêt plus tôt.', n: 1 },
  etire: { t: 'Étire-toi pendant 10 minutes', d: 'Mollets, cuisses, hanches, dos, épaules. Tiens 20 secondes par étirement, sans forcer.', n: 1, m: 10, v: 'vLMOfqvaX3Y' },
  marche20: { t: 'Marche 20 minutes sans t’arrêter', d: DOUX, n: 2, m: 20 }, marche30: { t: 'Marche 30 minutes dans la journée', d: 'En une fois, ou en trois fois 10 minutes.', n: 2 },
  rythme: { t: 'Marche 15 minutes en changeant de rythme', d: 'Une minute rapide, deux minutes tranquilles, cinq fois.', n: 2, m: 15 },
  chaise2: { t: 'Lève-toi d’une chaise, 3 séries de 12', d: 'Essaie sans les mains. Garde les genoux dans l’axe des pieds.', n: 2, v: 'NXdv3SpVXcc' },
  mur2: { t: 'Pompes contre un mur, 3 séries de 12', d: 'Recule un peu les pieds si la dernière série est facile.', n: 2, v: 'emhF1efZ-38' },
  escalier: { t: 'Monte cinq étages dans la journée', d: 'En plusieurs fois, une main sur la rampe. Genoux sensibles ? Marche 15 minutes à la place.', n: 2 },
  boxe: { t: 'Boxe dans le vide, 5 rounds d’une minute', d: 'Poings légers, pieds bien posés, 30 secondes de pause entre les rounds.', n: 2, m: 1, v: 'bQeSUBjOlN8' },
  velo: { t: 'Fais 15 minutes de vélo', d: 'Dehors ou en salle, sans forcer. Pas de vélo ? Marche 15 minutes.', n: 2, m: 15 },
  pont: { t: 'Pont fessier, 3 séries de 10', d: 'Allongé sur ton lit ou un tapis, pieds à plat, monte le bassin puis redescends lentement.', n: 2, v: 'm7qQiAUcWaE' },
  marche25: { t: 'Marche 25 minutes sans t’arrêter', d: DOUX, n: 2, m: 25 },
  copain: { t: 'Marche 20 minutes avec quelqu’un', d: 'Un ami, la famille, ou un pote au téléphone pendant que tu marches.', n: 2, m: 20 },
  place2: { t: 'Marche active à la maison, 10 minutes', d: 'Suis la vidéo ou marche sur place en balançant les bras.', n: 2, m: 10, v: '-d3G4cohfMo' },
  equilibre: { t: 'Équilibre sur une jambe, 5 fois 20 secondes', d: 'De chaque côté, près d’un mur pour te rattraper. Garde une main posée si besoin.', n: 2, v: '8KPDu9JSHRs' },
  gainage2: { t: 'Gainage contre un mur, 4 fois 30 secondes', d: 'Avant-bras sur le mur, ventre serré, sans bloquer ta respiration.', n: 2, v: '-0hmwo-OHtQ' },
  mollets2: { t: 'Monte sur la pointe des pieds, 3 séries de 15', d: 'Mains posées sur un mur. Tiens une seconde en haut et redescends lentement.', n: 2 },
  cote: { t: 'Pas de côté, 4 fois 30 secondes', d: 'Petits pas à droite puis à gauche, genoux souples, pieds près du sol.', n: 2 },
  circuit: { t: 'Circuit maison, 3 tours', d: 'À chaque tour : 8 levers de chaise, 8 pompes contre un mur, 30 secondes de marche sur place. Repose-toi une minute entre les tours.', n: 2 },
  chaise3: { t: 'Lève-toi d’une chaise, 4 séries de 12', d: 'Chaise contre un mur. Descends en trois secondes, remonte normalement.', n: 3, v: 'NXdv3SpVXcc' },
  table: { t: 'Pompes sur un plan de travail, 3 séries de 8', d: 'Appui fixé et solide, jamais une table qui peut glisser. Trop dur ? Reviens contre le mur.', n: 3 },
  table2: { t: 'Pompes sur un plan de travail, 3 séries de 12', d: 'Appui fixé et solide, corps droit. Finis contre le mur si tu fatigues.', n: 3 },
  pont2: { t: 'Pont fessier, 3 séries de 15', d: 'Tiens une seconde en haut, puis redescends lentement.', n: 3, v: 'm7qQiAUcWaE' },
  rythme2: { t: 'Marche 20 minutes en changeant de rythme', d: 'Deux minutes rapides, deux minutes tranquilles, cinq fois.', n: 3, m: 20 },
  danse15: { t: 'Danse pendant 15 minutes', d: 'Commence par la vidéo, puis finis sur ta playlist.', n: 3, m: 15, v: '5uDkkt7r9fA' },
  boxe2: { t: 'Boxe dans le vide, 8 rounds d’une minute', d: 'Poings légers, pieds bien posés, 30 secondes de pause entre les rounds.', n: 3, m: 1, v: 'bQeSUBjOlN8' },
  balade: { t: 'Explore un nouveau parcours, 30 minutes à pied', d: 'Un quartier ou un parc que tu ne connais pas, à ton rythme.', n: 3, m: 30 },
  circuit2: { t: 'Circuit maison, 4 tours', d: 'À chaque tour : 10 levers de chaise, 10 pompes contre un mur, 30 secondes de marche sur place. Repose-toi une minute entre les tours.', n: 3 },
  marche40: { t: 'Marche 40 minutes dans la journée', d: 'En une fois, ou en deux fois 20 minutes.', n: 3 },
};
// Une ligne par semaine. Après la douzième, on reprend à la cinquième.
export const CALENDRIER = `marche10 chaise etire place mur musique epaules
marche mollets danse gainage pause bouteilles etire
marche20 chaise mur epaules rythme trajet etire
boxe marche20 chaise2 pont danse velo etire
marche20 mur2 equilibre place2 chaise2 copain etire
rythme gainage2 boxe epaules marche30 mollets2 etire
marche25 pont mur2 danse escalier equilibre epaules
circuit marche30 etire boxe cote velo epaules
marche25 table chaise3 epaules rythme2 equilibre etire
boxe2 marche30 pont2 etire place2 gainage2 epaules
balade circuit epaules table2 danse15 mollets2 etire
circuit2 epaules boxe2 velo table2 etire marche40`.split(/\s+/);
export const mission = n => CALENDRIER[n < 84 ? n : 28 + (n - 28) % 56];
// Place les missions à partir d'une date. Une saison refaite en cours de route continue le calendrier, une pause ne fait rien sauter.
export function calendrier(progs, days, des) {
  let r = 0; progs.forEach((p, i) => { if (i) r += Math.min(28, ecart(progs[i - 1].start, p.start)); p.sem.forEach((s, w) => s.j.forEach((x, d) => { const n = w * 7 + d, date = plus(p.start, n); if (!DEFIS[x.c] || date >= des && !days[date]?.c) x.c = mission(r + n); })); });
}

/* Défis de la semaine. Ceux marqués « vieux » ne servent plus qu'à relire les anciennes semaines. */
export const HEBDO = {
  missions: { t: '4 missions physiques', n: 4, f: d => d.c }, missions5: { t: '5 missions physiques', n: 5, f: d => d.c }, bouge: { t: '5 jours avec une mission ou une séance', n: 5, f: d => d.c || d.s }, combo: { t: '2 jours avec mission et séance', n: 2, f: d => d.c && d.s }, seance: { t: '3 séances', n: 3, f: d => d.s },
  maison: { vieux: 1, t: '3 dîners du programme', n: 3, f: (d, j) => d.m?.[3] && j?.d !== 'libre' }, eau: { vieux: 1, t: '5 jours avec tes 8 verres d’eau', n: 5, f: d => d.e >= 8 }, bilan: { vieux: 1, t: '5 bilans du soir', n: 5, f: d => d.b }, matin: { vieux: 1, t: '5 petits-déjeuners', n: 5, f: d => d.m?.[0] },
};
const SEMAINES = s => ['missions', 'bouge', s >= 3 ? 'seance' : 'missions', s >= 2 ? 'combo' : 'missions5'];
export const hebdos = s => Object.keys(HEBDO).filter(k => !HEBDO[k].vieux && (k !== 'seance' || s >= 3) && (k !== 'combo' || s >= 2));
export const PHRASES = ['Tu avances un repas à la fois, et ça compte.', 'Chaque assiette de la carte te rapproche du quartier suivant.', 'Tu as le droit de prendre ton temps. Tu es sur la route.', 'Ce que tu fais aujourd’hui rendra demain plus facile.', 'Une bonne journée commence par un bon petit-déjeuner.', 'Tu apprends à cuisiner pour toi, et ça reste pour la vie.', 'Même une petite mission fait avancer la partie.', 'Ton énergie se construit ici, plat après plat.', 'Sois fier de ce que tu as déjà coché.', 'Un verre d’eau, une respiration, et on y va.', 'Tu peux compter sur ce que tu as préparé hier.', 'La régularité est ton meilleur équipement.', 'Aujourd’hui, fais-toi plaisir à table.', 'Tu connais la route, continue à ton rythme.', 'Bouger un peu suffit pour changer une journée.', 'Tu prends soin de toi, et ça se voit dans tes choix.', 'Une journée moyenne reste une journée de plus sur la route.', 'Le prochain niveau se joue dans les gestes simples.', 'Ton corps travaille avec toi.', 'Tu as déjà réussi des choses plus dures que ça.', 'Ce soir, tu pourras être content de ta journée.', 'Chaque séance te rend plus solide.', 'Tu es le personnage principal de cette partie.', 'Cuisiner ce soir, c’est offrir un repas à toi de demain midi.', 'Repose-toi quand il faut, ça fait partie du jeu.', 'Une étape de plus, et la carte s’agrandit.', 'Tu fais ça pour toi, et c’est une bonne raison.', 'Regarde le chemin déjà parcouru.'];
export const QUARTIERS = ['Le port', 'Le marché', 'Le parc', 'Les hauteurs'];
const CONSEILS = ['Prends tes marques : coche tes repas et bois ton eau.', 'Cuisine en double le soir pour être tranquille le midi.', 'Garde le rythme et teste une recette que tu ne connais pas.', 'Termine la saison en choisissant tes plats préférés.'];

/* Programme de quatre semaines composé par l'application */
export function composer(o) {
  let x = o.graine || 1; const al = () => (x = x * 16807 % 2147483647) / 2147483647;
  const ds = permis('d', o.non), ps = permis('p', o.non); if (ds.length < 4) return null;
  const cout = k => macros(ingr(k, o)).e, moy = ds.reduce((a, k) => a + cout(k), 0) / ds.length, serre = { 50: 1.6, 65: .8 }[o.budget] || .1;
  const heb = SEMAINES(o.seances), vus = [], sem = [];
  for (let w = 0; w < 4; w++) { const j = [];
    for (let d = 0; d < 7; d++) { let best = null;
      if (d === (o.libre ?? 5)) best = 'libre';
      else { const h = vus.slice(-6), hier = R[vus.at(-1)]?.g; let sc = -1e9; for (const k of ds) { const der = h.lastIndexOf(k); const v = (o.aime?.includes(k) ? 1.6 : 0) - (o.moins?.includes(k) ? 1.4 : 0) - (der >= 0 ? 6 : 0) - vus.filter(z => z === k).length * .9 - (R[k].g === hier ? 1.2 : 0) - (cout(k) - moy) * serre - (R[k].m > (o.temps || 60) ? 1.5 : 0) + (R[k].g === 'poisson' && !j.some(q => R[q.d]?.g === 'poisson') && d > 1 ? 1.2 : 0) + al() * .8; if (v > sc) { sc = v; best = k; } } }
      vus.push(best); const n = w * 7 + d; j.push({ b: ps.length ? ps[(n + (n / 7 | 0)) % ps.length] : 'bowl', d: best, c: mission(n), m: PHRASES[(n + (o.graine || 0)) % PHRASES.length] }); }
    sem.push({ t: QUARTIERS[w], c: CONSEILS[w], h: heb[w], j }); }
  return { sem, src: 'app' };
}
// Vérifie un programme reçu : tout ce qui sort du catalogue autorisé est remplacé par la version de l'application.
export function verifier(brut, secours, o) {
  const ds = [...permis('d', o.non), 'libre'], ps = permis('p', o.non), txt = (v, m, d) => typeof v === 'string' && v.trim() ? v.trim().slice(0, m) : d;
  if (!Array.isArray(brut?.semaines) || brut.semaines.length !== 4 || brut.semaines.some(s => s?.jours?.length !== 7)) return null;
  const sem = brut.semaines.map((s, w) => { const z = secours.sem[w]; return { t: QUARTIERS[w], c: txt(s.conseil, 200, z.c), h: hebdos(o.seances).includes(s.defi_semaine) ? s.defi_semaine : z.h, j: s.jours.map((j, d) => { const y = z.j[d]; let di = ds.includes(j.diner) ? j.diner : y.d; if (d === (o.libre ?? 5)) di = 'libre'; else if (di === 'libre') di = y.d; return { b: ps.includes(j.petit_dejeuner) ? j.petit_dejeuner : y.b, d: di, c: y.c, m: txt(j.phrase, 130, y.m) }; }) }; });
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

// Programmes créés avant les missions physiques : on remplace ce qui reste à faire, sans toucher aux XP déjà gagnés.
export function migrer(progs, days, auj, seances) {
  const gagne = progs.length ? bilan(progs, days, auj).heb : 0; calendrier(progs, days, auj);
  for (const p of progs) p.sem.forEach((s, w) => {
    const h = HEBDO[s.h]; if (h && !h.vieux) return; const debut = plus(p.start, w * 7), courante = debut <= auj && plus(debut, 6) >= auj;
    if (!h || debut > auj || courante && gagne < h.n) s.h = SEMAINES(seances)[w];
  });
}
