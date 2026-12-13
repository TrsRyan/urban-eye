// Oooh : ma direction artistique, en un seul endroit.
// Les composants lisent leurs couleurs, leurs polices et leurs espacements ICI,
// jamais en dur. Changer une valeur ici change toute l'application.
// Les valeurs viennent de la maquette mobile (Figma, section « Mobile - test C »).

// ==========================================
// LES COULEURS
// ==========================================
export const couleurs = {
  fond: '#B2B2B2',      // le fond des écrans (color/page-background)
  surface: '#D5D5D6',   // le fond des boutons et étiquettes posés sur le fond (background)
  texte: '#000000',     // le texte, les contours, le bouton principal
  texteDoux: '#3D3D3D', // le texte secondaire
  blanc: '#FFFFFF',     // le texte sur fond noir
  accent: '#000000',    // l'étiquette choisie, le bouton principal
  trait: '#111216',     // le trait des icônes dessinées en SVG (flèche retour, grille)
};

// ==========================================
// LES CINQ CATÉGORIES
// couleur : la couleur de la catégorie (carte web) ; encre : le texte posé dessus ;
// forme : 'rond' (rayon 48) ou 'carre' (angles droits), comme les étiquettes de la maquette
// ==========================================
export const categories = {
  stickers: { label: 'Stickers', couleur: '#FFD23F', encre: '#111216', forme: 'rond' },
  enseignes: { label: 'Enseignes', couleur: '#2F6BFF', encre: '#FFFFFF', forme: 'rond' },
  graff: { label: 'Graff', couleur: '#FF4FA3', encre: '#111216', forme: 'rond' },
  ecritures: { label: 'Écritures', couleur: '#8B5CF6', encre: '#FFFFFF', forme: 'rond' },
  wtf: { label: 'WTF', couleur: '#B8FF3C', encre: '#111216', forme: 'carre' },
};

// ==========================================
// LES POLICES
// Le nom de chaque police, tel que useFonts() la charge dans app/_layout.js.
// Tondu : le logo seulement ; Arial Narrow : titres, étiquettes, textes ;
// Arial Rounded : les intitulés de champs et les phrases d'explication.
// ==========================================
export const polices = {
  logo: 'Tondu',
  titre: 'ArialNarrow',
  texte: 'ArialNarrow',
  texteGras: 'ArialRounded',
};

// ==========================================
// LES TAILLES ET LES ESPACEMENTS DE LETTRES (en px, comme la maquette)
// ==========================================
export const tailles = {
  petit: 13,      // légendes, intitulés de champs
  texte: 17,      // étiquettes, boutons, phrases
  champ: 20,      // texte saisi, « Retake »
  grand: 34,      // titres d'écran
  logo: 44,       // logo sur l'appareil photo
  logoGrand: 120, // logo de l'écran d'autorisation
};

export const crenage = {
  titre: -1.02,
  intitule: -0.39,
  phrase: -0.51,
  logo: -3.52,
  logoGrand: -9.6,
};

export const espace = {
  s: 8,
  m: 16,
  l: 24,
  page: 20,    // la marge gauche et droite des écrans
  colonne: 12, // l'écart entre les deux colonnes de la grille
};

export const rayonEtiquette = 48;
