import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface GradientButtonProps {
  label: string;
  onPress: () => void;
}

export function GradientButton({ label, onPress }: GradientButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: 'rgba(0,0,0,0.12)' }}
      style={({ pressed }) => [styles.button, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.text}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: s(2),
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: s(3),
    paddingHorizontal: s(4),
    borderRadius: s(2),
    alignItems: 'center',
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 21,
    fontFamily: 'Inter-SemiBold',
  },
});
