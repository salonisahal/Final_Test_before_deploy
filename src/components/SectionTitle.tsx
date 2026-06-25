import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface SectionTitleProps {
  title: string;
  actionLabel?: string;
}

export function SectionTitle({ title, actionLabel }: SectionTitleProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel ? <Text style={styles.action}>{actionLabel}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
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
  action: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 1.2,
    lineHeight: 13.2,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
});
