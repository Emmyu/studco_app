import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { theme } from '../theme';

const profileItems = [
  { icon: 'school', label: 'Institution', value: 'University of Lagos' },
  { icon: 'ribbon', label: 'Course', value: 'Computer Science' },
  { icon: 'shield-checkmark', label: 'Verification', value: 'Student ID pending' },
  { icon: 'wallet', label: 'Payments', value: 'Paystack setup required' },
] as const;

export function ProfileScreen() {
  return (
    <Screen>
      <Header
        eyebrow="Student profile"
        title="Ada Nwosu"
        subtitle="Build trust with verified academic details, interests, and community activity."
      />
      <Card>
        <View style={styles.avatarRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AN</Text>
          </View>
          <View style={styles.identity}>
            <Text style={styles.name}>Ada Nwosu</Text>
            <Text style={styles.handle}>@ada.codes - Lagos, Nigeria</Text>
          </View>
        </View>
      </Card>
      {profileItems.map((item) => (
        <Card key={item.label}>
          <View style={styles.row}>
            <Ionicons name={item.icon} size={22} color={theme.colors.teal} />
            <View style={styles.itemText}>
              <Text style={styles.label}>{item.label}</Text>
              <Text style={styles.value}>{item.value}</Text>
            </View>
          </View>
        </Card>
      ))}
      <AppButton label="Edit profile" icon="create" onPress={() => undefined} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 18,
    backgroundColor: theme.colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  identity: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: theme.colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  handle: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemText: {
    flex: 1,
    gap: 3,
  },
  label: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  value: {
    color: theme.colors.ink,
    fontSize: 15,
    fontWeight: '800',
  },
});
