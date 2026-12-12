import { StyleSheet, Text, View } from 'react-native';
import { couleurs, crenage, espace, polices, tailles } from '../theme';

// L'en-tête de la grille : le logo, puis le titre de l'écran en 34 px (« Explore » dans la maquette).
// Le logo est le même que sur l'appareil photo, à la même taille.
const EnTete = () => {
  return (
    <View style={styles.entete}>
      <Text style={styles.logo}>Oooh.</Text>
      <Text style={styles.titre}>Explorer</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  entete: {
    gap: espace.s,
    paddingVertical: espace.m,
  },
  logo: {
    color: couleurs.texte,
    fontFamily: polices.logo,
    fontSize: tailles.logo,
    lineHeight: tailles.logo,
    letterSpacing: crenage.logo,
  },
  titre: {
    color: couleurs.texte,
    fontFamily: polices.titre,
    fontSize: tailles.grand,
    lineHeight: tailles.grand,
    letterSpacing: crenage.titre,
  },
});

export default EnTete;
