import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, Stack } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { envoyerCapture } from '../src/api';
import { lirePosition } from '../src/position';
import { categories, couleurs, crenage, espace, polices, rayonEtiquette, tailles } from '../src/theme';
import Etiquette from '../src/components/Etiquette';

// L'écran « Nouvelle capture » : son adresse est /nouvelle.
// Trois états, dessinés comme la maquette : l'autorisation, l'appareil photo, puis le formulaire.
export default function NouvelleCapture() {
  const marges = useSafeAreaInsets();

  // L'autorisation de l'appareil photo : null tant que le téléphone n'a pas répondu
  const [permission, demander] = useCameraPermissions();

  // Une référence vers l'appareil photo, pour lui demander une photo
  const appareil = useRef(null);
  // L'appareil est-il prêt à prendre une photo ?
  const [pret, setPret] = useState(false);
  // La photo prise : null tant qu'il n'y en a pas, puis { uri, base64 }
  const [photo, setPhoto] = useState(null);

  // La position : null, puis { lat, lng }
  const [position, setPosition] = useState(null);
  // Où en est la position : 'attente', 'recherche', 'ok', 'refusee' ou 'erreur'
  const [etatPosition, setEtatPosition] = useState('attente');

  // Le formulaire : chaque champ a son état, et le champ affiche cet état
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState(null);
  const [lieu, setLieu] = useState('');
  const [largeur, setLargeur] = useState('');

  // La largeur est facultative ; si elle est saisie, c'est un entier de 0 à 300 (cm), comme l'exige le serveur
  const largeurValide = largeur === '' || (/^\d+$/.test(largeur) && Number(largeur) <= 300);

  // Peut-on envoyer ? Un titre, une catégorie, une largeur valide, et la position n'est plus en recherche
  const complet = titre.trim() !== '' && categorie !== null && largeurValide && etatPosition !== 'recherche';

  // Où en est l'envoi : 'attente', 'envoi' ou 'erreur' ; et le message d'erreur
  const [etatEnvoi, setEtatEnvoi] = useState('attente');
  const [message, setMessage] = useState('');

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
    // base64 : la photo en texte, pour voyager dans le JSON
    const resultat = await appareil.current.takePictureAsync({ quality: 0.5, base64: true });
    setPhoto({ uri: resultat.uri, base64: resultat.base64 });
    relever();
  };

  // Envoyer la capture, par api.js. Réussi : retour à la grille.
  // Raté : un message, et le formulaire reste rempli pour réessayer.
  const envoyer = async () => {
    setEtatEnvoi('envoi');
    try {
      await envoyerCapture({ titre: titre.trim(), categorie, lieu: lieu.trim(), photo, position, largeur });
      router.back();
    } catch (erreur) {
      console.log('Envoi :', erreur.message);
      setMessage(erreur.message);
      setEtatEnvoi('erreur');
    }
  };

  // Effacer la photo et la position, et revenir à l'appareil photo.
  // Le formulaire, lui, reste rempli.
  const reprendre = () => {
    setPhoto(null);
    setPosition(null);
    setEtatPosition('attente');
    setPret(false);
  };

  // 1. Le téléphone n'a pas encore répondu : un écran vide, sans clignotement
  if (permission === null) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.ecran} />
      </>
    );
  }

  // 2. Pas (encore) d'autorisation : on explique AVANT de demander (écran « permission-screen »)
  if (!permission.granted) {
    return (
      <View style={[styles.ecran, styles.autorisation, { paddingTop: marges.top, paddingBottom: marges.bottom }]}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={styles.logoGrand}>Oooh.</Text>

        <View style={styles.explication}>
          <Text style={styles.titre}>Accès à l'appareil photo</Text>
          <Text style={styles.phrase}>
            Oooh a besoin de votre appareil photo pour capturer ce que vous repérez dans la rue. Les photos sont prises en direct uniquement.
          </Text>
          {permission.canAskAgain ? (
            // 2a. Le téléphone peut encore poser la question
            <Pressable onPress={demander} style={[styles.boutonPrincipal, styles.espaceHaut]}>
              <Text style={styles.texteBoutonPrincipal}>Continuer</Text>
            </Pressable>
          ) : (
            // 2b. Refusé pour de bon : seul l'utilisateur peut revenir en arrière, dans les réglages
            <>
              <Text style={styles.phrase}>Vous l'avez refusé : autorisez-le dans les réglages du téléphone.</Text>
              <Pressable onPress={() => Linking.openSettings()} style={[styles.boutonPrincipal, styles.espaceHaut]}>
                <Text style={styles.texteBoutonPrincipal}>Ouvrir les réglages</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    );
  }

  // 3. Autorisé, pas encore de photo : l'appareil photo plein écran (écran « camera-screen »)
  if (photo === null) {
    return (
      <View style={styles.appareil}>
        <Stack.Screen options={{ headerShown: false }} />
        <CameraView
          ref={appareil}
          style={StyleSheet.absoluteFill}
          facing="back"
          onCameraReady={() => setPret(true)}
        />
        {/* CameraView n'accepte pas d'enfants : le logo, « Explorer » et le déclencheur sont posés par-dessus */}
        <Text style={[styles.logo, { top: marges.top }]}>Oooh.</Text>
        <Pressable onPress={() => router.back()} style={styles.explorer}>
          <Text style={styles.texteEtiquette}>Explorer</Text>
        </Pressable>
        <Pressable
          onPress={prendre}
          disabled={!pret}
          style={[styles.declencheur, !pret && styles.inactif]}
          accessibilityLabel="Prendre la photo"
        />
      </View>
    );
  }

  // 4. La photo est prise : l'aperçu, la position et le formulaire (écran « new-capture-screen--form »)
  return (
    <ScrollView
      style={styles.ecran}
      contentContainerStyle={[styles.contenu, { paddingBottom: marges.bottom + espace.m }]}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      {/* La barre : le titre de l'écran, et « Reprendre » à la place du retour, comme « Retake » dans la maquette */}
      <Stack.Screen
        options={{
          // Explicite : Expo Router garde le « headerShown: false » de l'appareil photo, sinon la barre resterait cachée
          headerShown: true,
          title: 'Nouvelle capture',
          headerBackVisible: false,
          headerLeft: () => (
            <Pressable onPress={reprendre}>
              <Text style={styles.reprendre}>Reprendre</Text>
            </Pressable>
          ),
        }}
      />

      <Image source={photo} style={styles.apercu} />

      <View style={styles.position}>
        {etatPosition === 'recherche' && (
          <View style={styles.ligne}>
            <ActivityIndicator color={couleurs.accent} />
            <Text style={styles.message}>Recherche de la position...</Text>
          </View>
        )}
        {etatPosition === 'ok' && (
          <Text style={styles.message}>
            Latitude {position.lat.toFixed(5)} · Longitude {position.lng.toFixed(5)}
          </Text>
        )}
        {etatPosition === 'refusee' && (
          <>
            <Text style={styles.message}>Position non relevée : vous avez refusé l'accès à la position.</Text>
            <Pressable onPress={() => Linking.openSettings()}>
              <Text style={styles.lien}>Ouvrir les réglages</Text>
            </Pressable>
          </>
        )}
        {etatPosition === 'erreur' && (
          <>
            <Text style={styles.message}>Position introuvable : la localisation est-elle activée ?</Text>
            <Pressable onPress={relever}>
              <Text style={styles.lien}>Réessayer</Text>
            </Pressable>
          </>
        )}
      </View>

      <View style={styles.champ}>
        <Text style={styles.intitule}>Titre</Text>
        <TextInput
          value={titre}
          onChangeText={setTitre}
          placeholder="Ce que vous avez repéré"
          placeholderTextColor={couleurs.texteDoux}
          maxLength={200}
          style={styles.saisie}
        />
      </View>

      <View style={styles.champCategorie}>
        <Text style={styles.intitule}>Catégorie</Text>
        {/* Une seule ligne, qui défile : cinq étiquettes ne tiennent pas dans la largeur */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {Object.keys(categories).map(cle => (
            <Etiquette
              key={cle}
              texte={categories[cle].label}
              forme={categories[cle].forme}
              choisie={cle === categorie}
              onPress={() => setCategorie(cle)}
              marge={14}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.champ}>
        <Text style={styles.intitule}>Lieu (facultatif)</Text>
        <TextInput
          value={lieu}
          onChangeText={setLieu}
          placeholder="Rue Haute, Bruxelles"
          placeholderTextColor={couleurs.texteDoux}
          maxLength={200}
          style={styles.saisie}
        />
      </View>

      <View style={styles.champ}>
        <Text style={styles.intitule}>Largeur en cm, de 0 à 300 (facultatif)</Text>
        <TextInput
          value={largeur}
          onChangeText={setLargeur}
          placeholder="120"
          placeholderTextColor={couleurs.texteDoux}
          keyboardType="number-pad"
          maxLength={3}
          style={styles.saisie}
        />
        {!largeurValide && <Text style={styles.message}>La largeur doit être un entier de 0 à 300.</Text>}
      </View>

      {etatEnvoi === 'erreur' && (
        <Text style={styles.erreur}>La capture n'est pas partie : {message}</Text>
      )}

      {/* Désactivé pendant l'envoi : deux touchers ne font pas deux captures */}
      <Pressable
        onPress={envoyer}
        disabled={!complet || etatEnvoi === 'envoi'}
        style={[styles.boutonPrincipal, (!complet || etatEnvoi === 'envoi') && styles.inactif]}
      >
        {etatEnvoi === 'envoi'
          ? <ActivityIndicator color={couleurs.blanc} />
          : <Text style={styles.texteBoutonPrincipal}>Envoyer</Text>}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },

  // L'autorisation : le logo en haut, le texte et le bouton en bas
  autorisation: {
    justifyContent: 'space-between',
    paddingHorizontal: espace.page,
  },
  logoGrand: {
    color: couleurs.texte,
    fontFamily: polices.logo,
    fontSize: tailles.logoGrand,
    // Une hauteur de ligne plus petite que la police coupe le haut des lettres : on la garde égale à la taille
    lineHeight: tailles.logoGrand,
    letterSpacing: crenage.logoGrand,
  },
  explication: {
    gap: espace.m,
    paddingBottom: espace.page - espace.m,
  },
  titre: {
    color: couleurs.texte,
    fontFamily: polices.titre,
    fontSize: tailles.grand,
    lineHeight: tailles.grand,
    letterSpacing: crenage.titre,
  },
  phrase: {
    color: couleurs.texte,
    fontFamily: polices.texteGras,
    fontSize: tailles.texte,
    lineHeight: tailles.texte + 4,
    letterSpacing: crenage.phrase,
  },
  espaceHaut: {
    marginTop: espace.s,
  },

  // L'appareil photo : plein écran, logo en haut à gauche, « Explorer » et déclencheur en bas
  appareil: {
    flex: 1,
    backgroundColor: couleurs.texte,
  },
  logo: {
    position: 'absolute',
    left: espace.page,
    color: couleurs.texte,
    fontFamily: polices.logo,
    fontSize: tailles.logo,
    // Égale à la taille : une hauteur plus petite coupait le haut des lettres du logo
    lineHeight: tailles.logo,
    letterSpacing: crenage.logo,
  },
  explorer: {
    position: 'absolute',
    left: espace.m,
    bottom: 55,
    paddingVertical: 12,
    paddingHorizontal: espace.m,
    borderWidth: 1,
    borderColor: couleurs.texte,
    borderRadius: rayonEtiquette,
    backgroundColor: couleurs.surface,
  },
  texteEtiquette: {
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
  declencheur: {
    position: 'absolute',
    bottom: 42,
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: couleurs.blanc,
  },

  // Le formulaire
  contenu: {
    gap: espace.m,
    paddingTop: espace.m,
    paddingHorizontal: espace.page,
  },
  reprendre: {
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.champ,
    letterSpacing: crenage.lien,
    textDecorationLine: 'underline',
  },
  apercu: {
    width: '100%',
    height: 370,
  },
  position: {
    gap: espace.s,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espace.s,
  },
  message: {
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
  champ: {
    gap: 6,
  },
  champCategorie: {
    gap: espace.s,
  },
  intitule: {
    color: couleurs.texte,
    fontFamily: polices.texteGras,
    fontSize: tailles.petit,
    lineHeight: tailles.petit,
    letterSpacing: crenage.intitule,
  },
  saisie: {
    paddingTop: espace.s,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.texte,
    color: couleurs.texte,
    fontFamily: polices.texte,
    fontSize: tailles.champ,
  },
  categories: {
    flexGrow: 0,
  },
  erreur: {
    color: couleurs.texte,
    fontFamily: polices.texteGras,
    fontSize: tailles.texte,
    textAlign: 'center',
  },
  boutonPrincipal: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 100,
    backgroundColor: couleurs.accent,
  },
  texteBoutonPrincipal: {
    color: couleurs.blanc,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
  inactif: {
    opacity: 0.4,
  },
});
