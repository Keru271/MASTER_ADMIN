export interface SidebarItem {
  id?: string;
  title: string;
  label: string;
  name?: string;
  href: string;
  path: string;
  icon?: string;
  children?: SidebarItem[];
  items?: SidebarItem[];
}

export const sidebarConfig: SidebarItem[] = [
  { id: 'dashboard', title: 'Dashboard', label: 'Dashboard', name: 'Dashboard', href: '/', path: '/', icon: 'dashboard' },
  { id: 'stores', title: 'Global Stores', label: 'Global Stores', name: 'Global Stores', href: '/stores', path: '/stores', icon: 'store' },
  { id: 'users', title: 'User Management', label: 'User Management', name: 'User Management', href: '/users', path: '/users', icon: 'users' },
  { id: 'queries', title: 'Appeals & Inquiries', label: 'Appeals & Inquiries', name: 'Appeals & Inquiries', href: '/queries', path: '/queries', icon: 'help-circle' },
  { id: 'analytics', title: 'Pipeline & Acquisition', label: 'Pipeline & Acquisition', name: 'Pipeline & Acquisition', href: '/analytics', path: '/analytics', icon: 'activity' },
  { id: 'ping', title: 'Ping Status', label: 'Ping Status', name: 'Ping Status', href: '/ping', path: '/ping', icon: 'activity' },
  { id: 'pricing', title: 'Pricing Tiers', label: 'Pricing Tiers', name: 'Pricing Tiers', href: '/pricing', path: '/pricing', icon: 'credit-card' },
  { id: 'templates', title: 'Marketplace Themes', label: 'Marketplace Themes', name: 'Marketplace Themes', href: '/templates', path: '/templates', icon: 'palette' },
  { id: 'deployments', title: 'Deployments Hub', label: 'Deployments Hub', name: 'Deployments Hub', href: '/deployments', path: '/deployments', icon: 'rocket' },
  { id: 'operations', title: 'Operations & Backups', label: 'Operations & Backups', name: 'Operations & Backups', href: '/operations', path: '/operations', icon: 'hard-drive' },
  { id: 'migrations', title: 'Tenant Migrations', label: 'Tenant Migrations', name: 'Tenant Migrations', href: '/migrations', path: '/migrations', icon: 'git-branch' },
  { id: 'b2b', title: 'B2B Wholesale', label: 'B2B Wholesale', name: 'B2B Wholesale', href: '/b2b', path: '/b2b', icon: 'building-2' },
  { id: 'notifications', title: 'Notifications', label: 'Notifications', name: 'Notifications', href: '/notifications', path: '/notifications', icon: 'bell' },
  { id: 'settings', title: 'System Settings', label: 'System Settings', name: 'System Settings', href: '/settings', path: '/settings', icon: 'settings' },
];

export const sidebarItems = sidebarConfig;
export const sidebarMenu = sidebarConfig;
export const navItems = sidebarConfig;

export default sidebarConfig;
