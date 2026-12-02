export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterPolicyItem {
  id: string;
  label: string;
  placeholderText: string;
}

export interface FooterConfig {
  id: string;
  backgroundColor: string;
  brandName: string;
  tagline: string;
  seoDescription: string;
  aboutUsSummary: string;
  navigationLinks: FooterLinkItem[];
  contactEmail: string;
  whatsappLabel: string;
  policies: FooterPolicyItem[];
  sitemapLinks: FooterLinkItem[];
  copyrightName: string;
  copyrightYear: number;
}

export const FOOTER_CONFIG: FooterConfig = {
  id: 'site-footer',
  backgroundColor: '#F7BC76',
  brandName: 'Grow by Millions',
  tagline: 'You build the business. We build the visibility.',
  seoDescription:
    'Grow by Millions partners with owner-operated businesses on Presentation Design, Branding, Google Business Profile, SEO, Paid Ads, Data to Decisions, and AI-Assisted Workflows.',
  aboutUsSummary:
    'A practical visibility studio combining brand systems, local SEO, Google Slides, GA4, and AI workflows with ChatGPT, Claude, Google AI Studio, and Kling AI.',
  navigationLinks: [
    { id: 'footer-about', label: 'About Us', href: '#footer-about-panel' },
    {
      id: 'footer-trending',
      label: "What's Trending",
      href: '#whats-trending',
    },
    { id: 'footer-contact', label: 'Contact Us', href: '#site-footer' },
  ],
  contactEmail: 'chhavi@growbymillions.com',
  whatsappLabel: 'WhatsApp',
  policies: [
    {
      id: 'privacy-policy',
      label: 'Privacy Policy',
      placeholderText:
        'Privacy Policy placeholder. Final details on how inquiry emails and website analytics are handled will be published here.',
    },
    {
      id: 'terms-of-service',
      label: 'Terms of Service',
      placeholderText:
        'Terms of Service placeholder. Final project terms and website usage guidelines will be published here.',
    },
    {
      id: 'cookie-policy',
      label: 'Cookie Policy',
      placeholderText:
        'Cookie Policy placeholder. Final details regarding essential site preferences and analytics cookies will be published here.',
    },
  ],
  sitemapLinks: [
    { id: 'sitemap-hero', label: 'Hero', href: '#hero' },
    { id: 'sitemap-clients', label: 'Clients', href: '#clients' },
    { id: 'sitemap-services', label: 'Services', href: '#our-services' },
    {
      id: 'sitemap-testimonials',
      label: 'Testimonials',
      href: '#testimonials',
    },
    {
      id: 'sitemap-trending',
      label: "What's Trending",
      href: '#whats-trending',
    },
    { id: 'sitemap-contact', label: 'Contact', href: '#site-footer' },
  ],
  copyrightName: 'Grow by Millions',
  copyrightYear: 0,
};
