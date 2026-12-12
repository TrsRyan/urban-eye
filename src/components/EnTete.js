import { StyleSheet, Text, View } from 'react-native';
import { couleurs, crenage, espace, polices, tailles } from '../theme';

// L'en-tête de la grille : le titre de l'écran, en 34 px, comme « Explore » dans la maquette.
const EnTete = () => {
  return (
    <View style={styles.entete}>
      <Text style={styles.titre}>Explorer</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  entete: {
    paddingVertical: espace.m,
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
