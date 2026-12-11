# Zetoon is back — portfolio photo de Thomas Le Jouan

Site statique généré avec [Astro](https://astro.build), hébergé sur Vercel : https://zetoonisback.com

## Développement

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/ (le premier build encode toutes les images, quelques minutes)
npm run preview  # sert dist/ en local (la CSP n'est active qu'ici, pas en dev)
```

## Ajouter ou modifier une série

1. Déposer les photos dans `src/assets/projects/<slug>/` (noms en minuscules, sans espace ni accent).
2. Déclarer la série dans `src/data/projects.ts` : titre, description (150-300 mots conseillés),
   lieu, année, couverture et liste des photos.
3. Pour chaque photo, renseigner si possible `alt` (ce que montre l'image) et `story` (légende).
   Ces textes sont lus par Google Images et par les moteurs de réponse IA.

Les images sont redimensionnées et converties automatiquement en AVIF/WebP (plusieurs tailles,
métadonnées EXIF supprimées). Le sitemap, les données structurées, `llms.txt` et les balises
Open Graph sont générés à partir de `src/data/projects.ts`.

## Fichiers clés

| Fichier | Rôle |
|---|---|
| `src/site.config.ts` | Nom, domaine, auteur, e-mail de contact, profils sociaux |
| `src/data/projects.ts` | Contenu du portfolio |
| `public/robots.txt` | Autorise les moteurs de recherche et de réponse IA, interdit les robots d'entraînement |
| `public/.well-known/tdmrep.json` | Réserve de droits TDM lisible par machine (directive UE 2019/790) |
| `vercel.json` | En-têtes de sécurité, cache, redirections des anciennes URL |
