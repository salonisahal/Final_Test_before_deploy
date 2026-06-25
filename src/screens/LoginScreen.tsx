import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { useAppContext } from '../navigation';

const mockCredentials = {
  email: 'demo@finaltest.io',
  password: 'SaaS1234',
};

export default function LoginScreen() {
  const { signIn } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      setError('Enter email and password.');
      return;
    }
    if (email !== mockCredentials.email || password !== mockCredentials.password) {
      setError('Invalid credentials.');
      return;
    }
    setError('');
    signIn({ email });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.title}>Final Test</Text>
        <Text style={styles.subtitle}>Sign in to your SaaS workspace</Text>
      </LinearGradient>
      <View style={styles.form}>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TextInput
          placeholder="Email"
          placeholderTextColor={colors.textDisabled}
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          underlineColorAndroid="transparent"
          selectionColor={colors.primary}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={colors.textDisabled}
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          underlineColorAndroid="transparent"
          selectionColor={colors.primary}
          secureTextEntry
        />
        <Pressable
          onPress={handleLogin}
          android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
          style={({ pressed }) => [styles.button, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>
        <View style={styles.actions}>
          <Pressable
            onPress={() => setError('Password reset coming soon.')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.link, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.linkText}>Forgot password</Text>
          </Pressable>
          <Pressable
            onPress={() => setError('Google sign-in placeholder.')}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.link, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.linkText}>Google Sign-In</Text>
          </Pressable>
        </View>
        <Text style={styles.hint}>Use demo@finaltest.io / SaaS1234</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  header: {
    padding: s(5),
    borderBottomLeftRadius: s(4),
    borderBottomRightRadius: s(4),
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textInverse,
    letterSpacing: -0.5,
    lineHeight: 28.8,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    marginTop: s(2),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  form: {
    padding: s(4),
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: s(2),
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
    marginTop: s(2),
  },
  button: {
    marginTop: s(4),
    backgroundColor: colors.primary,
    paddingVertical: s(3),
    borderRadius: s(2),
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 19.6,
    fontFamily: 'Inter-SemiBold',
  },
  actions: {
    marginTop: s(3),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  link: {
    paddingVertical: s(1),
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  hint: {
    marginTop: s(3),
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 15.4,
    fontFamily: 'Inter-Medium',
  },
  error: {
    backgroundColor: colors.error,
    color: colors.textInverse,
    padding: s(2),
    borderRadius: s(2),
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
});
