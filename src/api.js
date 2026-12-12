// Urban Eye : le SEUL fichier qui parle au serveur.
// Les écrans ne connaissent ni son adresse ni la forme de ses réponses :
// ils appellent lireCaptures() et lireCapture(id), et reçoivent des captures
// dans la forme de l'application (id, titre, lieu, date, categorie, image).
// Depuis la NT 16 : votre propre serveur. Seul ce fichier a changé.

// L'adresse de VOTRE api.php et la clé d'écriture viennent du fichier .env,
// qui n'entre jamais dans le dépôt. Expo les lit au démarrage : après un
// changement de .env, relancez avec npx expo start --clear.
const BASE = process.env.EXPO_PUBLIC_API_URL;
// Nom propre à mon projet : le projet Expo de la classe définit déjà EXPO_PUBLIC_CLE_API et elle passe avant mon .env pendant un build
const CLE = process.env.EXPO_PUBLIC_CLE_RYAN;

// Votre serveur parle déjà la forme de l'application : il ne reste qu'à
// présenter l'adresse de la photo comme le composant Image l'attend.
const traduire = (c) => ({
  ...c,
  image: { uri: c.image },
  photo: { uri: c.image },
});

// Toutes les captures : api.php
export const lireCaptures = async () => {
  const reponse = await fetch(BASE);
  if (!reponse.ok) {
    throw new Error(`Le serveur a répondu ${reponse.status}`);
  }
  const donnees = await reponse.json();
  return donnees.data.map(traduire);
};

// Une capture : api.php?id=3. Votre serveur a cette route, Amorce ne l'avait pas.
// 404 : aucune capture avec cet id ; l'écran affiche « Capture introuvable ».
export const lireCapture = async (id) => {
  const reponse = await fetch(`${BASE}?id=${encodeURIComponent(id)}`);
  if (reponse.status === 404 || reponse.status === 400) {
    return null;
  }
  if (!reponse.ok) {
    throw new Error(`Le serveur a répondu ${reponse.status}`);
  }
  const donnees = await reponse.json();
  return traduire(donnees.data);
};

// Envoyer une nouvelle capture : du JSON, la photo en base64, la clé dans l'en-tête X-Cle.
// Rend la capture créée par le serveur (201). Un refus lève une erreur,
// avec le message du serveur : « Clé absente ou incorrecte », « titre : obligatoire »...
export const envoyerCapture = async ({ titre, categorie, lieu, photo, position, largeur }) => {
  const reponse = await fetch(BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Cle': CLE,
    },
    body: JSON.stringify({
      titre,
      categorie,
      lieu,
      photo: photo.base64,
      // Largeur en cm, facultative : le serveur n'accepte qu'un entier de 0 à 300
      largeur: largeur === '' || largeur === undefined ? null : Number(largeur),
      // Position refusée : null, et le serveur accepte la capture sans position
      lat: position === null ? null : position.lat,
      lng: position === null ? null : position.lng,
    }),
  });
  // Le serveur répond toujours en JSON ; si ce n'est pas le cas, donnees vaut null
  const donnees = await reponse.json().catch(() => null);
  if (!reponse.ok) {
    throw new Error(donnees?.erreur ?? `Le serveur a répondu ${reponse.status}`);
  }
  return traduire(donnees.data);
};

// Le serveur renvoie toutes les captures d'un coup : il n'y a pas de page suivante.
export const lirePage = async () => ({ captures: [], derniere: true });
