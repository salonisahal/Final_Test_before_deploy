# Final_test — Screens & Navigation

## How to run
cd /home/hewlett/projects/frontendX_backend_merged/frontend_runs/run_b170fcbe_20260625_065310/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Login | src/screens/LoginScreen.tsx | Mock authentication with stored session. |
| Home | src/screens/HomeScreen.tsx | KPI overview, recent activity, quick actions. |
| Dashboard | src/screens/DashboardScreen.tsx | Analytics metrics with filters and refresh. |
| Features | src/screens/FeaturesScreen.tsx | SaaS capabilities list. |
| FeatureDetail | src/screens/FeatureDetailScreen.tsx | Feature insights, benefits, workflows. |
| Pricing | src/screens/PricingScreen.tsx | Plan selection with monthly/yearly toggle. |
| Resources | src/screens/ResourcesScreen.tsx | Searchable knowledge center with bookmarks. |
| ResourceDetail | src/screens/ResourceDetailScreen.tsx | Resource content view. |
| Contact | src/screens/ContactScreen.tsx | Contact form with validation and submissions. |
| Profile | src/screens/ProfileScreen.tsx | User info, preferences, plan, activity. |
| Testimonials | src/screens/TestimonialsScreen.tsx | Swipeable customer testimonials. |
| Notifications | src/screens/NotificationsScreen.tsx | Read/unread notifications with swipe dismiss. |
| NotFound | src/screens/NotFoundScreen.tsx | Fallback screen. |

## Navigation map
- Login -> Tabs (sign in)
- Home -> Pricing (tap Upgrade plan)
- Home -> Dashboard/Features/Resources/Contact/Profile (tap quick actions)
- Features -> FeatureDetail (tap feature card)
- Resources -> ResourceDetail (tap resource card)
- Profile -> Notifications (tap Notification center)
- Profile -> Testimonials (tap Customer testimonials)
- Profile -> Login (tap Log out)

## Shared components
- src/components/ActionCard.tsx — quick action row card.
- src/components/EmptyState.tsx — reusable empty-state block.
- src/components/FilterTabs.tsx — segmented filter control.
- src/components/GradientButton.tsx — gradient CTA button.
- src/components/HeaderBar.tsx — screen header with optional back.
- src/components/LoadingState.tsx — loading indicator row.
- src/components/PlanCard.tsx — pricing plan card.
- src/components/ResourceCard.tsx — resource list card with bookmark.
- src/components/SectionTitle.tsx — section header label.
- src/components/StatCard.tsx — KPI metric card.

## Design tokens
primary, primaryDark, primaryLight, accent, background, surface, card, border, textPrimary, textSecondary, textDisabled, textInverse, success, warning, error, info, shadowColor.
