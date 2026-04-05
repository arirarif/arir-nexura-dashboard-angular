import { IsActiveMatchOptions } from '@angular/router';

export type NavigationItem = {
  id: string;
  label: string;
  description?: string;
  route?: string;
  icon?: string;
  iconBg?: string;
  iconColor?: string;
  badge?: string;
  children?: NavigationItem[];
  disabled?: boolean;
  expanded?: boolean;
  activeOptions?: { exact: boolean } | IsActiveMatchOptions;
};

export const NAVIGATION: NavigationItem[] = [
  {
    id: 'dashboards',
    label: 'Overview',
    description: 'Key metrics at a glance',
    children: [
      {
        id: 'dashboards/project',
        label: 'Workspace',
        icon: 'folder-kanban',
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-300',
        route: '/admin/dashboards/project',
      },
      {
        id: 'dashboards/analytics',
        label: 'Insights',
        icon: 'chart-area',
        iconBg: 'bg-sky-500/20',
        iconColor: 'text-sky-300',
        route: '/admin/dashboards/analytics',
      },
      {
        id: 'dashboards/finance',
        label: 'Revenue',
        icon: 'chart-candlestick',
        iconBg: 'bg-emerald-500/20',
        iconColor: 'text-emerald-300',
        route: '/admin/dashboards/finance',
      },
    ],
  },
  {
    id: 'general',
    label: 'Workspace',
    description: 'Your core tools',
    children: [
      {
        id: 'general/academy',
        label: 'Learning Hub',
        icon: 'graduation-cap',
        iconBg: 'bg-amber-500/20',
        iconColor: 'text-amber-300',
        route: '/admin/academy',
        activeOptions: { exact: false },
      },
      {
        id: 'general/contacts',
        label: 'People',
        icon: 'contact-round',
        iconBg: 'bg-pink-500/20',
        iconColor: 'text-pink-300',
        route: '/admin/contacts',
      },
      {
        id: 'general/file-manager',
        label: 'Media Vault',
        icon: 'folder-tree',
        iconBg: 'bg-orange-500/20',
        iconColor: 'text-orange-300',
        route: '/admin/file-manager',
      },
      {
        id: 'general/help-center',
        label: 'Support',
        icon: 'life-buoy',
        iconBg: 'bg-cyan-500/20',
        iconColor: 'text-cyan-300',
        route: '/admin/help-center',
      },
      {
        id: 'general/notes',
        label: 'Notebooks',
        icon: 'notebook-pen',
        iconBg: 'bg-lime-500/20',
        iconColor: 'text-lime-300',
        route: '/admin/notes',
      },
      {
        id: 'general/tasks',
        label: 'My Tasks',
        icon: 'list-todo',
        iconBg: 'bg-indigo-500/20',
        iconColor: 'text-indigo-300',
        badge: '10',
        route: '/admin/tasks',
        activeOptions: { exact: false },
      },
    ],
  },
  {
    id: 'extras',
    label: 'System',
    description: 'Configuration & access',
    children: [
      {
        id: 'extras/settings',
        label: 'Preferences',
        icon: 'settings',
        iconBg: 'bg-slate-500/20',
        iconColor: 'text-slate-300',
        route: '/admin/settings',
        activeOptions: { exact: false },
      },
      {
        id: 'extras/notifications',
        label: 'Activity Feed',
        icon: 'bell',
        iconBg: 'bg-yellow-500/20',
        iconColor: 'text-yellow-300',
        route: '/admin/notifications',
        activeOptions: { exact: false },
      },
      {
        id: 'extras/error',
        label: 'Error Page',
        icon: 'circle-x',
        iconBg: 'bg-rose-500/20',
        iconColor: 'text-rose-300',
        route: 'error/404',
      },
      {
        id: 'extras/sign-in',
        label: 'Sign In',
        icon: 'log-in',
        iconBg: 'bg-teal-500/20',
        iconColor: 'text-teal-300',
        route: '/auth/sign-in',
      },
      {
        id: 'extras/sign-up',
        label: 'Sign Up',
        icon: 'log-out',
        iconBg: 'bg-teal-500/20',
        iconColor: 'text-teal-300',
        route: '/auth/sign-up',
      },
      {
        id: 'extras/forgot-password',
        label: 'Forgot Password',
        icon: 'rectangle-ellipsis',
        iconBg: 'bg-slate-500/20',
        iconColor: 'text-slate-300',
        route: '/auth/forgot-password',
      },
      {
        id: 'extras/reset-password',
        label: 'Reset Password',
        icon: 'rotate-ccw-key',
        iconBg: 'bg-slate-500/20',
        iconColor: 'text-slate-300',
        route: '/auth/reset-password',
      },
      {
        id: 'extras/coming-soon',
        label: 'Coming Soon',
        icon: 'traffic-cone',
        iconBg: 'bg-orange-500/20',
        iconColor: 'text-orange-300',
        route: '/coming-soon',
      },
    ],
  },
  {
    id: 'documentation',
    label: 'Developer',
    description: 'Docs & resources',
    children: [
      {
        id: 'documentation/changelog',
        label: 'Changelog',
        icon: 'logs',
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-300',
        route: 'documentation/changelog',
      },
      {
        id: 'documentation/getting-started/installation',
        label: 'Installation',
        icon: 'download',
        iconBg: 'bg-sky-500/20',
        iconColor: 'text-sky-300',
        route: 'documentation/getting-started/installation',
      },
      {
        id: 'documentation/getting-started/development',
        label: 'Development',
        icon: 'code',
        iconBg: 'bg-emerald-500/20',
        iconColor: 'text-emerald-300',
        route: 'documentation/getting-started/development',
      },
      {
        id: 'documentation/getting-started/building',
        label: 'Building',
        icon: 'blocks',
        iconBg: 'bg-amber-500/20',
        iconColor: 'text-amber-300',
        route: 'documentation/getting-started/building',
      },
    ],
  },
];
