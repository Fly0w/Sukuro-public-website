# Sukuro — site public (Nuxt)

Site vitrine de l'app. Toujours répondre en français. Repo git indépendant.

## Commandes

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # build statique
```

## i18n

- 24 locales (les mêmes langues que l'app) déclarées dans `nuxt.config.ts`, fichiers dans `locales/*.json` (`en.json` = référence).
- Tout texte visible ajouté ou modifié dans un composant / une page doit être ajouté dans **toutes** les locales : suivre `../.claude/skills/public-website-locales/SKILL.md` (`sync-locales.js` pour synchroniser les clés).
- Ne pas confondre avec les ARB Flutter (`client/lib/l10n`) ni avec les flashcards JLPT (`import/`).

Ne pas committer `.env`.
