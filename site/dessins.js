// Dessins SVG : assiettes composées selon les quantités, et carte de la semaine.
const D = { poulet: ['#d98a3a', '#f0b160', 'b'], boeuf: ['#7a4027', '#9b5a3a', 'c'], saumon: ['#f08a66', '#f8b096', 'b'], thon: ['#c98f7c', '#e3b5a5', 'b'], pdt: ['#e9b640', '#f8d877', 'b'], crud: ['#5da544', '#e0452f', 'l'], banane: ['#f2d875', '#fff0b0', 'c'], pomme: ['#c93a2b', '#f6e7bd', 'b'], fb: ['#e3e0d6', '#fff', 'c'], soja: ['#e3e0d6', '#fff', 'c'], oeuf: ['#fff6df', '#f6b221', 'o'], mozza: ['#f3e9d0', '#fff', 'c'], leg: ['#4d9a3f', '#8cc95a', 'l'], pates: ['#edcb72', '#fae3a0', 'b'], riz: ['#ded8c5', '#fff', 'b'], bun: ['#c98235', '#eab468', 'c'], pain: ['#b97a3c', '#dba868', 'c'], wrap: ['#e5c48d', '#f5dfb4', 'c'], hr: ['#7d2430', '#a83c48', 'c'], lent: ['#d9702f', '#f09a55', 'c'], coco: ['#f1ecdf', '#fff', 'c'], avoine: ['#d9b98a', '#f0d9b2', 'c'], am: ['#a5683a', '#c98d5a', 'b'], tour: ['#8c8574', '#bdb5a0', 'b'], tom: ['#c5331f', '#e2573f', 'c'], choco: ['#4a2a1c', '#6d4430', 'b'], whey: ['#d8b27c', '#eccfa3', 'c'] };
let uid = 0;
export function assiette(ingr, sauce) {
  const C = 180, RR = 138, id = 'a' + ++uid; let h = '<circle cx="186" cy="190" r="168" opacity=".25"/><circle cx="180" cy="180" r="168" fill="#fff"/><circle cx="180" cy="180" r="146" fill="#f1efe9"/>';
  const p = (ingr || []).filter(([f, g]) => D[f] && g >= 25 && !(sauce && (f === 'fb' || f === 'soja')) && !(f === 'oeuf' && g < 100)), tot = p.reduce((a, x) => a + Math.max(x[1], 70), 0);
  if (!p.length) return `<svg viewBox="0 0 360 360" aria-hidden="true">${h}<text x="180" y="176" text-anchor="middle" font-family="Lilita" font-size="38" fill="#1d2b36">À toi</text><text x="180" y="216" text-anchor="middle" font-family="Lilita" font-size="38" fill="#1d2b36">de choisir</text></svg>`;
  let a = -Math.PI / 2, sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  p.forEach(([f, g], n) => {
    const w = Math.min(Math.max(g, 70) / tot * Math.PI * 2, Math.PI * 1.9999), b = a + w, [c1, c2, sh] = D[f], P = t => `${C + RR * Math.cos(t)} ${C + RR * Math.sin(t)}`, d = `M${C} ${C}L${P(a)}A${RR} ${RR} 0 ${w > Math.PI ? 1 : 0} 1 ${P(b)}Z`;
    h += `<clipPath id="${id}${n}"><path d="${d}"/></clipPath><g clip-path="url(#${id}${n})"><path d="${d}" fill="${c1}"/>`;
    for (let j = 0; j < Math.round(w * 13); j++) { const t = a + w * rnd(), q = 26 + (RR - 30) * Math.sqrt(rnd()), x = +(C + q * Math.cos(t)).toFixed(1), y = +(C + q * Math.sin(t)).toFixed(1), z = Math.round(rnd() * 180), o = (.55 + rnd() * .45).toFixed(2);
      h += sh === 'c' || sh === 'o' ? `<circle cx="${x}" cy="${y}" r="${sh === 'o' ? 15 : 9}" fill="${c2}" opacity="${o}"/>` : `<rect x="${x - 15}" y="${y - 5}" width="${sh === 'l' ? 22 : 30}" height="${sh === 'l' ? 12 : 10}" rx="${sh === 'l' ? 6 : 4}" fill="${c2}" opacity="${o}" transform="rotate(${z} ${x} ${y})"/>`; }
    h += `</g><path d="${d}" fill="none" stroke="#f1efe9" stroke-width="6"/>`; a = b;
  });
  if (sauce) h += '<circle cx="180" cy="180" r="42" fill="#fff"/><circle cx="180" cy="180" r="34" fill="#eceae2"/><circle cx="172" cy="174" r="4" fill="#5da544"/><circle cx="188" cy="186" r="4" fill="#5da544"/><circle cx="184" cy="168" r="3" fill="#5da544"/>';
  return `<svg viewBox="0 0 360 360" aria-hidden="true">${h}</svg>`;
}

