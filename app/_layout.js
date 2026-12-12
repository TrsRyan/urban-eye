import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { couleurs, polices } from '../src/theme';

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

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: couleurs.fond },
        headerTintColor: couleurs.texte,
        headerTitleStyle: { fontFamily: polices.titre },
        headerShadowVisible: false,
        headerBackTitle: 'Captures',
      }}
    >
      {/* La grille a déjà son en-tête (EnTete) : pas de barre */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* L'écran de la nouvelle capture : son titre dans la barre */}
      <Stack.Screen name="nouvelle" options={{ title: 'Nouvelle capture' }} />
    </Stack>
  );
}
