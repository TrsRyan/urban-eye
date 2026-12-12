# Journal de pilotage - Urban Eye

Une entrée par séance. Quelques lignes par rubrique : des faits, pas des phrases toutes faites.

## Mercredi 18 novembre 2026 - Jalon 1 : la grille filtrable

### Ce que mon application fait de plus qu'au début de la séance

- Au début il y avait juste l'écran de base d'Expo. Maintenant il y a une carte avec la photo, la pastille de la catégorie, le titre, le lieu et la date, et ses couleurs viennent de theme.js.
- Les 8 captures s'affichent en grille sur 2 colonnes avec FlatList, avec "Urban Eye" et le nombre de captures en haut.
- On peut filtrer par catégorie (useState). Quand je touche Graff il reste 2 cartes et le compteur passe à 2.

### Ce que j'ai demandé à l'assistant

(Le but que je lui ai donné, pas le texte mot pour mot.)

- De copier le kit et de taper le code de la page du cours.
- De m'expliquer simplement chaque étape, surtout à quoi sert theme.js, FlatList et les filtres.
- De m'aider parce que le QR code ne marchait pas. En fait je n'avais pas Expo Go sur mon téléphone.

### Ce que j'ai corrigé ou refusé, et pourquoi

- J'avais collé `npx expo start` deux fois dans le terminal, du coup Expo cherchait un dossier "startnpx". Je l'ai retapé une seule fois.
- J'ai gardé les couleurs du kit, ma direction artistique viendra plus tard dans theme.js.

### Ce que je ne sais pas encore expliquer

- Les `...` dans `['tout', ...Object.keys(categories)]`.
- Le `? :` pour choisir entre deux valeurs.
- Comment FlatList fait pour dessiner seulement les cartes qu'on voit à l'écran.

## Mardi 24 novembre 2026 - Jalon 2 : la fiche d'une capture

### Ce que mon application fait de plus qu'au début de la séance

- Quand je touche une carte, sa fiche s'ouvre : la grande image, la catégorie, le titre, le lieu et la date. La flèche en haut ramène à la grille.
- Un seul fichier, `app/capture/[id].js`, sert pour les 8 fiches. Il retrouve la capture avec son numéro.
- Si on va sur `/capture/999`, l'app affiche « Capture introuvable » au lieu de planter.

### Ce que j'ai demandé à l'assistant

(Le but que je lui ai donné, pas le texte mot pour mot.)

- De taper le code et les commandes de la page du cours.
- De m'expliquer le pourquoi de chaque étape : à quoi sert "main" dans package.json, le scheme, le dossier app/ et la touche w.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Le port 8081 était déjà pris par un autre serveur Expo. J'ai refusé le port 8082 et j'ai relancé sur 8081 une fois l'autre fermé.
- J'ai préféré lancer le serveur moi-même pour scanner le QR code, plutôt que taper l'adresse à la main dans Expo Go.

### Ce que je ne sais pas encore expliquer

- À quoi sert exactement `asChild` sur le `Link`.
- Pourquoi il faut `String()` pour comparer les numéros des captures.

## Mardi 24 novembre 2026 (après-midi) - Jalon 3 : de vraies données

### Ce que mon application fait de plus qu'au début de la séance

- Les captures viennent maintenant du vrai serveur (l'API amorce), plus de captures.js. Quand j'ajoute une photo dans l'app amorce, elle apparaît dans la grille.
- Pendant le chargement il y a une roue, et si le serveur ne répond pas il y a un message avec un bouton « Réessayer ».
- La fiche montre la grande photo et « Par » avec le pseudo de l'auteur.
- La barre du haut a les couleurs et la police du thème.

### Ce que j'ai demandé à l'assistant

(Le but que je lui ai donné, pas le texte mot pour mot.)

- De taper le code de la page du cours et de m'expliquer le pourquoi de chaque étape, surtout src/api.js et les 3 états de la grille.
- De trouver pourquoi « Réessayer » ne marchait pas sur mon téléphone.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Pour tester l'écran d'erreur, j'ai cassé l'adresse du serveur exprès (/faux), puis je l'ai remise.
- Le vrai problème venait d'Orange : leur filtre Mobile Serenity bloquait tout techniques-graphiques.be en 5G. Ce n'était pas mon code. Le prof a confirmé que c'était un faux positif.

### Ce que je ne sais pas encore expliquer

- Pourquoi on utilise `async` / `await` avec `fetch`.
- La différence entre `undefined` et `null` dans la fiche.

## Mercredi 25 novembre 2026 - Jalon 5 : mon backend

### Le backend que j'ai choisi, et pourquoi

- Choix : PHP et MySQL
- Pourquoi : j'ai déjà fait une API en PHP à la séance 10, c'est la même chose avec une autre table. Et avec PHP j'écris tout moi-même, alors que Supabase a ses règles d'accès et WordPress ses champs ACF à régler.
- Ce qui m'inquiète pour la suite (l'envoi des photos, au jalon 6) : recevoir une photo du téléphone en PHP, et que n'importe qui ne puisse pas écrire dans ma base.

