import { StyleSheet, Text, View } from 'react-native';
import { couleurs, crenage, espace, polices, tailles } from '../theme';

// L'en-tête de la grille : le logo, qui sert de titre à l'accueil.
// Il est identique à celui de l'appareil photo (Tondu, 44 px).
const EnTete = () => {
  return (
    <View style={styles.entete}>
      <Text style={styles.logo}>Oooh.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  entete: {
    paddingVertical: espace.m,
  },
  logo: {
    color: couleurs.texte,
    fontFamily: polices.logo,
    fontSize: tailles.logo,
    lineHeight: tailles.logo,
    letterSpacing: crenage.logo,
    // Réserve à droite : l'espacement négatif rogne la largeur du texte et couperait le point final
    paddingRight: tailles.logo * 0.25,
  },
});

export default EnTete;
