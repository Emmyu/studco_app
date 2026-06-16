import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { groups } from '../data';
import { theme } from '../theme';

export function GroupsScreen() {
  return (
    <Screen>
      <Header
        eyebrow="Collaboration"
        title="Study groups"
        subtitle="Create groups around courses, projects, schools, or exam goals."
      />
      <View style={styles.actions}>
        <AppButton label="Create group" icon="add-circle" onPress={() => undefined} style={styles.action} />
        <AppButton label="Events" icon="calendar" variant="secondary" onPress={() => undefined} style={styles.action} />
      </View>
      {groups.map((group) => (
        <Card key={group.name}>
          <Text style={styles.name}>{group.name}</Text>
          <Text style={styles.next}>{group.next}</Text>
          <View style={styles.footer}>
            <Text style={styles.members}>{group.members} members</Text>
            <Text style={styles.join}>Join</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  action: {
    flex: 1,
  },
  name: {
    color: theme.colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  next: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  members: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  join: {
    color: theme.colors.teal,
    fontSize: 14,
    fontWeight: '900',
  },
});
