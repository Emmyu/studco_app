import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { resources } from '../data';
import { theme } from '../theme';

export function ResourcesScreen() {
  return (
    <Screen>
      <Header
        eyebrow="Knowledge sharing"
        title="Resources"
        subtitle="Discover notes, templates, past questions, and study guides shared by verified students."
      />
      <AppButton label="Upload resource" icon="cloud-upload" onPress={() => undefined} />
      {resources.map((resource) => (
        <Card key={resource.title}>
          <View style={styles.row}>
            <View style={styles.fileIcon}>
              <Ionicons name="document-text" size={24} color={theme.colors.teal} />
            </View>
            <View style={styles.info}>
              <Text style={styles.title}>{resource.title}</Text>
              <Text style={styles.meta}>{resource.course} - {resource.type} - {resource.downloads} downloads</Text>
            </View>
            <Ionicons name="download-outline" size={22} color={theme.colors.muted} />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  fileIcon: {
    width: 46,
    height: 46,
    borderRadius: theme.radius.sm,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: theme.colors.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
});
