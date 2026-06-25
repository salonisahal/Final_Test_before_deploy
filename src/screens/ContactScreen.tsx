import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { HeaderBar } from '../components/HeaderBar';
import { useAppContext } from '../navigation';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  company: z.string().min(1, 'Company is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormValues = z.infer<typeof schema>;

export default function ContactScreen() {
  const { addContactSubmission } = useAppContext();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setStatus('loading');
    await new Promise((resolve) => setTimeout(resolve, 900));
    const success = Math.random() > 0.2;
    if (success) {
      addContactSubmission(values);
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Contact" subtitle="Reach the SaaS team" />
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.content}>
          {status === 'success' ? <Text style={styles.success}>Inquiry sent successfully.</Text> : null}
          {status === 'error' ? <Text style={styles.error}>Failed to send. Try again.</Text> : null}

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Name"
                placeholderTextColor={colors.textDisabled}
                value={value}
                onChangeText={onChange}
                style={styles.input}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
              />
            )}
          />
          {errors.name ? <Text style={styles.errorText}>{errors.name.message}</Text> : null}

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Email"
                placeholderTextColor={colors.textDisabled}
                value={value}
                onChangeText={onChange}
                style={styles.input}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
              />
            )}
          />
          {errors.email ? <Text style={styles.errorText}>{errors.email.message}</Text> : null}

          <Controller
            control={control}
            name="company"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Company"
                placeholderTextColor={colors.textDisabled}
                value={value}
                onChangeText={onChange}
                style={styles.input}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
              />
            )}
          />
          {errors.company ? <Text style={styles.errorText}>{errors.company.message}</Text> : null}

          <Controller
            control={control}
            name="message"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Message"
                placeholderTextColor={colors.textDisabled}
                value={value}
                onChangeText={onChange}
                style={[styles.input, styles.messageInput]}
                autoCapitalize="sentences"
                autoCorrect={false}
                returnKeyType="done"
                underlineColorAndroid="transparent"
                selectionColor={colors.primary}
                multiline
              />
            )}
          />
          {errors.message ? <Text style={styles.errorText}>{errors.message.message}</Text> : null}

          <Pressable
            onPress={handleSubmit(onSubmit)}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.submit, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.submitText}>{status === 'loading' ? 'Sending...' : 'Send inquiry'}</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              reset();
              setStatus('idle');
            }}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.reset, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.resetText}>Reset form</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  keyboard: {
    flex: 1,
  },
  content: {
    padding: s(4),
    paddingBottom: s(6),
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
  messageInput: {
    minHeight: s(20),
    textAlignVertical: 'top',
  },
  submit: {
    marginTop: s(4),
    backgroundColor: colors.primary,
    paddingVertical: s(3),
    borderRadius: s(2),
    alignItems: 'center',
  },
  submitText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 19.6,
    fontFamily: 'Inter-SemiBold',
  },
  reset: {
    marginTop: s(2),
    paddingVertical: s(2),
    alignItems: 'center',
  },
  resetText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  errorText: {
    color: colors.error,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.2,
    lineHeight: 15.4,
    fontFamily: 'Inter-Medium',
    marginTop: s(1),
  },
  success: {
    backgroundColor: colors.success,
    color: colors.textInverse,
    padding: s(2),
    borderRadius: s(2),
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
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
    marginTop: s(2),
  },
});
