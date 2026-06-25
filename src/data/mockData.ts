import {
  Activity,
  DashboardMetric,
  Feature,
  Metric,
  NotificationItem,
  Plan,
  ResourceItem,
  Testimonial,
  UserProfile,
} from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const initialMetrics: Metric[] = [
  { key: 'customers', label: 'Active Customers', value: 2480, trend: 'up' },
  { key: 'revenue', label: 'Revenue', value: 186, unit: 'K', trend: 'up' },
  { key: 'projects', label: 'Projects', value: 124, trend: 'up' },
  { key: 'engagement', label: 'Engagement', value: 92, unit: '%', trend: 'down' },
  { key: 'uptime', label: 'System Uptime', value: 99.9, unit: '%', trend: 'up' },
];

export const activities: Activity[] = [
  { id: 'act1', title: 'New customer Acme Corp joined.', timestamp: '2m ago', type: 'customer' },
  { id: 'act2', title: 'Automation workflow completed.', timestamp: '15m ago', type: 'project' },
  { id: 'act3', title: 'Enterprise subscription upgraded.', timestamp: '1h ago', type: 'billing' },
  { id: 'act4', title: 'Monthly report generated.', timestamp: '3h ago', type: 'report' },
];

export const features: Feature[] = [
  {
    id: 'feature-analytics',
    title: 'Analytics',
    summary: 'Track KPIs, retention, and growth in real time.',
    benefits: ['Unified dashboards', 'Custom KPIs', 'Team performance insights'],
    stats: [
      { label: 'Reports Generated', value: '1.2K' },
      { label: 'Avg. Uptime', value: '99.9%' },
    ],
    workflows: ['Connect data sources', 'Build dashboards', 'Share insights'],
  },
  {
    id: 'feature-automation',
    title: 'Automation',
    summary: 'Automate recurring workflows with smart triggers.',
    benefits: ['No-code builder', 'Multi-step approvals', 'Audit-ready logs'],
    stats: [
      { label: 'Hours Saved', value: '320+' },
      { label: 'Active Flows', value: '78' },
    ],
    workflows: ['Create triggers', 'Define conditions', 'Monitor outcomes'],
  },
  {
    id: 'feature-collaboration',
    title: 'Collaboration',
    summary: 'Keep teams aligned with shared workspaces.',
    benefits: ['Shared workspaces', 'Role-based access', 'Real-time updates'],
    stats: [
      { label: 'Teams Enabled', value: '145' },
      { label: 'Comments/Week', value: '8.4K' },
    ],
    workflows: ['Invite stakeholders', 'Assign owners', 'Review updates'],
  },
];

export const dashboardMetrics: Record<'Daily' | 'Weekly' | 'Monthly', DashboardMetric[]> = {
  Daily: [
    { id: 'rev', label: 'Revenue', value: 12, unit: 'K', change: 6 },
    { id: 'users', label: 'Active Users', value: 940, change: 4 },
    { id: 'progress', label: 'Project Progress', value: 72, unit: '%', change: 2 },
    { id: 'tasks', label: 'Completed Tasks', value: 64, change: 5 },
    { id: 'engage', label: 'Engagement', value: 88, unit: '%', change: -1 },
  ],
  Weekly: [
    { id: 'rev', label: 'Revenue', value: 76, unit: 'K', change: 8 },
    { id: 'users', label: 'Active Users', value: 5200, change: 3 },
    { id: 'progress', label: 'Project Progress', value: 68, unit: '%', change: 1 },
    { id: 'tasks', label: 'Completed Tasks', value: 412, change: 7 },
    { id: 'engage', label: 'Engagement', value: 84, unit: '%', change: 2 },
  ],
  Monthly: [
    { id: 'rev', label: 'Revenue', value: 302, unit: 'K', change: 12 },
    { id: 'users', label: 'Active Users', value: 21200, change: 9 },
    { id: 'progress', label: 'Project Progress', value: 74, unit: '%', change: 3 },
    { id: 'tasks', label: 'Completed Tasks', value: 1840, change: 6 },
    { id: 'engage', label: 'Engagement', value: 90, unit: '%', change: 4 },
  ],
};

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 19,
    yearly: 180,
    perks: ['Core analytics', 'Up to 3 projects', 'Email support'],
  },
  {
    id: 'professional',
    name: 'Professional',
    monthly: 49,
    yearly: 468,
    perks: ['Automation suite', 'Unlimited projects', 'Priority support'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: 99,
    yearly: 948,
    perks: ['Custom workflows', 'Dedicated success', 'Advanced security'],
  },
];

