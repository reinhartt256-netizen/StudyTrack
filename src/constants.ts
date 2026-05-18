import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
];

export const FEATURES = [
  {
    title: 'Real-time Tracking',
    description: 'Monitor academic progress, assignments, and activities as they happen.',
    icon: 'Activity',
  },
  {
    title: 'Centralized Dashboard',
    description: 'All your academic data in one unified, easy-to-use interface.',
    icon: 'LayoutDashboard',
  },
  {
    title: 'Digital Attendance',
    description: 'Seamless digital check-ins for students and automated reporting for institutions.',
    icon: 'CheckCircle',
  },
  {
    title: 'Smart Notifications',
    description: 'Never miss a deadline with automated alerts for tasks and schedules.',
    icon: 'Bell',
  },
  {
    title: 'Advanced Analytics',
    description: 'Deep insights into academic performance for better decision making.',
    icon: 'BarChart3',
  },
  {
    title: 'Secure Cloud Access',
    description: 'Access your data securely from anywhere, on any device.',
    icon: 'Cloud',
  },
];
