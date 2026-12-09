# Rwanda En Jeux — prototype web mobile

## Fichiers
- `index.html` : structure de l'application
- `styles.css` : identité visuelle responsive
- `app.js` : missions, langues, quiz, points et passeport
- `manifest.webmanifest` : métadonnées PWA
- `sw.js` : cache de base pour l'utilisation hors ligne après le premier chargement

## Tester sur ordinateur
Ouvrir `index.html` dans un navigateur récent. Les missions, le sélecteur de langue et le passeport fonctionnent localement.

## Tester comme une PWA
Un service worker ne fonctionne pas depuis `file://`. Héberger le dossier sur un serveur HTTPS (par exemple GitHub Pages), puis ouvrir l'URL sur Android et utiliser le menu du navigateur > Ajouter à l'écran d'accueil / Installer.

## Publier gratuitement avec GitHub Pages
1. Créer un compte GitHub si nécessaire.
2. Créer un dépôt public nommé `rwanda-en-jeux`.
3. Téléverser les cinq fichiers du dossier.
4. Dans Settings > Pages, choisir `Deploy from a branch`, puis `main` et `/ (root)`.
5. Attendre la publication et ouvrir l'URL affichée.

## Limites à corriger avant un vrai lancement
- Le score et les missions sont stockés uniquement dans le navigateur de l'appareil (`localStorage`), sans compte ni synchronisation.
- Le défi d'observation est auto-déclaré dans ce prototype. Il devra être vérifié selon les règles du musée.
- Les contenus, traductions en kinyarwanda, réponses et objets exposés doivent être validés par des personnes compétentes et par le Musée ethnographique.
- Le prototype ne prétend pas être partenaire ou approuvé par le musée.
- Pour une PWA complète, ajouter des icônes PNG 192x192 et 512x512 au manifeste.
