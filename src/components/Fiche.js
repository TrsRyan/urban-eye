import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { categories, couleurs, espace, polices, tailles } from '../theme';
import Etiquette from './Etiquette';

// La fiche d'une capture, comme l'écran « detail-screen » de la maquette :
// la grande photo, le titre souligné, puis les étiquettes (catégorie, date, lieu, largeur, auteur).
const Fiche = ({ capture }) => {
  const categorie = categories[capture.categorie];

  return (
    <ScrollView style={styles.ecran} contentContainerStyle={styles.contenu}>
      <Image source={capture.photo} style={styles.photo} />

      <View style={styles.corps}>
        <Text style={styles.titre}>{capture.titre}</Text>

        <View style={styles.etiquettes}>
          <Etiquette texte={categorie?.label ?? capture.categorie} forme={categorie?.forme} remplie />
          <Etiquette texte={capture.date} remplie />
          <Etiquette texte={capture.lieu} remplie />
          {capture.largeur !== null && capture.largeur !== undefined && (
            <Etiquette texte={`Largeur : ${capture.largeur} cm`} remplie />
          )}
          <Etiquette texte={`Par ${capture.auteur}`} remplie />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    backgroundColor: couleurs.fond,
  },
  contenu: {
    paddingBottom: espace.page,
  },
  photo: {
    width: '100%',
    height: 520,
  },
  corps: {
    gap: 12,
    paddingTop: espace.page,
    paddingHorizontal: espace.page,
  },
  titre: {
    color: couleurs.texte,
    fontFamily: polices.titre,
    fontSize: tailles.grand,
    textDecorationLine: 'underline',
  },
  etiquettes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 6,
    // 4 px de séparation puis 12 px d'écart, comme dans la maquette
    marginTop: 16,
  },
});

export default Fiche;
