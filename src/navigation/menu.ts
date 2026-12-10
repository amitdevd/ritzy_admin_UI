import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export interface MenuItem {
  label: string;
  href: string;
}

export interface MenuSection {
  label: string;
  icon: IconName;
  href?: string;
  items?: MenuItem[];
}

export const MENU: MenuSection[] = [
  { label: 'Dashboard', icon: 'grid-outline', href: '/dashboard' },
  {
    label: 'User Management',
    icon: 'people-outline',
    items: [
      { label: 'Customer', href: '/users/customers' },
      { label: 'Driver', href: '/users/drivers' },
      { label: 'Chauffeur / Rider', href: '/users/chauffeurs' },
      { label: 'Bike Rider', href: '/users/bike-riders' },
    ],
  },
  {
    label: 'Ride Management',
    icon: 'car-sport-outline',
    items: [
      { label: 'Heat Map', href: '/rides/heat-map' },
      { label: 'DP Booking', href: '/rides/bookings' },
      { label: 'Bike Ride Booking', href: '/rides/bike-bookings' },
      { label: 'Create Booking', href: '/rides/create-booking' },
      { label: 'Coupons', href: '/rides/coupons' },
      { label: 'Push Notification Shoot', href: '/rides/push-notifications' },
    ],
  },
  {
    label: 'Notification & SOS',
    icon: 'notifications-outline',
    items: [
      { label: 'SOS (Safety & Incidents)', href: '/alerts/sos' },
      { label: 'Notification', href: '/alerts/notifications' },
    ],
  },
  {
    label: 'Finance Management',
    icon: 'wallet-outline',
    items: [
      { label: 'Revenue', href: '/finance/revenue' },
      { label: 'Payout', href: '/finance/payout' },
      { label: 'Commission', href: '/finance/commission' },
      { label: 'Fare & Surge Pricing', href: '/finance/fare' },
    ],
  },
  {
    label: 'Company Management',
    icon: 'business-outline',
    items: [
      { label: 'Sub Admin Mgmt', href: '/company/sub-admins' },
      { label: 'Penalty', href: '/company/penalty' },
      { label: 'Leaderboard', href: '/company/leaderboard' },
      { label: 'Reward Coins', href: '/company/reward-coins' },
      { label: 'Service', href: '/company/services' },
      { label: 'Operational Area', href: '/company/operational-area' },
      { label: 'Promotional Banner', href: '/company/banners' },
      { label: 'Support Ticket', href: '/company/support' },
      { label: 'Rating and Review', href: '/company/ratings' },
      { label: 'Policy (CMS)', href: '/company/cms' },
      { label: 'Home Page Settings', href: '/company/home-settings' },
      { label: 'Account Settings', href: '/company/account' },
    ],
  },
];

export function findTitle(pathname: string): { title: string } {
  for (const s of MENU) {
    if (s.href === pathname) return { title: s.label };
    for (const i of s.items ?? []) if (i.href === pathname) return { title: i.label };
  }
  return { title: 'Admin Panel' };
}
