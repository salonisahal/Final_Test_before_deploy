import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { resourcesService } from '../data/mockData';
import { ResourceCategory, ResourceItem } from '../types';
import { HeaderBar } from '../components/HeaderBar';
import { FilterTabs } from '../components/FilterTabs';
import { ResourceCard } from '../components/ResourceCard';
import { EmptyState } from '../components/EmptyState';
import { useAppContext } from '../navigation';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from '../navigation';

const categories: (ResourceCategory | 'All')[] = ['All', 'Articles', 'Tutorials', 'FAQs', 'Guides'];

export default function ResourcesScreen() {
  const navigation = useNavigation<CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Resources'>,
    NativeStackNavigationProp<RootStackParamList>
  >>();
  const { bookmarks, toggleBookmark } = useAppContext();
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof categories)[number]>('All');

  useEffect(() => {
    resourcesService.listResources().then(setResources);
  }, []);

  const filtered = useMemo(() => {
    return resources.filter((item) => {
      const matchCategory = category === 'All' || item.category === category;
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [resources, search, category]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Resources" subtitle="Knowledge center" />
      <View style={styles.searchWrap}>
        <TextInput
          placeholder="Search resources"
          placeholderTextColor={colors.textDisabled}
          value={search}
          onChangeText={setSearch}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          underlineColorAndroid="transparent"
          selectionColor={colors.primary}
        />
      </View>
      <View style={styles.filterWrap}>
        <FilterTabs options={[...categories]} active={category} onChange={(value) => setCategory(value as typeof category)} />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ResourceCard
            item={item}
            bookmarked={bookmarks.includes(item.id)}
            onPress={() => navigation.navigate('ResourceDetail', { id: item.id })}
            onToggleBookmark={() => toggleBookmark(item.id)}
          />
        )}
        ListEmptyComponent={<EmptyState title="No resources" message="Try a different category or search term." />}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  searchWrap: {
    paddingHorizontal: s(4),
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: s(2),
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    fontSize: 13,
    fontWeight: '500',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Medium',
  },
  filterWrap: {
    paddingHorizontal: s(4),
    paddingVertical: s(3),
  },
  listContent: {
    paddingHorizontal: s(4),
    paddingBottom: s(6),
  },
  separator: {
    height: s(2),
  },
});
