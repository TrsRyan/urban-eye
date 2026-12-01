// Urban Eye : la position du téléphone.
// Même idée qu'api.js : l'écran ne sait pas COMMENT on obtient la position,
// il appelle lirePosition() et reçoit { lat, lng }.
import * as Location from 'expo-location';

// Rend { lat, lng }, ou null si l'utilisateur refuse l'accès à la position.
// Une panne (localisation coupée, pas de signal) lève une erreur : l'écran la rattrape.
export const lirePosition = async () => {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) {
    return null;
  }
  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  return {
    lat: position.coords.latitude,
    lng: position.coords.longitude,
  };
};
