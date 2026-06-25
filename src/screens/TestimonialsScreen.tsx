import React, { useEffect, useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { testimonialsService } from '../data/mockData';
import { Testimonial } from '../types';
import { HeaderBar } from '../components/HeaderBar';

export default function TestimonialsScreen() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    testimonialsService.listTestimonials().then(setTestimonials);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Testimonials" subtitle="Customer outcomes" />
      <FlatList
        data={testimonials}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={(event) => {
          const offset = event.nativeEvent.contentOffset.x;
          const width = event.nativeEvent.layoutMeasurement.width;
          setIndex(Math.round(offset / width));
        }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={colors.textInverse} />
            </View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{item.role} • {item.company}</Text>
            <Text style={styles.review}>“{item.review}”</Text>
            <Text style={styles.outcome}>{item.outcome}</Text>
            <View style={styles.stars}>
              {Array.from({ length: 5 }).map((_, star) => (
                <Ionicons
                  key={`${item.id}-${star}`}
                  name="star"
                  size={14}
                  color={colors.warning}
                  style={star < 4 ? styles.starIcon : undefined}
                />
              ))}
            </View>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        directionalLockEnabled
        decelerationRate="fast"
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
      <View style={styles.pagination}>
        {testimonials.map((item, idx) => (
          <View
            key={item.id}
            style={[styles.dot, idx === index && styles.dotActive]}
          />
        ))}
      </View>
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
    paddingHorizontal: s(4),
    paddingBottom: s(4),
  },
  card: {
    width: s(80),
    marginRight: s(3),
    backgroundColor: colors.card,
    borderRadius: s(4),
    padding: s(4),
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
  avatar: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(2),
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 19.2,
    fontFamily: 'Inter-Bold',
  },
  role: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  review: {
    marginTop: s(3),
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-SemiBold',
  },
  outcome: {
    marginTop: s(2),
    fontSize: 12,
    fontWeight: '500',
    color: colors.success,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  stars: {
    marginTop: s(3),
    flexDirection: 'row',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: s(4),
  },
  starIcon: {
    marginRight: s(1),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
    marginRight: s(1),
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
});
