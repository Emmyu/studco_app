import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { RootStackParamList } from '../../App';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  return (
    <LinearGradient colors={['#F7FAFC', '#ECFDF5', '#EFF6FF']} style={styles.screen}>
      <View style={styles.logoMark}>
        <Text style={styles.logoText}>S</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.kicker}>StudCO</Text>
        <Text style={styles.title}>Your campus community, study desk, and support network.</Text>
        <Text style={styles.subtitle}>
          Connect with Nigerian students, share resources, build study groups, and get AI-powered academic help.
        </Text>
      </View>
      <View style={styles.actions}>
        <AppButton label="Create student account" icon="person-add" onPress={() => navigation.replace('Main')} />
        <AppButton label="Preview app" icon="arrow-forward" variant="secondary" onPress={() => navigation.replace('Main')} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 54,
    justifyContent: 'space-between',
  },
  logoMark: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: theme.colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
  },
  copy: {
    gap: 14,
  },
  kicker: {
    color: theme.colors.gold,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  title: {
    color: theme.colors.ink,
    fontSize: 38,
    lineHeight: 44,
    fontWeight: '900',
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 17,
    lineHeight: 26,
  },
  actions: {
    gap: 12,
  },
});
