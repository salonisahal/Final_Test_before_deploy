export type MetricKey = 'customers' | 'revenue' | 'projects' | 'engagement' | 'uptime';

export interface Metric {
  key: MetricKey;
  label: string;
  value: number;
  unit?: string;
  trend: 'up' | 'down';
}

export interface Activity {
  id: string;
  title: string;
  timestamp: string;
  type: 'customer' | 'project' | 'billing' | 'report';
}

export interface Feature {
  id: string;
  title: string;
  summary: string;
  benefits: string[];
  stats: { label: string; value: string }[];
  workflows: string[];
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: number;
  unit?: string;
  change: number;
}

export interface Plan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  perks: string[];
}

export type ResourceCategory = 'Articles' | 'Tutorials' | 'FAQs' | 'Guides';

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  summary: string;
  readTime: string;
  content: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  outcome: string;
  rating: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  category: 'announcement' | 'account' | 'release' | 'reminder';
  createdAt: string;
  read: boolean;
}
