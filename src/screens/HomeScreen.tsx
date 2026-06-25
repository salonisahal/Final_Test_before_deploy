import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { activitiesService, metricsService } from '../data/mockData';
import { Activity, Metric } from '../types';
import { ActionCard } from '../components/ActionCard';
import { SectionTitle } from '../components/SectionTitle';
import { StatCard } from '../components/StatCard';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from '../navigation';

export default function HomeScreen() {
  const navigation = useNavigation<CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Home'>,
    NativeStackNavigationProp<RootStackParamList>
  >>();
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [displayValues, setDisplayValues] = useState<Record<string, number>>({});
  const animatedValues = useRef<Record<string, Animated.Value>>({});

  useEffect(() => {
    let mounted = true;
    const loadMetrics = async () => {
      const data = await metricsService.getMetrics();
      if (mounted) {
        setMetrics(data);
      }
    };
    const loadActivities = async () => {
      const data = await activitiesService.listActivities();
      if (mounted) {
        setActivities(data);
      }
    };
    loadMetrics();
    loadActivities();
    const interval = setInterval(loadMetrics, 6000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const listeners: string[] = [];
    metrics.forEach((metric) => {
      if (!animatedValues.current[metric.key]) {
        animatedValues.current[metric.key] = new Animated.Value(0);
      }
      const animatedValue = animatedValues.current[metric.key];
      const id = animatedValue.addListener(({ value }) => {
        setDisplayValues((prev) => ({ ...prev, [metric.key]: Number(value.toFixed(1)) }));
      });
      listeners.push(id);
      Animated.timing(animatedValue, {
        toValue: metric.value,
        duration: 700,
        useNativeDriver: false,
      }).start();
    });
    return () => {
      metrics.forEach((metric, index) => {
        const animatedValue = animatedValues.current[metric.key];
        if (animatedValue && listeners[index]) {
          animatedValue.removeListener(listeners[index]);
        }
      });
    };
  }, [metrics]);

  const metricsWithDisplay = useMemo(
    () =>
      metrics.map((metric) => ({
        ...metric,
        value: displayValues[metric.key] ?? metric.value,
      })),
    [metrics, displayValues]
  );

  const quickActions = [
    { label: 'Dashboard', icon: 'analytics', screen: 'Dashboard' },
    { label: 'Features', icon: 'layers', screen: 'Features' },
    { label: 'Resources', icon: 'book', screen: 'Resources' },
    { label: 'Contact', icon: 'chatbubbles', screen: 'Contact' },
    { label: 'Profile', icon: 'person', screen: 'Profile' },
  ] as const;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityRow}>
            <View style={styles.activityIcon}>
              <Ionicons name="flash" size={16} color={colors.textInverse} />
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityTime}>{item.timestamp}</Text>
            </View>
          </View>
        )}
        ListHeaderComponent={
          <View>
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              <Text style={styles.heroTitle}>Welcome back, Alex</Text>
              <Text style={styles.heroSubtitle}>Here is your SaaS overview today.</Text>
              <Pressable
                onPress={() => navigation.navigate('Pricing')}
                android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
                style={({ pressed }) => [styles.heroButton, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
              >
                <Text style={styles.heroButtonText}>Upgrade plan</Text>
              </Pressable>
            </LinearGradient>

            <View style={styles.section}>
              <SectionTitle title="Business metrics" actionLabel="Live" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                directionalLockEnabled
                decelerationRate="fast"
                contentContainerStyle={styles.metricsRow}
              >
                {metricsWithDisplay.map((metric) => (
                  <StatCard key={metric.key} metric={metric} />
                ))}
              </ScrollView>
            </View>

            <View style={styles.section}>
              <SectionTitle title="Quick actions" />
              {quickActions.map((action) => (
                <ActionCard
                  key={action.label}
                  label={action.label}
                  icon={action.icon}
                  onPress={() => navigation.navigate(action.screen)}
                />
              ))}
            </View>

            <View style={styles.section}>
              <SectionTitle title="Recent activity" />
            </View>
          </View>
        }
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  listContent: {
    paddingBottom: s(6),
  },
  hero: {
    margin: s(4),
    borderRadius: s(4),
    padding: s(4),
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textInverse,
    letterSpacing: -0.5,
    lineHeight: 26.4,
    fontFamily: 'Inter-Bold',
  },
  heroSubtitle: {
    marginTop: s(2),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  heroButton: {
    marginTop: s(3),
    alignSelf: 'flex-start',
    paddingVertical: s(2),
    paddingHorizontal: s(3),
    borderRadius: s(2),
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  heroButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 1.2,
    lineHeight: 14.4,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
  section: {
    paddingHorizontal: s(4),
    marginBottom: s(4),
  },
  metricsRow: {
    paddingTop: s(3),
    paddingBottom: s(1),
    paddingRight: s(4),
  },
  activityRow: {
    paddingHorizontal: s(4),
    paddingVertical: s(3),
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityIcon: {
    width: s(6),
    height: s(6),
    borderRadius: s(3),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: s(3),
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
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
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
});
