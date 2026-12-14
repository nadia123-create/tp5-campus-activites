
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { activites } from '../../data/activites';
import { useLocalSearchParams } from 'expo-router';
export default function Activites() {
    const { categorie, disponibles } = useLocalSearchParams();

let resultat = activites;

if (categorie === 'atelier') {
  resultat = resultat.filter(
    (a) => a.categorie === 'atelier'
  );
}

if (disponibles === '1') {
  resultat = resultat.filter(
    (a) => a.Restantes > 0
  );
}
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des activités</Text>

      <FlatList
        data={resultat}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nom}>{item.nom}</Text>

            <Text>Capacité : {item.capacite}</Text>
            <Text>Inscrits : {item.inscris}</Text>
            <Text>Places restantes : {item.Restantes}</Text>

            <Text
              style={[
                styles.statut,
                item.Restantes === 0
                  ? styles.complet
                  : styles.disponible
              ]}
            >
              Statut : {item.Restantes === 0
                ? 'Complet'
                : 'Disponible'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#ffffff',
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    padding: 15,
    marginBottom: 12,
    backgroundColor: '#eeeeee',
    borderRadius: 10,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statut: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  complet: {
    color: 'red',
  },
  disponible: {
    color: 'green',
  },
});
