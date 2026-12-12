import { ScrollView, StyleSheet } from 'react-native';
import { categories, espace } from '../theme';
import Etiquette from './Etiquette';

// La barre des filtres : « Tout », puis une étiquette par catégorie, à la suite de theme.js.
// Une seule ligne qui défile, les étiquettes se touchent (aucun écart), comme dans la maquette.
// actif : la clé choisie ('tout', 'stickers'...) ; onChoisir : la fonction à appeler.
const Filtres = ({ actif, onChoisir }) => {
  const cles = ['tout', ...Object.keys(categories)];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.barre}
    >
      {cles.map(cle => (
        <Etiquette
          key={cle}
          texte={cle === 'tout' ? 'Tout' : categories[cle].label}
          forme={cle === 'tout' ? 'rond' : categories[cle].forme}
          choisie={cle === actif}
          onPress={() => onChoisir(cle)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  barre: {
    flexGrow: 0,
    marginBottom: espace.m,
  },
});

export default Filtres;
