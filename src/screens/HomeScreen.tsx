import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { feedItems } from '../data';
import { theme } from '../theme';

export function HomeScreen() {
  return (
    <Screen>
      <Header
        eyebrow="Campus pulse"
        title="Good evening, Ada"
        subtitle="Join discussions, find study partners, and keep up with useful resources from your academic circle."
      />
      <View style={styles.quickRow}>
        <AppButton label="Post" icon="create" onPress={() => undefined} style={styles.quickButton} />
        <AppButton label="Fundraise" icon="heart" variant="secondary" onPress={() => undefined} style={styles.quickButton} />
      </View>
      <Card>
        <View style={styles.statRow}>
          <Stat icon="people" label="Connections" value="128" color={theme.colors.blue} />
          <Stat icon="book" label="Resources" value="34" color={theme.colors.green} />
          <Stat icon="calendar" label="Sessions" value="6" color={theme.colors.coral} />
        </View>
      </Card>
      {feedItems.map((item) => (
        <Card key={item.title}>
          <Text style={styles.tag}>{item.tag}</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.body}>{item.body}</Text>
          <Text style={styles.meta}>{item.author} - {item.school}</Text>
        </Card>
      ))}
    </Screen>
  );
}

function Stat({ icon, label, value, color }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string; color: string }) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  quickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickButton: {
    flex: 1,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    width: '31%',
    gap: 4,
  },
  statValue: {
    color: theme.colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  tag: {
    color: theme.colors.teal,
    fontSize: 12,
    fontWeight: '900',
  },
  cardTitle: {
    color: theme.colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  body: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  meta: {
    color: theme.colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
});
