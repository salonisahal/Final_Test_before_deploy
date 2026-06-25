import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { HeaderBar } from '../components/HeaderBar';
import { useAppContext } from '../navigation';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    user,
    updateProfile,
    selectedPlanId,
    theme,
    setTheme,
    notificationsEnabled,
    setNotificationsEnabled,
    contactSubmissions,
    clearAllData,
    signOut,
  } = useAppContext();
  const [name, setName] = useState(user?.name ?? '');
  const [company, setCompany] = useState(user?.company ?? '');

  const saveProfile = () => {
    updateProfile({ name, company });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <HeaderBar title="Profile" subtitle="Manage your workspace" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color={colors.textInverse} />
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.plan}>Plan: {selectedPlanId}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Edit profile</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Name"
            placeholderTextColor={colors.textDisabled}
            style={styles.input}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            underlineColorAndroid="transparent"
            selectionColor={colors.primary}
          />
          <TextInput
            value={company}
            onChangeText={setCompany}
            placeholder="Company"
            placeholderTextColor={colors.textDisabled}
            style={styles.input}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            underlineColorAndroid="transparent"
            selectionColor={colors.primary}
          />
          <Pressable
            onPress={saveProfile}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.saveButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.saveText}>Save profile</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Dark theme</Text>
            <Switch
              value={theme === 'dark'}
              onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
              trackColor={{ true: colors.primary, false: colors.border }}
              thumbColor={colors.surface}
            />
          </View>
          <View style={styles.preferenceRow}>
            <Text style={styles.preferenceLabel}>Notifications</Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ true: colors.primary, false: colors.border }}
              thumbColor={colors.surface}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          {contactSubmissions.slice(0, 2).map((submission) => (
            <View key={submission.id} style={styles.activityRow}>
              <Text style={styles.activityText}>{submission.message}</Text>
              <Text style={styles.activityTime}>{new Date(submission.createdAt).toLocaleDateString()}</Text>
            </View>
          ))}
          {contactSubmissions.length === 0 ? (
            <Text style={styles.activityEmpty}>No recent submissions yet.</Text>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Pressable
            onPress={() => navigation.navigate('Notifications')}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.secondaryButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.secondaryText}>Notification center</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Testimonials')}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.secondaryButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.secondaryText}>Customer testimonials</Text>
          </Pressable>
          <Pressable
            onPress={clearAllData}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.secondaryButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.secondaryText}>Clear stored data</Text>
          </Pressable>
          <Pressable
            onPress={signOut}
            android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [styles.logoutButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Text style={styles.logoutText}>Log out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  content: {
    padding: s(4),
    paddingBottom: s(6),
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(4),
    alignItems: 'center',
    marginBottom: s(4),
  },
  avatar: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(2),
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 21.6,
    fontFamily: 'Inter-Bold',
  },
  email: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  plan: {
    marginTop: s(2),
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  section: {
    marginBottom: s(4),
    backgroundColor: colors.surface,
    borderRadius: s(3),
    padding: s(3),
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 16.8,
    fontFamily: 'Inter-Bold',
    marginBottom: s(2),
  },
  input: {
    backgroundColor: colors.background,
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
  saveButton: {
    marginTop: s(3),
    backgroundColor: colors.primary,
    paddingVertical: s(2),
    borderRadius: s(2),
    alignItems: 'center',
  },
  saveText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-SemiBold',
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: s(2),
  },
  preferenceLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  activityRow: {
    paddingVertical: s(2),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  activityText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  activityTime: {
    marginTop: s(1),
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 15.4,
    fontFamily: 'Inter-Medium',
  },
  activityEmpty: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  secondaryButton: {
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    marginBottom: s(2),
  },
  secondaryText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryDark,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  logoutButton: {
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.error,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
});
