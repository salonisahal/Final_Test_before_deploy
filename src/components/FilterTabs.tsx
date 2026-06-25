import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface FilterTabsProps {
  options: string[];
  active: string;
  onChange: (value: string) => void;
}

export function FilterTabs({ options, active, onChange }: FilterTabsProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const selected = option === active;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [
              styles.tab,
              selected && styles.tabActive,
              pressed && Platform.OS === 'ios' && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.tabText, selected && styles.tabTextActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: s(1),
    borderRadius: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: s(2),
    borderRadius: s(2),
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  tabTextActive: {
    color: colors.textInverse,
  },
});
