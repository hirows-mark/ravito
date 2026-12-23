// Carte SVG de la semaine.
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
