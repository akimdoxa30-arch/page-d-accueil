# page-d-accueil

Site vitrine de IA-CQAROBOTE BELFORDE (page statique : HTML, CSS, JavaScript).

## Fichiers

- `index.html` : la page d'accueil
- `confidentialite.html` : politique de confidentialité
- `404.html` : page affichée quand une adresse n'existe pas
- `style.css`, `scripts.js` : mise en forme et comportements (menu, bandeau de consentement, vidéo)
- `vercel.json` : en-têtes de sécurité appliqués par Vercel
- `robots.txt`, `sitemap.xml` : pour les moteurs de recherche

## Adresse du site

https://page-d-accueil-chi.vercel.app

Publier une nouvelle version : `vercel deploy --prod` dans ce dossier.
Si le site reçoit un nom de domaine, changer l'adresse dans `index.html`, `sitemap.xml` et `robots.txt`.

## Revenir en arrière en cas de problème

Chaque version importante porte une étiquette Git :

- `v0-avant-audit` : le site tel qu'il était avant l'audit
- `v1-audit` : le site après l'audit (sécurité, consentement, vitesse, référencement)

Voir une ancienne version sans rien perdre :

    git checkout v0-avant-audit
    git checkout main          # pour revenir à la version actuelle

Annuler le dernier changement publié :

    git revert HEAD
    git push

Sur Vercel : onglet Deployments, choisir un déploiement précédent, puis « Rollback ».
