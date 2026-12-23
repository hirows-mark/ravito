# Ravito

Application web de repas avec niveaux, défis et carte de la semaine. Aucun compte : les données restent sur le téléphone.

- `site/` : l'application (GitHub Pages, branche `gh-pages`).
- `relais/` : petit serveur Cloudflare qui transmet les goûts à Claude et garde la clé secrète.
- `tests/` : `node --test` (après `npm install` dans `relais/`).

## Mettre à jour le site

```bash
git subtree push --prefix site origin gh-pages
```

## Activer Claude

1. Dans la console Claude (platform.claude.com), créer une clé API et fixer une limite de dépense mensuelle.
2. Dans `relais/` : `npm install`, puis `npx wrangler login` et `npx wrangler deploy`.
3. `npx wrangler secret put ANTHROPIC_API_KEY`, puis `npx wrangler secret put CODE_ACCES` (un code long, inventé).
4. Écrire l'adresse du relais dans `site/config.js`, puis mettre le site à jour.
5. Envoyer le lien `https://hirows-mark.github.io/ravito/#code=LE_CODE`.

Ne jamais écrire la clé ni le code dans un fichier du dépôt.

Les calories, portions et prix sont des estimations et ne remplacent pas un avis médical.
Polices Lilita One et Nunito Sans sous licence SIL Open Font 1.1 (`site/polices/LICENCES.txt`).
