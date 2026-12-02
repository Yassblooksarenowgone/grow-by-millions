export interface HeaderNavItem {
  id: string;
  label: string;
  href: string;
  pendingDestination: string;
}

export interface HeaderConfig {
  backgroundColor: string;
  brand: {
    name: string;
    logoUrl: string | null;
    logoAlt: string;
    homeHref: string;
  };
  navigation: HeaderNavItem[];
  cta: {
    label: string;
    href: string;
    pendingDestination: string;
    formId: string | null;
    contactEmail: string;
  };
}

export const HEADER_CONFIG: HeaderConfig = {
  backgroundColor: '#F7BC76',
  brand: {
    name: 'Grow by Millions',
    logoUrl: null,
    logoAlt: 'Grow by Millions',
    homeHref: '/',
  },
  navigation: [
    {
      id: 'our-services',
      label: 'Our Services',
      href: '#our-services',
      pendingDestination: '/services',
    },
    {
      id: 'whats-trending',
      label: "What's Trending",
      href: '#whats-trending',
      pendingDestination: '/trending',
    },
  ],
  cta: {
    label: 'Contact',
    href: '#site-footer',
    pendingDestination: '/contact',
    formId: null,
    contactEmail: 'chhavi@growbymillions.com',
  },
};
