import { Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { couleurs } from '../theme';

// Le bouton retour de la maquette : un cercle de 44 px (fond gris, contour noir) et sa flèche.
// Le tracé de la flèche est celui du bouton « button-back » de Figma.
const BoutonRetour = () => {
  return (
    <Pressable
      onPress={() => router.back()}
      style={styles.bouton}
      accessibilityRole="button"
      accessibilityLabel="Retour"
    >
      <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
        <Path
          d="M26 14L18 22L26 30"
          stroke="#111216"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  bouton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: couleurs.texte,
    backgroundColor: couleurs.fond,
    overflow: 'hidden',
  },
});

export default BoutonRetour;