### Ce que j'ai demandé à l'assistant

- De comparer les trois backends et de me dire lequel est le plus simple pour toute la suite, pas juste pour aujourd'hui.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Au début je pensais prendre WordPress parce que ça avait l'air plus facile. Mais pour le jalon 6 il faut un mot de passe d'application pour écrire depuis l'app, donc j'ai pris PHP.

## Lundi 30 novembre 2026 - Jalon 4 : la photo et la position

### Ce que mon application fait de plus qu'au début de la séance

- Un bouton « + » sur la grille ouvre un nouvel écran « Nouvelle capture ».
- Si l'autorisation de l'appareil photo n'est pas donnée, l'écran explique pourquoi l'application en a besoin avant de la demander.
- L'appareil photo prend une photo et l'affiche, avec un bouton « Reprendre ».
- La latitude et la longitude s'affichent sous la photo.
- Si la position est refusée, un message l'explique, sans écran blanc.

### Ce que j'ai demandé à l'assistant

- De coder les exercices 1 à 5 de la séance 18 : le bouton « + », l'appareil photo, la position et les phrases d'autorisation, en me les expliquant étape par étape.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Au début, la position ne s'affichait pas. J'avais coupé la position d'Amorce au lieu de celle d'Expo Go dans les réglages. J'ai remis la bonne autorisation et les coordonnées sont apparues.

### Ce que je ne sais pas encore expliquer

- À quoi sert `useRef` : je sais qu'il garde le lien vers l'appareil photo pour lui dire de prendre la photo, mais pas encore pourquoi il ne faut pas un `useState`.
- Pourquoi `await` devant `takePictureAsync` : je comprends qu'il faut attendre la photo, mais je ne saurais pas dire ce qui se passe sans lui.

## Lundi 7 décembre 2026 - Jalon 6, côté serveur : recevoir une capture (séance 17 du 1er décembre, faite en retard)

### Ce que mon serveur fait de plus qu'au début de la séance

- Il refuse toute écriture sans la bonne clé (401), même avec une mauvaise clé.
- Il contrôle ce qu'il reçoit : titre obligatoire, catégorie dans une liste, position dans ses bornes. Sinon il répond 422 avec un message.
- Il reçoit la photo en base64, vérifie que c'est vraiment une image (sinon 415), lui donne un nom au hasard et l'enregistre dans `photos/`.
- Il répond 201 avec la capture créée, qui apparaît en tête de la liste.
- Le dossier `photos/` n'exécute rien : un fichier `.php` posé dedans donne 403.

### Ce que j'ai demandé à l'assistant

- De faire les exercices 2 à 4 de la séance 17 en local, en m'expliquant chaque étape avant de la faire, et de remplir la liste de sécurité avec des preuves.
- De réparer MySQL quand il s'est arrêté pendant les tests.

### Ce que j'ai corrigé ou refusé, et pourquoi

- Mon dossier `api/` en ligne sert déjà au devoir des chaises : j'ai refusé d'y mettre le serveur d'Urban Eye. Il ira dans `urban-eye-serveur/`, comme le demande la page.
- Les tests de refus se font seulement en local : en ligne, trop de refus peuvent faire bloquer l'adresse de toute la classe.
- MySQL s'est arrêté brutalement. J'ai d'abord fait une copie de la base avant de la réparer.

### Ce que je ne sais pas encore expliquer

- Le base64 et la vérification du vrai type de la photo : je sais que le serveur lit le contenu du fichier au lieu de croire `data:image/jpeg`, mais je ne saurais pas dire précisément comment `finfo` reconnaît une image.

## Mardi 8 décembre 2026 - Jalon 6 : envoyer une capture (séance 19 du 1er décembre, faite en retard)

### Ce que mon application fait de plus qu'au début de la séance

- L'adresse de mon serveur et la clé d'écriture sont dans `.env`, hors de GitHub.
- Sous la photo et la position, un formulaire : titre, catégorie, lieu. « Envoyer » reste grisé tant qu'il manque le titre ou la catégorie.
- « Envoyer » envoie la photo, la position et le formulaire à mon serveur en ligne. Une roue tourne pendant l'envoi, et le bouton est désactivé pour ne pas envoyer deux fois.
- Au retour sur la grille, elle se recharge toute seule : la nouvelle capture est en tête.
- Si l'envoi échoue (testé en mode avion), un message s'affiche au-dessus du bouton et le formulaire reste rempli.

