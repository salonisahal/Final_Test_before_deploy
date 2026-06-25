import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { ContactSubmission, NotificationItem, UserProfile } from '../types';
import { mockUser } from '../data/mockData';
import HomeScreen from '../screens/HomeScreen';
import FeaturesScreen from '../screens/FeaturesScreen';
import FeatureDetailScreen from '../screens/FeatureDetailScreen';
import DashboardScreen from '../screens/DashboardScreen';
import PricingScreen from '../screens/PricingScreen';
import ResourcesScreen from '../screens/ResourcesScreen';
import ResourceDetailScreen from '../screens/ResourceDetailScreen';
import ContactScreen from '../screens/ContactScreen';
import LoginScreen from '../screens/LoginScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TestimonialsScreen from '../screens/TestimonialsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import NotFoundScreen from '../screens/NotFoundScreen';

export type RootStackParamList = {
  Login: undefined;
  Tabs: undefined;
  FeatureDetail: { id: string };
  ResourceDetail: { id: string };
  Pricing: undefined;
  Contact: undefined;
  Testimonials: undefined;
  Notifications: undefined;
  NotFound: undefined;
};

export type TabParamList = {
  Home: undefined;
  Dashboard: undefined;
  Features: undefined;
  Resources: undefined;
  Profile: undefined;
};

export type Session = { email: string } | null;

type ThemeMode = 'light' | 'dark';

interface AppContextValue {
  session: Session;
  user: UserProfile | null;
  selectedPlanId: string;
  theme: ThemeMode;
  notificationsEnabled: boolean;
  bookmarks: string[];
  contactSubmissions: ContactSubmission[];
  notifications: NotificationItem[];
  signIn: (payload: { email: string }) => void;
  signOut: () => void;
  setSelectedPlanId: (id: string) => void;
  toggleBookmark: (id: string) => void;
  addContactSubmission: (payload: Omit<ContactSubmission, 'id' | 'createdAt'>) => void;
  updateProfile: (changes: Partial<UserProfile>) => void;
  setTheme: (mode: ThemeMode) => void;
  setNotificationsEnabled: (value: boolean) => void;
  clearAllData: () => void;
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  markAllRead: () => void;
  dismissNotification: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  session: 'finaltest.session',
  plan: 'finaltest.plan',
  theme: 'finaltest.theme',
  notificationsEnabled: 'finaltest.notifications.enabled',
  bookmarks: 'finaltest.bookmarks',
  contactSubmissions: 'finaltest.contact.submissions',
  notifications: 'finaltest.notifications',
  profile: 'finaltest.profile',
};

function AppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session>(null);
  const [user, setUser] = useState<UserProfile | null>(mockUser);
  const [selectedPlanId, setSelectedPlanIdState] = useState('professional');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [notificationsEnabled, setNotificationsEnabledState] = useState(true);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const load = async () => {
      const [storedSession, storedPlan, storedTheme, storedNotif, storedBookmarks, storedContacts, storedNotifications, storedProfile] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.session),
        AsyncStorage.getItem(STORAGE_KEYS.plan),
        AsyncStorage.getItem(STORAGE_KEYS.theme),
        AsyncStorage.getItem(STORAGE_KEYS.notificationsEnabled),
        AsyncStorage.getItem(STORAGE_KEYS.bookmarks),
        AsyncStorage.getItem(STORAGE_KEYS.contactSubmissions),
        AsyncStorage.getItem(STORAGE_KEYS.notifications),
        AsyncStorage.getItem(STORAGE_KEYS.profile),
      ]);
      if (storedSession) setSession(JSON.parse(storedSession));
      if (storedPlan) setSelectedPlanIdState(storedPlan);
      if (storedTheme) setThemeState(storedTheme as ThemeMode);
      if (storedNotif) setNotificationsEnabledState(storedNotif === 'true');
      if (storedBookmarks) setBookmarks(JSON.parse(storedBookmarks));
      if (storedContacts) setContactSubmissions(JSON.parse(storedContacts));
      if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
      if (storedProfile) setUser(JSON.parse(storedProfile));
      setHydrated(true);
    };
    load();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
  }, [hydrated, session]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.plan, selectedPlanId);
  }, [hydrated, selectedPlanId]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [hydrated, theme]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.notificationsEnabled, notificationsEnabled ? 'true' : 'false');
  }, [hydrated, notificationsEnabled]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }, [hydrated, bookmarks]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.contactSubmissions, JSON.stringify(contactSubmissions));
  }, [hydrated, contactSubmissions]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
  }, [hydrated, notifications]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(user));
  }, [hydrated, user]);

  const signIn = useCallback((payload: { email: string }) => {
    setSession({ email: payload.email });
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
  }, []);

  const setSelectedPlanId = useCallback((id: string) => {
    setSelectedPlanIdState(id);
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const addContactSubmission = useCallback((payload: Omit<ContactSubmission, 'id' | 'createdAt'>) => {
    setContactSubmissions((prev) => [
      {
        id: `submission-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...payload,
      },
      ...prev,
    ]);
  }, []);

  const updateProfile = useCallback((changes: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...(prev ?? mockUser),
      ...changes,
    }));
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const setNotificationsEnabled = useCallback((value: boolean) => {
    setNotificationsEnabledState(value);
  }, []);

  const clearAllData = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((key) => {
      AsyncStorage.removeItem(key);
    });
    setBookmarks([]);
    setContactSubmissions([]);
    setNotifications([]);
    setSelectedPlanIdState('professional');
    setThemeState('light');
    setNotificationsEnabledState(true);
    setUser(mockUser);
    setSession(null);
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((note) => ({ ...note, read: true })));
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((note) => note.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      session,
      user,
      selectedPlanId,
      theme,
      notificationsEnabled,
      bookmarks,
      contactSubmissions,
      notifications,
      signIn,
      signOut,
      setSelectedPlanId,
      toggleBookmark,
      addContactSubmission,
      updateProfile,
      setTheme,
      setNotificationsEnabled,
      clearAllData,
      setNotifications,
      markAllRead,
      dismissNotification,
    }),
    [
      session,
      user,
      selectedPlanId,
      theme,
      notificationsEnabled,
      bookmarks,
      contactSubmissions,
      notifications,
      signIn,
      signOut,
      setSelectedPlanId,
      toggleBookmark,
      addContactSubmission,
      updateProfile,
      setTheme,
      setNotificationsEnabled,
      clearAllData,
      setNotifications,
      markAllRead,
      dismissNotification,
    ]
  );

  if (!hydrated) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading session...</Text>
      </View>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.select({ ios: 83, android: 60, default: 60 }),
          paddingBottom: Platform.select({ ios: 28, android: 8, default: 8 }),
          paddingTop: s(2),
          ...Platform.select({ android: { elevation: 8 }, ios: {}, default: {} }),
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          fontFamily: 'Inter-Medium',
        },
        tabBarIcon: ({ color }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: 'home',
            Dashboard: 'analytics',
            Features: 'layers',
            Resources: 'book',
            Profile: 'person',
          };
          return <Ionicons name={iconMap[route.name]} size={20} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Features" component={FeaturesScreen} />
      <Tab.Screen name="Resources" component={ResourcesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function RootStack() {
  const { session } = useAppContext();
  return (
    <Stack.Navigator
      initialRouteName={session ? 'Tabs' : 'Login'}
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.surface,
          ...Platform.select({ android: { elevation: 4 }, ios: {}, default: {} }),
        },
        headerTitleStyle: {
          fontFamily: 'Inter-SemiBold',
          fontWeight: '600',
          fontSize: 17,
          color: colors.textPrimary,
        },
        headerTintColor: colors.primary,
        headerBackTitleVisible: false,
        headerShadowVisible: true,
      }}
    >
      {session ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="FeatureDetail" component={FeatureDetailScreen} options={{ title: 'Feature' }} />
          <Stack.Screen name="ResourceDetail" component={ResourceDetailScreen} options={{ title: 'Resource' }} />
          <Stack.Screen name="Pricing" component={PricingScreen} />
          <Stack.Screen name="Contact" component={ContactScreen} />
          <Stack.Screen name="Testimonials" component={TestimonialsScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="NotFound" component={NotFoundScreen} />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <AppProvider>
      <RootStack />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 19.6,
    fontFamily: 'Inter-SemiBold',
  },
});
