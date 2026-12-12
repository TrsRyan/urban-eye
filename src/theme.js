// Urban Eye : votre direction artistique, en un seul endroit.
// Les composants lisent leurs couleurs, leurs polices et leurs espacements ICI,
// jamais en dur. Changer une valeur ici change toute l'application.

// ==========================================
// LES COULEURS
// ==========================================
export const couleurs = {
  fond: '#B2B2B2',      // le fond de l'écran (color/page-background de la maquette)
  surface: '#D5D5D6',   // le fond d'une carte ou d'un champ (background de la maquette)
  texte: '#000000',     // le texte principal
  texteDoux: '#3D3D3D', // le texte secondaire : le lieu, la date
  accent: '#000000',    // le bouton principal et le filtre choisi : noir, comme la maquette
};

// ==========================================
// LES CINQ CATÉGORIES
// couleur : le fond de la pastille ; encre : son texte ;
// forme : 'rond' ou 'carre'
// ==========================================
export const categories = {
  stickers: { label: 'Stickers', couleur: '#FFD23F', encre: '#111216', forme: 'rond' },
  enseignes: { label: 'Enseignes', couleur: '#2F6BFF', encre: '#FFFFFF', forme: 'carre' },
  graff: { label: 'Graff', couleur: '#FF4FA3', encre: '#111216', forme: 'rond' },
  wtf: { label: 'WTF', couleur: '#B8FF3C', encre: '#111216', forme: 'carre' },
  ecritures: { label: 'Écritures', couleur: '#8B5CF6', encre: '#FFFFFF', forme: 'rond' },
};

// ==========================================
// LES POLICES
// Le nom de chaque police, tel que useFonts() la charge dans app/_layout.js.
// Tondu : le logo et les titres ; Arial Rounded : les étiquettes et boutons ;
// Arial Narrow : le texte courant et les légendes.
// ==========================================
export const polices = {
  titre: 'Tondu',
  texte: 'ArialNarrow',
  texteGras: 'ArialRounded',
};

// ==========================================
// LES TAILLES, LES ESPACEMENTS, LES ARRONDIS
// ==========================================
export const tailles = {
  petit: 12,
  texte: 15,
  titre: 18,
  grand: 32,
};

export const espace = {
  s: 8,
  m: 16,
  l: 24,
};

export const rayon = 12;
