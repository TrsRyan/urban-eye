import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { lirePosition } from '../src/position';
import { couleurs, espace, polices, rayon, tailles } from '../src/theme';

// L'écran « Nouvelle capture » : son adresse est /nouvelle.
// Aujourd'hui : la photo et la position. Rien ne part vers le serveur.
export default function NouvelleCapture() {
  // L'autorisation de l'appareil photo : null tant que le téléphone n'a pas répondu
  const [permission, demander] = useCameraPermissions();

  // Une référence vers l'appareil photo, pour lui demander une photo
  const appareil = useRef(null);
  // L'appareil est-il prêt à prendre une photo ?
  const [pret, setPret] = useState(false);
  // La photo prise : null tant qu'il n'y en a pas, puis { uri }
  const [photo, setPhoto] = useState(null);

  // La position : null, puis { lat, lng }
  const [position, setPosition] = useState(null);
  // Où en est la position : 'attente', 'recherche', 'ok', 'refusee' ou 'erreur'
  const [etatPosition, setEtatPosition] = useState('attente');

  // Relever la position, par position.js
  const relever = async () => {
    setEtatPosition('recherche');
    try {
      const trouvee = await lirePosition();
      if (trouvee === null) {
        setEtatPosition('refusee');
        return;
      }
      setPosition(trouvee);
      setEtatPosition('ok');
    } catch (erreur) {
      // Le détail, dans le terminal d'Expo : pour vous, pas pour l'utilisateur
      console.log('Position :', erreur.message);
      setEtatPosition('erreur');
    }
  };

  // Prendre la photo, puis relever la position pendant que l'aperçu s'affiche
  const prendre = async () => {
    const resultat = await appareil.current.takePictureAsync({ quality: 0.6 });
    setPhoto({ uri: resultat.uri });
    relever();
  };

  // Tout effacer et revenir à l'appareil photo
  const reprendre = () => {
    setPhoto(null);
    setPosition(null);
    setEtatPosition('attente');
    setPret(false);
  };

  // 1. Le téléphone n'a pas encore répondu : un écran vide, sans clignotement
  if (permission === null) {
    return <View style={styles.ecran} />;
  }

  // 2. Pas (encore) d'autorisation : on explique AVANT de demander
  if (!permission.granted) {
    return (
      <View style={[styles.ecran, styles.centre]}>
        <Text style={styles.titre}>L'appareil photo</Text>
        <Text style={styles.message}>
          Urban Eye a besoin de l'appareil photo pour photographier ce que vous repérez en ville.
        </Text>
        {permission.canAskAgain ? (
          // 2a. Le téléphone peut encore poser la question
          <Pressable onPress={demander} style={styles.bouton}>
            <Text style={styles.texteBouton}>Autoriser l'appareil photo</Text>
          </Pressable>
        ) : (
          // 2b. Refusé pour de bon : seul l'utilisateur peut revenir en arrière, dans les réglages
          <>
            <Text style={styles.message}>Vous l'avez refusé : autorisez-le dans les réglages du téléphone.</Text>
            <Pressable onPress={() => Linking.openSettings()} style={styles.bouton}>
              <Text style={styles.texteBouton}>Ouvrir les réglages</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  // 3. Autorisé, pas encore de photo : l'appareil photo, et le déclencheur par-dessus
  if (photo === null) {
    return (
      <View style={styles.appareil}>
        <CameraView
          ref={appareil}
          style={StyleSheet.absoluteFill}
          facing="back"
          onCameraReady={() => setPret(true)}
        />
        {/* CameraView n'accepte pas d'enfants : le déclencheur est posé par-dessus */}
        <Pressable
          onPress={prendre}
          disabled={!pret}
          style={[styles.declencheur, !pret && styles.inactif]}
          accessibilityLabel="Prendre la photo"
        />
      </View>
    );
  }

  // 4. La photo est prise : l'aperçu et la position
  return (
    <ScrollView style={styles.ecran} contentContainerStyle={styles.contenu}>
      <Image source={photo} style={styles.apercu} />

      <View style={styles.position}>
        {etatPosition === 'recherche' && (
          <View style={styles.ligne}>
            <ActivityIndicator color={couleurs.accent} />
            <Text style={styles.message}>Recherche de la position...</Text>
          </View>
        )}
        {etatPosition === 'ok' && (
          <Text style={styles.coordonnees}>
            Latitude {position.lat.toFixed(5)}{'\n'}Longitude {position.lng.toFixed(5)}
          </Text>
        )}
        {etatPosition === 'refusee' && (
          <>
            <Text style={styles.message}>Position non relevée : vous avez refusé l'accès à la position.</Text>
            <Pressable onPress={() => Linking.openSettings()} style={styles.boutonDiscret}>
              <Text style={styles.texteDiscret}>Ouvrir les réglages</Text>
            </Pressable>
          </>
        )}
        {etatPosition === 'erreur' && (
          <>
            <Text style={styles.message}>Position introuvable : la localisation est-elle activée ?</Text>
            <Pressable onPress={relever} style={styles.boutonDiscret}>
              <Text style={styles.texteDiscret}>Réessayer</Text>
            </Pressable>
          </>
        )}
      </View>

      <Pressable onPress={reprendre} style={styles.bouton}>
        <Text style={styles.texteBouton}>Reprendre</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  centre: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: espace.m,
    padding: espace.l,
  },
  contenu: {
    gap: espace.m,
    padding: espace.m,
  },
  titre: {
    color: couleurs.texte,
    fontFamily: polices.titre,
    fontSize: tailles.titre,
  },
  message: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
    textAlign: 'center',
  },
  bouton: {
    alignSelf: 'center',
    paddingVertical: espace.s,
    paddingHorizontal: espace.m,
    borderRadius: 999,
    backgroundColor: couleurs.accent,
  },
  texteBouton: {
    color: couleurs.surface,
    fontFamily: polices.texteGras,
    fontSize: tailles.texte,
  },
  boutonDiscret: {
    alignSelf: 'center',
    padding: espace.s,
  },
  texteDiscret: {
    color: couleurs.accent,
    fontFamily: polices.texteGras,
    fontSize: tailles.texte,
  },
  appareil: {
    flex: 1,
    backgroundColor: couleurs.texte,
  },
  declencheur: {
    position: 'absolute',
    bottom: espace.l * 2,
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 6,
    borderColor: couleurs.surface,
    backgroundColor: couleurs.accent,
  },
  inactif: {
    opacity: 0.4,
  },
  apercu: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: rayon,
  },
  position: {
    gap: espace.s,
    padding: espace.m,
    borderRadius: rayon,
    backgroundColor: couleurs.surface,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espace.s,
  },
  coordonnees: {
    color: couleurs.texte,
    fontFamily: polices.texteGras,
    fontSize: tailles.texte,
    textAlign: 'center',
  },
});
