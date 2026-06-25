import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { ResourceItem } from '../types';

interface ResourceCardProps {
  item: ResourceItem;
  bookmarked: boolean;
  onPress: () => void;
  onToggleBookmark: () => void;
}

export function ResourceCard({ item, bookmarked, onPress, onToggleBookmark }: ResourceCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
        style={({ pressed }) => [StyleSheet.absoluteFillObject, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
      />
      <View style={styles.content} pointerEvents="none">
        <View style={styles.categoryRow}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.readTime}>{item.readTime}</Text>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
      </View>
      <Pressable
        onPress={onToggleBookmark}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
        style={({ pressed }) => [styles.bookmarkButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
      >
        <Ionicons name={bookmarked ? 'bookmark' : 'bookmark-outline'} size={18} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    marginBottom: s(3),
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: { elevation: 2 },
      default: {},
    }),
  },
  content: {
    paddingRight: s(6),
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    letterSpacing: 1.2,
    lineHeight: 13.2,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
  },
  readTime: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 13.2,
    fontFamily: 'Inter-Medium',
  },
  title: {
    marginTop: s(2),
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 18,
    fontFamily: 'Inter-Bold',
  },
  summary: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  bookmarkButton: {
    position: 'absolute',
    top: s(3),
    right: s(3),
    padding: s(1),
    borderRadius: s(2),
    backgroundColor: colors.primaryLight,
  },
});