### Ce que j'ai demandé à l'assistant

- De faire les exercices 1 à 5 de la séance 19 en m'expliquant chaque étape avant de la faire.
- De relire la page du cours avant d'écrire le code, pour ne rien inventer.

### Ce que j'ai corrigé ou refusé, et pourquoi

- L'assistant avait installé ESLint en lançant un contrôle : je lui ai fait tout annuler, parce que le cours ne le demande pas et que ça n'avait rien à faire dans le commit.
- L'assistant avait oublié d'afficher le message d'erreur et la roue de l'exercice 3 : c'est corrigé après relecture de la page.
- J'ai renommé la variable de la clé en `EXPO_PUBLIC_CLE_API`, comme dans le cours.
- Le test d'échec se fait en mode avion : des refus répétés vers le serveur en ligne peuvent faire bloquer l'adresse de toute la classe.

### Ce que je ne sais pas encore expliquer

- `useFocusEffect` et `useCallback` : je vois que la grille se recharge au retour, mais je ne saurais pas dire pourquoi `useEffect` ne suffit pas, ni pourquoi sans `useCallback` la grille redemanderait les captures sans fin.

## Samedi 12 décembre 2026 - Mon identité, ma fiche et le build (séances 20 et 21, faites en retard)

### Ce que mon application fait de plus qu'au début de la séance

- Elle porte mon identité Oooh : logo Tondu, polices Arial Narrow et Arial Rounded, icône et écran de démarrage, le tout réglé dans `theme.js`.
- Ma fiche personnelle : un champ `largeur` (entier de 0 à 300 cm, refusé par le serveur sinon), la liste triée par titre de A à Z, et une cinquième catégorie, `ecritures`, avec sa couleur, son filtre et deux captures en ligne.
- Les écrans suivent ma maquette Figma : grille en deux colonnes, fiche sans barre de navigation avec un bouton retour rond, écran d'autorisation, appareil photo plein écran avec un déclencheur en anneau, formulaire avec un bouton pour reprendre la photo.
- Ma carte web est en ligne (`/carte/`) et le build iPhone est sur TestFlight (numéro 22).

### Ce que j'ai demandé à l'assistant

- De coder toute la fin du projet, en suivant le cours et ma maquette, et de me dire seulement ce que moi seul pouvais faire (la base en ligne, l'envoi des fichiers par FileZilla).
- De faire des recherches avant de proposer une solution pour l'interface (barre de navigation, bouton de l'appareil photo).

### Ce que j'ai corrigé ou refusé, et pourquoi

- Après un premier essai dans Expo Go, j'ai refusé le résultat : ça ne ressemblait pas à ma maquette et le logo n'était pas respecté. L'assistant a repris les quatre écrans.
- J'ai demandé que les légendes des cartes soient alignées à gauche, que le logo ne soit plus coupé (en haut, puis à droite), et que le logo apparaisse sur la grille.
- J'ai refusé la barre grise « Capture » et « Nouvelle capture » : on a gardé la maquette, sans barre.
- J'ai refusé les cartes trop longues : la hauteur est bornée comme dans la maquette.
- J'ai refusé les étiquettes qui défilent et qui laissent une étiquette seule : sur le formulaire elles passent à la ligne, 3 puis 2, avec 6 px entre les lignes comme sur la fiche. Sur la grille j'ai gardé la barre qui défile. WTF reste en dernier.
- J'ai remarqué que la flèche du bouton retour n'était pas centrée dans le cercle. La première correction n'a pas suffi : la cause était la bordure du bouton, le cercle est maintenant dessiné avec la flèche.
- J'ai renoncé à ajouter une description aux captures : ce n'est pas dans le cours et c'était risqué la veille du rendu.
- J'ai lancé le build moi-même, sans attendre le tour donné par le professeur.
- Le premier build (21) refusait l'envoi : « clé absente ou incorrecte ». Le journal du build montrait que le projet Expo de la classe avait déjà une variable `EXPO_PUBLIC_CLE_API`, qui prenait la place de la mienne. J'ai renommé ma variable en `EXPO_PUBLIC_CLE_RYAN` et relancé : le build 22 envoie bien les captures.

### Ce que je ne sais pas encore expliquer

- Comment le build sort de mon dépôt : pourquoi le même build part vers l'application TestFlight de toute la classe, et comment je reconnais le mien avec son numéro (22).
