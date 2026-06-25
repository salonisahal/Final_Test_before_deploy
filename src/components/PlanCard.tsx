import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { Plan } from '../types';

interface PlanCardProps {
  plan: Plan;
  billing: 'Monthly' | 'Yearly';
  selected: boolean;
  onSelect: () => void;
}

export function PlanCard({ plan, billing, selected, onSelect }: PlanCardProps) {
  const price = billing === 'Monthly' ? plan.monthly : plan.yearly;
  return (
    <Pressable
      onPress={onSelect}
      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
      style={({ pressed }) => [styles.card, selected && styles.cardSelected, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{plan.name}</Text>
        {selected ? <Ionicons name="checkmark-circle" size={20} color={colors.success} /> : null}
      </View>
      <Text style={styles.price}>${price}</Text>
      <Text style={styles.billing}>{billing === 'Monthly' ? 'per month' : 'per year'}</Text>
      {plan.perks.map((perk) => (
        <Text key={perk} style={styles.perk}>• {perk}</Text>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    marginBottom: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  cardSelected: {
    borderColor: colors.primary,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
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
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 19.2,
    fontFamily: 'Inter-Bold',
  },
  price: {
    marginTop: s(2),
    fontSize: 26,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: -0.5,
    lineHeight: 31.2,
    fontFamily: 'Inter-Bold',
  },
  billing: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
    marginBottom: s(2),
  },
  perk: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
    marginBottom: s(1),
  },
});
