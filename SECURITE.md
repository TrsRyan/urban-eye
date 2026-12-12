# Liste de contrôle de sécurité - Urban Eye

Prénom : Ryan
Backend : PHP et MySQL
Adresse du serveur en ligne : https://ryan.techniques-graphiques.be/urban-eye-serveur/api/api.php

Cochez un point (`[x]`) seulement quand sa preuve est écrite à côté : un fichier et un numéro de ligne,
ou une commande et la réponse obtenue. Un point coché sans preuve ne compte pas.

| # | Point | Coché | Preuve |
|---|---|---|---|
| 1 | Le mot de passe de la base n'est pas dans le dépôt, ni dans son historique | [x] | `git log --all -p -- ':!SECURITE.md' \| grep -c "mot_de_passe = '"` : `1`, le modèle `identifiants.exemple.php` (`$mot_de_passe = '';`, vide) ; `git ls-files \| grep -c "identifiants.php$"` : `0` ; `serveur/api/.gitignore`, ligne 2 : `identifiants.php` |
| 2 | La clé d'écriture n'est pas dans le dépôt | [x] | La clé est dans `.env` (EXPO_PUBLIC_CLE_RYAN) et `serveur/api/identifiants.php`, tous deux ignorés : `.gitignore`, ligne 34 : `.env`, et `serveur/api/.gitignore`, ligne 2 : `identifiants.php` ; `git ls-files \| grep -c "^\.env$"` : `0` ; `git log --all -p \| grep -cF "<la clé>"` : `0` ; `git ls-files \| xargs grep -lF "<la clé>" \| wc -l` : `0`. Limite : la clé est écrite dans l'application installée (voir séance 21), le serveur contrôle donc tout ce qu'il reçoit, même avec la bonne clé |
| 3 | Toute requête qui contient une donnée reçue est préparée | [x] | `serveur/api/api.php`, lignes 184 (INSERT), 205, 222, 243 : `$pdo->prepare(...)` puis `execute(array(...))` ; `connexion.php`, ligne 18 : `PDO::ATTR_EMULATE_PREPARES => false` |
| 4 | Ce qui entre est contrôlé : titre, catégorie (liste blanche), position | [x] | `api.php`, lignes 123 (titre), 127 (`in_array` sur `stickers, enseignes, graff, wtf, ecritures`), 131-133 (largeur : entier de 0 à 300), 145-147 (bornes lat/lng) ; `curl` avec `sans-titre.json`, `categorie-inconnue.json`, `position-impossible.json` : `HTTP 422` trois fois, trois messages |
| 5 | L'écriture exige la clé | [x] | `api.php`, lignes 86-87 (clé du modèle refusée), 91 (`hash_equals`) et 101 (appelée avant tout le reste) ; `curl -X POST` sans `X-Cle` : 401, avec une mauvaise clé : 401 |
| 6 | Le type réel d'un fichier reçu est vérifié, et sa taille limitée | [x] | `api.php`, lignes 171-174 (`finfo` lit le contenu, pas ce qu'annonce l'envoyeur) et 161-163 (8 Mo au plus) ; `curl` avec `pas-une-image.json` (du texte annoncé `image/jpeg`) : `HTTP 415` |
| 7 | Le nom d'un fichier reçu est choisi par le serveur | [x] | `api.php`, ligne 177 : `bin2hex(random_bytes(8))` ; la capture créée par le test 7 a reçu `5d8d14f6ed3c7410.jpg`, un nom que l'envoyeur n'a pas choisi |
| 8 | Le dossier des photos n'exécute rien | [x] | `serveur/photos/.htaccess` : `Require all denied` sur `.php`, `.phtml`, `.phar`... ; un `piege.php` posé dans `photos/` : `HTTP 403` (supprimé ensuite) |
| 9 | Une erreur en ligne ne montre ni message de la base, ni chemin de fichier | [x] | `serveur/api/connexion.php`, lignes 29-32 : le détail de l'erreur MySQL n'est ajouté que si l'hôte est `localhost` ou `127.0.0.1` ; en ligne, `curl -A UrbanEye-test "https://ryan.techniques-graphiques.be/urban-eye-serveur/api/api.php?id=999"` : `{"erreur": "Aucune capture avec cet id"}`, code 404, sans chemin ni détail |
| 10 | Tout passe en https | [x] | `src/api.js`, ligne 9 : `BASE = 'https://ryan.techniques-graphiques.be/...'` ; les adresses `image` renvoyées par le serveur en ligne commencent par `https://` ; le test 7 en ligne est passé en `https` : `HTTP/1.1 201 Created`. Limite : le serveur répond aussi en `http`, l'application n'y passe jamais |

## Preuves restantes

Aucune : les dix points sont cochés.

## Exemples de preuves

- `api.php`, ligne 112 : `$requete = $pdo->prepare('INSERT INTO captures ...`
- `curl -i -A UrbanEye-test -X POST <adresse> -H "Content-Type: application/json" -d @capture-valide.json` (sans clé) : `HTTP/2 401`
- `git log --all -p | grep -c "mot_de_passe = '"` : `1` (le modèle `identifiants.exemple.php` seulement)
