import { StyleSheet, View } from 'react-native';
import Etiquette from './Etiquette';

// Range les étiquettes du formulaire (catégories) sur plusieurs lignes, sans défilement, collées sur une ligne, avec 6 px entre les lignes.
// Les lignes sont équilibrées pour qu'aucune étiquette ne reste seule sur sa ligne :
// 6 étiquettes donnent 3 + 3, 5 donnent 3 + 2 (jamais 4 + 1).
// elements : [{ cle, texte, forme }] ; actif : la clé choisie ; onChoisir(cle) ; marge : le retrait horizontal de chaque étiquette.
const PAR_LIGNE_MAX = 3;

const enLignes = (elements) => {
  const nombreDeLignes = Math.ceil(elements.length / PAR_LIGNE_MAX);
  const lignes = [];
  let debut = 0;
  for (let i = 0; i < nombreDeLignes; i++) {
    // On répartit ce qui reste sur les lignes restantes : les premières lignes prennent l'excédent
    const taille = Math.ceil((elements.length - debut) / (nombreDeLignes - i));
    lignes.push(elements.slice(debut, debut + taille));
    debut += taille;
  }
  return lignes;
};

const ListeEtiquettes = ({ elements, actif, onChoisir, marge }) => {
  return (
    <View style={styles.lignes}>
      {enLignes(elements).map((ligne, i) => (
        <View key={i} style={styles.ligne}>
          {ligne.map(element => (
            <Etiquette
              key={element.cle}
              texte={element.texte}
              forme={element.forme}
              choisie={element.cle === actif}
              onPress={() => onChoisir(element.cle)}
              marge={marge}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  // 6 px entre les lignes, comme les étiquettes de la fiche
  lignes: {
    rowGap: 6,
  },
  ligne: {
    flexDirection: 'row',
  },
});

export default ListeEtiquettes;
