import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { Metric } from '../types';

interface StatCardProps {
  metric: Metric;
}

export function StatCard({ metric }: StatCardProps) {
  const isUp = metric.trend === 'up';
  const enterAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    enterAnim.setValue(0);
    Animated.timing(enterAnim, {
      toValue: 1,
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [enterAnim, metric.value]);

  const translateY = enterAnim.interpolate({ inputRange: [0, 1], outputRange: [s(2), 0] });
  const scale = enterAnim.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });

  return (
    <Animated.View style={[styles.card, { opacity: enterAnim, transform: [{ translateY }, { scale }] }]}>
      <View style={styles.header}>
        <Text style={styles.label}>{metric.label}</Text>
        <View style={[styles.trendBadge, { backgroundColor: isUp ? colors.success : colors.error }]}
          >
          <Ionicons name={isUp ? 'trending-up' : 'trending-down'} size={14} color={colors.textInverse} />
        </View>
      </View>
      <Text style={styles.value}>
        {metric.value}
        {metric.unit ? metric.unit : ''}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    marginRight: s(3),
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  value: {
    marginTop: s(2),
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 26.4,
    fontFamily: 'Inter-Bold',
  },
  trendBadge: {
    width: s(5),
    height: s(5),
    borderRadius: s(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
