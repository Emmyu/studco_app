import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { theme } from '../theme';

export function AiAssistantScreen() {
  return (
    <Screen>
      <Header
        eyebrow="AI study support"
        title="Ask StudCO"
        subtitle="Get explanations, study plans, resource recommendations, and project brainstorming help."
      />
      <Card>
        <View style={styles.promptHeader}>
          <Ionicons name="sparkles" size={22} color={theme.colors.gold} />
          <Text style={styles.promptTitle}>Try a prompt</Text>
        </View>
        <Text style={styles.prompt}>Explain photosynthesis like I am preparing for a 100-level biology exam.</Text>
      </Card>
      <View style={styles.inputWrap}>
        <TextInput
          multiline
          placeholder="Ask an academic question..."
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />
        <AppButton label="Send question" icon="send" onPress={() => undefined} />
      </View>
      <Card>
        <Text style={styles.noteTitle}>Launch note</Text>
        <Text style={styles.note}>
          The production assistant should connect to a secure backend endpoint so API keys stay off the mobile app.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  promptTitle: {
    color: theme.colors.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  prompt: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  inputWrap: {
    gap: 12,
  },
  input: {
    minHeight: 126,
    borderRadius: theme.radius.sm,
    borderColor: theme.colors.border,
    borderWidth: 1,
    backgroundColor: theme.colors.surface,
    padding: 16,
    color: theme.colors.ink,
    fontSize: 15,
    textAlignVertical: 'top',
  },
  noteTitle: {
    color: theme.colors.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  note: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
});
