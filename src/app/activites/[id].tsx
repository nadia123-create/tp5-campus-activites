
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text>Activité introuvable</Text>
        <Button
          title="Retour"
          onPress={() => router.replace('/(tabs)/activites')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.nom}</Text>

      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>

      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscris}</Text>
      <Text>Places restantes : {activite.Restantes}</Text>

      <Text style={styles.statut}>
        Statut : {activite.Restantes === 0 ? 'Complet' : 'Disponible'}
      </Text>

      <Button
        title="Retour"
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/(tabs)/activites');
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statut: {
    fontWeight: 'bold',
  },
});
