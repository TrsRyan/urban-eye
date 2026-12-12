import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

// L'écran de démarrage reste affiché tant que les polices ne sont pas chargées :
// pas de premier écran dans la police du téléphone, puis un saut vers la nôtre.
SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const [chargees, erreur] = useFonts({
    Tondu: require('../assets/fonts/Tondu_Beta.ttf'),
    ArialRounded: require('../assets/fonts/arial-rounded-mt-bold.ttf'),
    ArialNarrow: require('../assets/fonts/arial-narrow.ttf'),
  });

  // Une police qui échoue ne bloque pas l'application : le téléphone prend la sienne
  const prete = chargees || erreur;

  useEffect(() => {
    if (prete) {
      SplashScreen.hideAsync();
    }
  }, [prete]);

  if (!prete) {
    return null;
  }

  // Pas de barre de navigation du système : comme dans la maquette, chaque écran dessine
  // son propre haut (logo, bouton retour rond sur la photo). Le titre de chaque écran est dans l'écran.
  return <Stack screenOptions={{ headerShown: false }} />;
}
