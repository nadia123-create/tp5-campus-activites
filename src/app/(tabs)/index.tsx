import { View, Text, Button, StyleSheet } from 'react-native';
import { activites } from '../../data/activites';
import { useRouter } from 'expo-router';

export default function Accueil() {
  const nombreActivites = activites.length;

  const nombreActivitesComplete = activites.filter(
    (a) => a.Restantes === 0
  ).length;

  const nombrePlacesRestantes = activites.reduce(
    (total, a) => total + a.Restantes,
    0
  );

  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text>Les activités : {nombreActivites}</Text>
      <Text>Places restantes : {nombrePlacesRestantes}</Text>
      <Text>Activités complètes : {nombreActivitesComplete}</Text>

      <Button
        title="Toutes les activités"
        onPress={() => router.push('/activites')}
      />

      <Button
        title="Ateliers disponibles"
        onPress={() =>
          router.push('/activites?categorie=atelier&disponibles=1')
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 15,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'blue',
  },
});