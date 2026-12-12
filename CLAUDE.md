# Oooh (dépôt `urban-eye`)

Application mobile Expo / React Native : on photographie ce qu'on repère en ville (stickers, enseignes, graff, écritures, WTF),
la photo et sa position partent vers mon backend, et les captures s'affichent dans une grille, une fiche et sur une carte web.

## Lancer le projet

```bash
npm install
npx expo start --go --clear   # puis scanner le QR code avec Expo Go
```

- Toujours `--go` : sans lui Expo passe en « development build » et le QR code ne marche pas.
- Après un changement de `.env`, relancer avec `--clear`.
- Ajouter une bibliothèque : `npx expo install <paquet>`, jamais `npm install <paquet>`.
- Ne jamais lancer `npm audit fix --force`.

## Les trois fichiers qui comptent

| Fichier | Rôle |
|---|---|
| `src/theme.js` | Toute l'apparence : couleurs, polices (Tondu, Arial Rounded, Arial Narrow), les cinq catégories, tailles, espacements |
| `src/api.js` | Le seul fichier qui parle au serveur : `lireCaptures`, `lireCapture`, `envoyerCapture` |
| `app/` | Les écrans (Expo Router) : `index.js` la grille, `capture/[id].js` la fiche, `nouvelle.js` photo + position + envoi, `_layout.js` navigation et chargement des polices |

Les composants sont dans `src/components/`, la position dans `src/position.js`.

## Mon backend

- PHP et MySQL, en ligne : `https://ryan.techniques-graphiques.be/urban-eye-serveur/api/api.php`
- Une capture : `...api.php?id=3` (404 en JSON si elle n'existe pas)
- Le code du serveur est dans `serveur/` (le fichier `serveur/api/identifiants.php` n'est jamais dans le dépôt).
- L'adresse et la clé d'écriture sont dans `.env` (`EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_CLE_RYAN`). La clé n'est écrite nulle part ailleurs.
- La carte web est dans `carte/` (Leaflet), en ligne à `https://ryan.techniques-graphiques.be/carte/`.

## Ma fiche personnelle

- Champ `largeur` : entier de 0 à 300 (cm), facultatif, refusé par le serveur hors de cette plage (422).
- Liste triée par titre, de A à Z (c'est le serveur qui trie).
- Cinquième catégorie : `ecritures`.

## Règles du projet

- Toute couleur ou police vient de `src/theme.js`, parce qu'une couleur écrite dans un écran ne suit plus la direction artistique. Vérification : chercher `#` dans `app/` et `src/components/`.
- Aucun `fetch` et aucune adresse de serveur ailleurs que dans `src/api.js`.
- Ne jamais écrire la clé d'écriture, un mot de passe ou un identifiant dans un fichier suivi par Git (`.env` et `identifiants.php` sont ignorés).
- Les requêtes SQL du serveur sont préparées ; rien de ce qui arrive n'est collé dans une requête.
- Chaque entrée de `PILOTAGE.md` dit ce que je voulais, ce que j'ai essayé, ce que j'ai corrigé.
- Les messages de commit sont en français et décrivent le résultat (« AMM 19 : envoi d'une capture »).
