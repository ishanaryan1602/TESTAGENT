import {
  Cloud,
  Cpu,
  Database,
  LayoutGrid,
  Palette,
  Shield,
  Shapes,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

// The menus below are placeholders: the shop has no such pages yet, so the links go nowhere.
const picture = (name: string, width: number, height: number): string =>
  `https://picsum.photos/seed/testagent-nav-${name}/${width}/${height}`;

export const solutionsBanners: (NavItem & { image: string })[] = [
  {
    title: 'Icons',
    description: 'An open-source icon library for developers',
    href: '#',
    icon: Sparkles,
    image: picture('icons', 800, 300),
  },
  {
    title: 'Themes',
    description: 'Customizable themes, styles and appearance presets',
    href: '#',
    icon: Palette,
    image: picture('themes', 800, 300),
  },
];

export const solutionsLinks: Omit<NavItem, 'icon'>[] = [
  { title: 'Retail', description: 'Online store tools for growing shops', href: '#' },
  { title: 'Software', description: 'Development tools for software teams', href: '#' },
  { title: 'Finance', description: 'Secure tools for finance-based web apps', href: '#' },
  { title: 'Healthcare', description: 'Infrastructure built for medical tech', href: '#' },
];

export const platformGroups: NavGroup[] = [
  {
    label: 'Core Services',
    items: [
      {
        title: 'Hosting',
        description: 'Global infrastructure for your scalable web apps',
        href: '#',
        icon: Cloud,
      },
      {
        title: 'Auth',
        description: 'Secure sign-in and role-based user access',
        href: '#',
        icon: Shield,
      },
      {
        title: 'Database',
        description: 'Reliable, scalable storage for application data',
        href: '#',
        icon: Database,
      },
    ],
  },
  {
    label: 'Design System',
    items: [
      {
        title: 'Components',
        description: 'Reusable components for consistent interfaces',
        href: '#',
        icon: LayoutGrid,
      },
      {
        title: 'Tokens',
        description: 'Design tokens that keep branding consistent',
        href: '#',
        icon: Cpu,
      },
      {
        title: 'Icons',
        description: 'Icons used across the whole interface',
        href: '#',
        icon: Shapes,
      },
    ],
  },
];

export const platformPanel = {
  title: 'Explore New Components',
  image: picture('platform', 600, 400),
};
