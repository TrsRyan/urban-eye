import { StyleSheet, View } from 'react-native';
import { categories, espace } from '../theme';
import ListeEtiquettes from './ListeEtiquettes';

// La barre des filtres : « Tout », puis une étiquette par catégorie, à la suite de theme.js.
// actif : la clé choisie ('tout', 'stickers'...) ; onChoisir : la fonction à appeler.
const Filtres = ({ actif, onChoisir }) => {
  const elements = [
    { cle: 'tout', texte: 'Tout', forme: 'rond' },
    ...Object.keys(categories).map(cle => ({
      cle,
      texte: categories[cle].label,
      forme: categories[cle].forme,
    })),
  ];

  return (
    <View style={styles.barre}>
      <ListeEtiquettes elements={elements} actif={actif} onChoisir={onChoisir} />
    </View>
  );
};

const styles = StyleSheet.create({
  barre: {
    marginBottom: espace.m,
  },
});

export default Filtres;