const ROUTES = [
  [[42, 300], [104, 286], [92, 224], [160, 212], [218, 262], [282, 200], [318, 128]],
  [[40, 140], [112, 128], [128, 196], [70, 246], [150, 296], [228, 250], [312, 284]],
  [[52, 296], [60, 218], [130, 176], [196, 226], [178, 294], [268, 276], [308, 176]],
  [[318, 296], [246, 288], [264, 216], [186, 184], [120, 236], [58, 190], [88, 122]],
];
const DECOR = ['#e7c9a0', '#f2b89b', '#a9d39a', '#d6cfe6'];
// jours : [{lettre, etat: 'ok' | 'rate' | 'auj' | 'futur', date, choisi, nom}]
export function carte(w, jours) {
  const z = w % 4, P = ROUTES[z], L = a => a.map(p => p.join()).join(' '); let s = 11 + z * 97; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  let h = '<rect width="361" height="340" fill="#cfd6cf"/>';
  h += `<g transform="rotate(${[-9, 6, -4, 11][z]} 180 200)">`;
  for (let y = -10; y < 420; y += 52) for (let x = -60; x < 430; x += 64) {
    const parc = z === 2 ? x > 60 && x < 280 && y > 130 && y < 300 : z === 3 ? r() > .72 : x > 190 && x < 290 && y > 170 && y < 250;
    if (parc) { h += `<rect x="${x}" y="${y}" width="64" height="52" fill="#7dbb6a"/><circle cx="${x + 18}" cy="${y + 18}" r="10" fill="#4f9550"/><circle cx="${x + 42}" cy="${y + 31}" r="12" fill="#5ca45a"/>`; continue; }
    const a = Math.round(22 + r() * 8), c = r() > .55 ? DECOR[z] : '#e3e8df';
    h += `<rect x="${x + 3}" y="${y + 3}" width="${a}" height="38" fill="#9fb0ae"/><rect x="${x}" y="${y}" width="${a}" height="38" fill="#eef1ea"/><rect x="${x + a + 5}" y="${y + 3}" width="${46 - a}" height="18" fill="#9fb0ae"/><rect x="${x + a + 2}" y="${y}" width="${46 - a}" height="18" fill="${c}"/><rect x="${x + a + 2}" y="${y + 22}" width="${46 - a}" height="16" fill="#f6f7f1"/>`;
    if (z === 1 && r() > .6) for (let i = 0; i < 4; i++) h += `<rect x="${x + i * 7}" y="${y}" width="3.500" height="38" fill="#e0604c"/>`;
  }
  h += '</g>';
  if (z === 0) h += '<path d="M0 0H361V54C300 78 262 40 200 66S70 96 0 74Z" fill="#4db6d8"/><path d="M0 74C70 96 138 92 200 66S300 78 361 54" fill="none" stroke="#f3e3b0" stroke-width="13"/>';
  if (z === 3) h += '<path d="M-10 -10H371V60C300 96 250 44 190 74S60 60 -10 92Z" fill="#8fae86"/><path d="M-10 66C60 40 120 52 190 50S300 70 371 34" fill="none" stroke="#a9c49f" stroke-width="9"/>';
  const n = jours.findIndex(j => j.etat === 'auj'), fin = n < 0 ? 7 : n + 1;
  const t = (c, e, a) => a.length > 1 ? `<polyline points="${L(a)}" fill="none" stroke="${c}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"/>` : '';
  h += t('#1d2b36', 14, P) + t('#fff', 7, P) + t('#ff4f9a', 7, P.slice(0, fin));
  const C = { ok: ['#ff4f9a', '#24060f'], rate: ['#fff', '#1d2b36'], auj: ['#ffd84a', '#1d2b36'], futur: ['#1d2b36', '#fff'] };
  jours.forEach((j, i) => { const [x, y] = P[i], [f, e] = C[j.etat], g = j.etat === 'auj' ? 21 : 16;
    h += `<g data-a="jour" data-v="${j.date}" role="button" tabindex="0" aria-label="${j.nom}">${j.choisi ? `<circle cx="${x}" cy="${y}" r="${g + 6}" fill="#1d2b36"/>` : ''}<circle cx="${x}" cy="${y}" r="25" fill="transparent"/><circle cx="${x}" cy="${y}" r="${g}" fill="${f}" stroke="${j.etat === 'rate' ? '#1d2b36' : '#fff'}" stroke-width="3.500"/><text x="${x}" y="${y + (g > 16 ? 8 : 6)}" text-anchor="middle" font-family="Lilita" font-size="${g > 16 ? 22 : 17}" fill="${e}">${j.lettre}</text></g>`; });
  return `<svg viewBox="0 0 361 340" aria-label="Trajet de la semaine">${h}</svg>`;
}
