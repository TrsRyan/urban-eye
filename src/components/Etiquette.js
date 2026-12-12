import { Pressable, StyleSheet, Text } from 'react-native';
import { couleurs, polices, rayonEtiquette, tailles } from '../theme';

// L'étiquette de la maquette : contour noir, texte de 17 px.
// choisie : fond noir, texte blanc. remplie : fond gris clair (étiquettes de la fiche).
// forme : 'rond' (rayon 48) ou 'carre', lue dans theme.js. Sans onPress, ce n'est qu'un affichage.
const Etiquette = ({ texte, forme = 'rond', choisie = false, remplie = false, onPress, marge = 16 }) => {
  const style = [
    styles.etiquette,
    { paddingHorizontal: marge },
    forme === 'rond' && styles.rond,
    remplie && styles.remplie,
    choisie && styles.choisie,
  ];
  const contenu = (
    <Text style={[styles.texte, choisie && styles.texteChoisi]}>{texte}</Text>
  );

  if (!onPress) {
    return <Pressable disabled style={style}>{contenu}</Pressable>;
  }
  return <Pressable onPress={onPress} style={style}>{contenu}</Pressable>;
};

const styles = StyleSheet.create({
  etiquette: {
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: couleurs.texte,
  },
  rond: {
    borderRadius: rayonEtiquette,
  },
  remplie: {
    backgroundColor: couleurs.surface,
  },
  choisie: {
    backgroundColor: couleurs.accent,
  },
  texte: {
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
  texteChoisi: {
    color: couleurs.blanc,
  },
});

export default Etiquette;
