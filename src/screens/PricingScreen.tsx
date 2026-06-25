import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Plan } from '../types';
import { pricingService } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { FilterTabs } from '../components/FilterTabs';
import { PlanCard } from '../components/PlanCard';
import { HeaderBar } from '../components/HeaderBar';
import { useAppContext } from '../navigation';

const billingOptions = ['Monthly', 'Yearly'] as const;

export default function PricingScreen() {
  const { selectedPlanId, setSelectedPlanId } = useAppContext();
  const [billing, setBilling] = useState<(typeof billingOptions)[number]>('Monthly');
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    pricingService.listPlans().then(setPlans);
  }, []);

  const savings = billing === 'Yearly' ? 'Save 20% vs monthly' : 'Switch to yearly to save';

  const onSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    Alert.alert('Plan selected', 'Your subscription has been updated.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <HeaderBar title="Pricing" subtitle="Choose the right plan" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.toggleWrap}>
          <FilterTabs options={[...billingOptions]} active={billing} onChange={(value) => setBilling(value as typeof billing)} />
        </View>
        <Text style={styles.savings}>{savings}</Text>
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            billing={billing}
            selected={selectedPlanId === plan.id}
            onSelect={() => onSelectPlan(plan.id)}
          />
        ))}
      </ScrollView>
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
    paddingBottom: s(6),
  },
  toggleWrap: {
    marginBottom: s(3),
  },
  savings: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.success,
    letterSpacing: 0.2,
    lineHeight: 16.8,
    fontFamily: 'Inter-SemiBold',
    marginBottom: s(3),
  },
});
