
import { Tabs, TabList, TabTrigger, TabSlot } from 'expo-router/ui';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot />

      <TabList style={styles.tabList}>
        <TabTrigger name="index" href="/" asChild>
          <Pressable style={styles.button}>
            <Text>Accueil</Text>
          </Pressable>
        </TabTrigger>

        <TabTrigger name="activites" href="/activites" asChild>
          <Pressable style={styles.button}>
            <Text>Activités</Text>
          </Pressable>
        </TabTrigger>

        <TabTrigger name="infos" href="/infos" asChild>
          <Pressable style={styles.button}>
            <Text>Infos</Text>
          </Pressable>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: '#eeeeee',
  },
  button: {
    padding: 10,
  },
});
