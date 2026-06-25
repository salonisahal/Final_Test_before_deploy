import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface HeaderBarProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightAction?: { label: string; onPress: () => void };
}

export function HeaderBar({ title, subtitle, onBackPress, rightAction }: HeaderBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {onBackPress ? (
          <Pressable
            onPress={onBackPress}
            android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
            style={({ pressed }) => [styles.backButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
          >
            <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          </Pressable>
        ) : null}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {rightAction ? (
        <Pressable
          onPress={rightAction.onPress}
          android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
          style={({ pressed }) => [styles.rightAction, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        >
          <Text style={styles.rightActionText}>{rightAction.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: s(4),
    paddingBottom: s(3),
    paddingTop: s(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: s(2),
    padding: s(1),
    borderRadius: s(2),
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 26.4,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    marginTop: s(1),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  rightAction: {
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    backgroundColor: colors.primaryLight,
    borderRadius: s(2),
  },
  rightActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryDark,
    letterSpacing: 1.2,
    lineHeight: 14.4,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
});