export const resources: ResourceItem[] = [
  {
    id: 'res1',
    title: 'Building a KPI dashboard in minutes',
    category: 'Tutorials',
    summary: 'Create a custom KPI board for leadership.',
    readTime: '6 min',
    content: 'Step-by-step guide to building KPI dashboards with widgets.',
  },
  {
    id: 'res2',
    title: 'Automation playbook for onboarding',
    category: 'Guides',
    summary: 'Standardize onboarding with reusable flows.',
    readTime: '8 min',
    content: 'Use triggers and approvals to accelerate onboarding.',
  },
  {
    id: 'res3',
    title: 'Top 10 engagement metrics',
    category: 'Articles',
    summary: 'Measure what matters for retention.',
    readTime: '5 min',
    content: 'Engagement metrics that correlate with growth.',
  },
  {
    id: 'res4',
    title: 'FAQs: Billing and subscriptions',
    category: 'FAQs',
    summary: 'Answers to common billing questions.',
    readTime: '4 min',
    content: 'Billing cycles, upgrades, and invoices explained.',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sophia Lane',
    company: 'Pulse.io',
    role: 'Operations Lead',
    review: 'The analytics suite gave us clarity across every team.',
    outcome: 'Improved quarterly planning accuracy by 35%.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Marcus Fields',
    company: 'BlueGrid',
    role: 'VP of Growth',
    review: 'Automation workflows replaced hours of manual reporting.',
    outcome: 'Saved 120+ hours per month.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Priya Desai',
    company: 'NovaStack',
    role: 'Product Manager',
    review: 'Collaboration spaces keep every stakeholder aligned.',
    outcome: 'Reduced project handoff delays by 22%.',
    rating: 5,
  },
];

export const notificationsSeed: NotificationItem[] = [
  {
    id: 'n1',
    title: 'New analytics widgets released',
    body: 'Explore flexible chart widgets for KPI tracking.',
    category: 'release',
    createdAt: 'Today',
    read: false,
  },
  {
    id: 'n2',
    title: 'Account review scheduled',
    body: 'Your success manager scheduled a review call.',
    category: 'account',
    createdAt: 'Yesterday',
    read: false,
  },
  {
    id: 'n3',
    title: 'Product announcement',
    body: 'Multi-team workspaces are now available.',
    category: 'announcement',
    createdAt: '2d ago',
    read: true,
  },
];

export const mockUser: UserProfile = {
  id: 'user-1',
  name: 'Alex Morgan',
  email: 'alex@finaltest.io',
  company: 'Final Test Labs',
  role: 'SaaS Admin',
};

class MetricsRepository {
  async fetchMetrics(): Promise<Metric[]> {
    await delay(500);
    const variance = Math.random() * 6 - 3;
    return initialMetrics.map((metric) => ({
      ...metric,
      value: Number((metric.value + variance).toFixed(1)),
    }));
  }
}

class FeaturesRepository {
  async fetchFeatures(): Promise<Feature[]> {
    await delay(400);
    return features;
  }

  async fetchFeature(id: string): Promise<Feature | undefined> {
    await delay(400);
    return features.find((feature) => feature.id === id);
  }
}

class DashboardRepository {
  async fetchDashboard(filter: 'Daily' | 'Weekly' | 'Monthly'): Promise<DashboardMetric[]> {
    await delay(600);
    return dashboardMetrics[filter];
  }
}

class PricingRepository {
  async fetchPlans(): Promise<Plan[]> {
    await delay(350);
    return plans;
  }
}

class ActivitiesRepository {
  async fetchActivities(): Promise<Activity[]> {
    await delay(350);
    return activities;
  }
}

class ResourcesRepository {
  async fetchResources(): Promise<ResourceItem[]> {
    await delay(500);
    return resources;
  }
}

class TestimonialsRepository {
  async fetchTestimonials(): Promise<Testimonial[]> {
    await delay(450);
    return testimonials;
  }
}

class NotificationsRepository {
  async fetchNotifications(): Promise<NotificationItem[]> {
    await delay(500);
    return notificationsSeed;
  }
}

const metricsRepository = new MetricsRepository();
const featuresRepository = new FeaturesRepository();
const dashboardRepository = new DashboardRepository();
const pricingRepository = new PricingRepository();
const activitiesRepository = new ActivitiesRepository();
const resourcesRepository = new ResourcesRepository();
const testimonialsRepository = new TestimonialsRepository();
const notificationsRepository = new NotificationsRepository();

export const metricsService = {
  async getMetrics(): Promise<Metric[]> {
    return metricsRepository.fetchMetrics();
  },
};

export const featureService = {
  async listFeatures(): Promise<Feature[]> {
    return featuresRepository.fetchFeatures();
  },
  async getFeature(id: string): Promise<Feature | undefined> {
    return featuresRepository.fetchFeature(id);
  },
};

export const dashboardService = {
  async getDashboard(filter: 'Daily' | 'Weekly' | 'Monthly'): Promise<DashboardMetric[]> {
    return dashboardRepository.fetchDashboard(filter);
  },
};

export const pricingService = {
  async listPlans(): Promise<Plan[]> {
    return pricingRepository.fetchPlans();
  },
};

export const activitiesService = {
  async listActivities(): Promise<Activity[]> {
    return activitiesRepository.fetchActivities();
  },
};

export const resourcesService = {
  async listResources(): Promise<ResourceItem[]> {
    return resourcesRepository.fetchResources();
  },
};

export const testimonialsService = {
  async listTestimonials(): Promise<Testimonial[]> {
    return testimonialsRepository.fetchTestimonials();
  },
};

export const notificationsService = {
  async listNotifications(): Promise<NotificationItem[]> {
    return notificationsRepository.fetchNotifications();
  },
};
