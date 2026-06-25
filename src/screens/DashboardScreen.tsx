import React, { useEffect, useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { dashboardService } from '../data/mockData';
import { DashboardMetric } from '../types';
import { FilterTabs } from '../components/FilterTabs';
import { LoadingState } from '../components/LoadingState';

const filters = ['Daily', 'Weekly', 'Monthly'] as const;

export default function DashboardScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Weekly');
  const [metrics, setMetrics] = useState<DashboardMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboard = async (currentFilter: typeof filter) => {
    setLoading(true);
    const data = await dashboardService.getDashboard(currentFilter);
    setMetrics(data);
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard(filter);
  }, [filter]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboard(filter);
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Pressable
          onPress={onRefresh}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          style={({ pressed }) => [styles.refresh, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Ionicons name="refresh" size={18} color={colors.primary} />
        </Pressable>
      </View>
      <View style={styles.filterWrap}>
        <FilterTabs options={[...filters]} active={filter} onChange={(value) => setFilter(value as typeof filter)} />
      </View>
      {loading ? (
        <View style={styles.loadingWrap}>
          <LoadingState label="Loading dashboard" />
        </View>
      ) : (
        <FlatList
          data={metrics}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const progressValue = Math.min(100, Math.abs(item.value));
            return (
              <View style={styles.metricCard}>
                <View style={styles.metricHeader}>
                  <Text style={styles.metricLabel}>{item.label}</Text>
                  <Text style={styles.metricChange}>{item.change}%</Text>
                </View>
                <Text style={styles.metricValue}>
                  {item.value}
                  {item.unit ? item.unit : ''}
                </Text>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${progressValue}%` }]} />
                </View>
              </View>
            );
          }}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={Platform.OS === 'android'}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      )}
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
    paddingHorizontal: s(4),
    paddingTop: s(3),
    paddingBottom: s(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 26.4,
    fontFamily: 'Inter-Bold',
  },
  refresh: {
    padding: s(2),
    borderRadius: s(2),
    backgroundColor: colors.surface,
  },
  filterWrap: {
    paddingHorizontal: s(4),
    paddingBottom: s(3),
  },
  listContent: {
    paddingHorizontal: s(4),
    paddingBottom: s(6),
  },
  metricCard: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-SemiBold',
  },
  metricChange: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.success,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  metricValue: {
    marginTop: s(2),
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 28.8,
    fontFamily: 'Inter-Bold',
  },
  progressTrack: {
    marginTop: s(2),
    height: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
  progressFill: {
    height: '100%',
    borderRadius: s(2),
    backgroundColor: colors.primary,
  },
  separator: {
    height: s(3),
  },
  loadingWrap: {
    padding: s(4),
  },
});
