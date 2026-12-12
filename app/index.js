import { useCallback, useState } from 'react';
import { Link, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { lireCaptures } from '../src/api';
import { couleurs, espace, polices, tailles } from '../src/theme';
import Carte from '../src/components/Carte';
import EnTete from '../src/components/EnTete';
import Filtres from '../src/components/Filtres';

export default function Grille() {
  // La catégorie choisie dans la barre des filtres : 'tout' au départ
  const [filtre, setFiltre] = useState('tout');
  const [captures, setCaptures] = useState([]);
  // 'chargement', 'erreur' ou 'pret'
  const [etat, setEtat] = useState('chargement');

  // Demander les captures au serveur, par api.js.
  // Sans roue : au retour sur la grille, elle reste affichée pendant qu'on demande la liste à jour.
  const charger = async () => {
    try {
      setCaptures(await lireCaptures());
      setEtat('pret');
    } catch (erreur) {
      console.log('Erreur :', erreur.message);
      setEtat('erreur');
    }
  };

  // Réessayer après une erreur : la roue, puis la demande
  const reessayer = () => {
    setEtat('chargement');
    charger();
  };

  // Bonus : tirer la grille vers le bas pour la recharger
  const [rafraichit, setRafraichit] = useState(false);
  const rafraichir = async () => {
    setRafraichit(true);
    try {
      setCaptures(await lireCaptures());
    } catch (erreur) {
      console.log('Erreur :', erreur.message);
    }
    setRafraichit(false);
  };

  // Chaque fois que la grille revient à l'écran : à l'ouverture,
  // et au retour de « Nouvelle capture ». useEffect ne le ferait qu'une fois.
  useFocusEffect(
    useCallback(() => {
      charger();
    }, [])
  );

  // Les captures à afficher : toutes, ou celles de la catégorie choisie
  const visibles = filtre === 'tout'
    ? captures
    : captures.filter(capture => capture.categorie === filtre);

  // Deux colonnes, une carte sur deux dans chacune : la première à gauche, la deuxième à droite...
  const gauche = visibles.filter((_, i) => i % 2 === 0);
  const droite = visibles.filter((_, i) => i % 2 === 1);

  if (etat === 'chargement') {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color={couleurs.accent} />
        <Text style={styles.message}>Chargement des captures...</Text>
      </View>
    );
  }

  if (etat === 'erreur') {
    return (
      <View style={styles.centre}>
        <Text style={styles.message}>Impossible de charger les captures.</Text>
        <Pressable style={styles.bouton} onPress={reessayer}>
          <Text style={styles.texteBouton}>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.ecran}>
        <ScrollView
          contentContainerStyle={styles.contenu}
          refreshControl={<RefreshControl refreshing={rafraichit} onRefresh={rafraichir} />}
        >
          <EnTete />
          <Filtres actif={filtre} onChoisir={setFiltre} />
          {visibles.length === 0 ? (
            <Text style={styles.message}>Aucune capture dans cette catégorie.</Text>
          ) : (
            <View style={styles.colonnes}>
              <View style={styles.colonne}>
                {gauche.map(capture => <Carte key={capture.id} capture={capture} />)}
              </View>
              <View style={styles.colonne}>
                {droite.map(capture => <Carte key={capture.id} capture={capture} />)}
              </View>
            </View>
          )}
        </ScrollView>
        {/* Le bouton « + » : il flotte au-dessus de la grille et mène à /nouvelle */}
        <Link href="/nouvelle" asChild>
          <Pressable style={styles.plus} accessibilityLabel="Nouvelle capture">
            <Text style={styles.textePlus}>+</Text>
          </Pressable>
        </Link>
        <StatusBar style="dark" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  contenu: {
    paddingHorizontal: espace.page,
    paddingBottom: espace.l * 3,
  },
  colonnes: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: espace.colonne,
  },
  colonne: {
    flex: 1,
    gap: espace.m,
  },
  centre: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: espace.m,
    padding: espace.m,
    backgroundColor: couleurs.fond,
  },
  message: {
    color: couleurs.texteDoux,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
    textAlign: 'center',
  },
  bouton: {
    paddingVertical: 15,
    paddingHorizontal: espace.l,
    borderRadius: 100,
    backgroundColor: couleurs.accent,
  },
  texteBouton: {
    color: couleurs.blanc,
    fontFamily: polices.texte,
    fontSize: tailles.texte,
  },
  plus: {
    position: 'absolute',
    right: espace.page,
    bottom: espace.l,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.accent,
  },
  textePlus: {
    color: couleurs.blanc,
    fontFamily: polices.texte,
    fontSize: tailles.grand,
    lineHeight: tailles.grand + 4,
  },
});
