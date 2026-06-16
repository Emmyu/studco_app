import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { theme } from '../theme';

type AppButtonProps = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
};

export function AppButton({ label, icon, onPress, variant = 'primary', style }: AppButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, isPrimary ? styles.primary : styles.secondary, style]}
    >
      {icon ? <Ionicons name={icon} size={18} color={isPrimary ? '#FFFFFF' : theme.colors.teal} /> : null}
      <Text style={[styles.label, isPrimary ? styles.primaryText : styles.secondaryText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: theme.radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 18,
  },
  primary: {
    backgroundColor: theme.colors.teal,
  },
  secondary: {
    backgroundColor: '#E6FFFA',
    borderColor: '#99F6E4',
    borderWidth: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: '800',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: theme.colors.tealDark,
  },
});
