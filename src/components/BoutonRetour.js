import { Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';
import { couleurs } from '../theme';

// Le bouton retour de la maquette (« button-back » dans Figma) : un cercle de 44 px (fond gris, contour noir
// de 1 px) et sa flèche. Le cercle est dessiné dans le SVG avec la flèche, et non par une bordure du bouton :
// une bordure de 1 px prend de la place à l'intérieur et décalait la flèche de 1 px vers le bas et la droite.
// Sans onPress, il revient à l'écran précédent ; sinon il fait ce qu'on lui donne (ex. reprendre la photo).
const BoutonRetour = ({ onPress = () => router.back(), libelle = 'Retour' }) => {
  return (
    <Pressable
      onPress={onPress}
      style={styles.bouton}
      accessibilityRole="button"
      accessibilityLabel={libelle}
    >
      <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
        <Circle cx={22} cy={22} r={21.5} fill={couleurs.fond} stroke={couleurs.texte} strokeWidth={1} />
        <Path
          d="M26 14L18 22L26 30"
          stroke={couleurs.trait}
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
  },
});

export default BoutonRetour;
