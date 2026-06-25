import React, { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { featureService } from '../data/mockData';
import { Feature } from '../types';
import { HeaderBar } from '../components/HeaderBar';
import { LoadingState } from '../components/LoadingState';

export default function FeatureDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'FeatureDetail'>>();
  const route = useRoute<RouteProp<RootStackParamList, 'FeatureDetail'>>();
  const [feature, setFeature] = useState<Feature | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    featureService.getFeature(route.params.id).then((data) => {
      if (mounted) {
        setFeature(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [route.params.id]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Feature details" onBackPress={() => navigation.goBack()} />
      {loading ? (
        <View style={styles.loadingWrap}>
          <LoadingState label="Loading feature" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{feature?.title}</Text>
          <Text style={styles.summary}>{feature?.summary}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Business benefits</Text>
            {feature?.benefits.map((benefit) => (
              <Text key={benefit} style={styles.bullet}>• {benefit}</Text>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Usage stats</Text>
            {feature?.stats.map((stat) => (
              <View key={stat.label} style={styles.statRow}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Example workflows</Text>
            {feature?.workflows.map((workflow) => (
              <Text key={workflow} style={styles.bullet}>• {workflow}</Text>
            ))}
          </View>
        </ScrollView>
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
  content: {
    padding: s(4),
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 26.4,
    fontFamily: 'Inter-Bold',
  },
  summary: {
    marginTop: s(2),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  section: {
    marginTop: s(4),
    backgroundColor: colors.surface,
    padding: s(3),
    borderRadius: s(3),
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 16.8,
    fontFamily: 'Inter-Bold',
    marginBottom: s(2),
  },
  bullet: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
    marginBottom: s(1),
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: s(2),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  statValue: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Bold',
  },
  loadingWrap: {
    padding: s(4),
  },
});
