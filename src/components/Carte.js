import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { Link } from 'expo-router';
import { categories, couleurs, espace, polices, tailles } from '../theme';

// La carte d'une capture dans la grille : sa photo (angles droits, à son format),
// puis sa légende centrée. Toucher la carte ouvre sa fiche (/capture/<id>).
// La hauteur suit celle de la photo : c'est ce qui donne deux colonnes inégales.
const Carte = ({ capture }) => {
  // Le format de la photo, connu quand elle est chargée ; en attendant, celui d'une carte moyenne
  const [format, setFormat] = useState(170.5 / 228);
  // Les cartes de la maquette vont de 114 à 256 px de haut pour 170,5 px de large :
  // une photo plus haute ou plus large que ça est recadrée au centre, jamais étirée
  const formatBorne = Math.min(Math.max(format, 170.5 / 256), 170.5 / 114);

  return (
    <Link href={`/capture/${capture.id}`} asChild>
      <Pressable style={styles.carte}>
        <Image
          source={capture.image}
          style={[styles.image, { aspectRatio: formatBorne }]}
          resizeMode="cover"
          onLoad={e => setFormat(e.nativeEvent.source.width / e.nativeEvent.source.height)}
        />
        <Text style={styles.legende} numberOfLines={1}>{capture.titre}</Text>
        <Text style={[styles.legende, styles.categorie]} numberOfLines={1}>
          {categories[capture.categorie]?.label ?? capture.categorie}
        </Text>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  carte: {
    gap: espace.s,
    alignItems: 'flex-start',
  },
  image: {
    width: '100%',
  },
  legende: {
    width: '100%',
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.petit,
    lineHeight: 16,
    textAlign: 'left',
  },
  categorie: {
    marginTop: -espace.s,
    color: couleurs.texteDoux,
  },
});

export default Carte;
