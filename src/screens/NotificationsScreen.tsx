import React, { useEffect } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Swipeable } from 'react-native-gesture-handler';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { HeaderBar } from '../components/HeaderBar';
import { useAppContext } from '../navigation';
import { notificationsService } from '../data/mockData';

export default function NotificationsScreen() {
  const { notifications, setNotifications, markAllRead, dismissNotification } = useAppContext();

  useEffect(() => {
    if (!notifications.length) {
      notificationsService.listNotifications().then(setNotifications);
    }
  }, [notifications.length, setNotifications]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar
        title="Notifications"
        subtitle="Product and account updates"
        rightAction={{ label: 'Mark all', onPress: markAllRead }}
      />
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Swipeable
            renderRightActions={() => (
              <Pressable
                onPress={() => dismissNotification(item.id)}
                android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
                style={({ pressed }) => [styles.dismiss, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
              >
                <Text style={styles.dismissText}>Dismiss</Text>
              </Pressable>
            )}
          >
            <Pressable
              onPress={() => setNotifications((prev) => prev.map((note) => (note.id === item.id ? { ...note, read: true } : note)))}
              android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
              style={({ pressed }) => [styles.card, pressed && Platform.OS === 'ios' && { opacity: 0.8 }]}
            >
              <View style={[styles.indicator, item.read && styles.indicatorRead]} />
              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.body}>{item.body}</Text>
                <Text style={styles.time}>{item.createdAt}</Text>
              </View>
            </Pressable>
          </Swipeable>
        )}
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
  listContent: {
    padding: s(4),
    paddingBottom: s(6),
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(3),
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  indicator: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.primary,
    marginTop: s(1),
    marginRight: s(2),
  },
  indicatorRead: {
    backgroundColor: colors.border,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18.2,
    fontFamily: 'Inter-Bold',
  },
  body: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-Medium',
  },
  time: {
    marginTop: s(2),
    fontSize: 11,
    fontWeight: '500',
    color: colors.textDisabled,
    letterSpacing: 0.2,
    lineHeight: 15.4,
    fontFamily: 'Inter-Medium',
  },
  separator: {
    height: s(2),
  },
  dismiss: {
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    width: s(16),
    borderRadius: s(3),
    marginLeft: s(2),
  },
  dismissText: {
    color: colors.textInverse,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
  },
});
