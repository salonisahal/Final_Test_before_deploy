import React, { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { resourcesService } from '../data/mockData';
import { ResourceItem } from '../types';
import { HeaderBar } from '../components/HeaderBar';
import { LoadingState } from '../components/LoadingState';

export default function ResourceDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ResourceDetail'>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ResourceDetail'>>();
  const [resource, setResource] = useState<ResourceItem | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    resourcesService.listResources().then((data) => {
      if (mounted) {
        setResource(data.find((item) => item.id === route.params.id));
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
      <HeaderBar title="Resource" onBackPress={() => navigation.goBack()} />
      {loading ? (
        <View style={styles.loadingWrap}>
          <LoadingState label="Loading content" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{resource?.title}</Text>
          <Text style={styles.meta}>{resource?.category} • {resource?.readTime}</Text>
          <Text style={styles.body}>{resource?.content}</Text>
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
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
  },
  meta: {
    marginTop: s(2),
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
  body: {
    marginTop: s(3),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  loadingWrap: {
    padding: s(4),
  },
});
