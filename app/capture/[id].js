import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lireCapture } from '../../src/api';
import { couleurs, crenage, espace, polices, tailles } from '../../src/theme';
import BoutonRetour from '../../src/components/BoutonRetour';
import Fiche from '../../src/components/Fiche';

export default function EcranCapture() {
  const { id } = useLocalSearchParams();
  const marges = useSafeAreaInsets();
  // undefined = pas encore reçue, null = introuvable
  const [capture, setCapture] = useState(undefined);

  useEffect(() => {
    lireCapture(id)
      .then(setCapture)
      .catch(() => setCapture(null));
  }, [id]);

  let contenu;
  if (capture === undefined) {
    contenu = (
      <View style={styles.vide}>
        <ActivityIndicator size="large" color={couleurs.accent} />
      </View>
    );
  } else if (capture === null) {
    contenu = (
      <View style={styles.vide}>
        <Text style={styles.titre}>Capture introuvable</Text>
        <Text style={styles.texte}>Aucune capture ne porte le numéro {id}.</Text>
        <Link href="/" style={styles.lien}>Retour à la grille</Link>
      </View>
    );
  } else {
    contenu = <Fiche capture={capture} />;
  }

  return (
    <View style={styles.ecran}>
      {contenu}
      {/* Le bouton retour reste à la même place, par-dessus la photo, quand la fiche défile */}
      <View style={[styles.retour, { top: marges.top }]}>
        <BoutonRetour />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  retour: {
    position: 'absolute',
    left: espace.page,
  },
  vide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: espace.m,
    padding: espace.m,
    backgroundColor: couleurs.fond,
  },
  titre: {
    color: couleurs.texte,
    fontFamily: polices.titre,
    fontSize: tailles.grand,
    letterSpacing: crenage.titre,
  },
  texte: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
  lien: {
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
    textDecorationLine: 'underline',
  },
});
