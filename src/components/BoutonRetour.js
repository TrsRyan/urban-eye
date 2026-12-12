import { Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { couleurs } from '../theme';

// Le décalage horizontal de la flèche, en px du dessin de 44 px (voir le commentaire dans le tracé)
const CENTRAGE_OPTIQUE = 1.5;

// Le bouton retour de la maquette : un cercle de 44 px (fond gris, contour noir) et sa flèche.
// Le tracé de la flèche est celui du bouton « button-back » de Figma.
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
        {/* Dans Figma la flèche est au milieu exact du cercle (x de 18 à 26), mais sa pointe est à gauche :
            elle paraît décalée. On la décale de 1,5 px vers son ouverture pour la centrer à l'œil. */}
        <Path
          d={`M${26 + CENTRAGE_OPTIQUE} 14L${18 + CENTRAGE_OPTIQUE} 22L${26 + CENTRAGE_OPTIQUE} 30`}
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
