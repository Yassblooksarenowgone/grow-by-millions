export interface ServiceListItem {
  id: string;
  number: string;
  title: string;
  outcomeLine: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ServicesSectionConfig {
  id: string;
  backgroundColor: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  bottomCtaLabel: string;
  bottomCtaHref: string;
  services: ServiceListItem[];
}

export const SERVICES_SECTION_CONFIG: ServicesSectionConfig = {
  id: 'our-services',
  backgroundColor: '#FAF6EE',
  eyebrow: '',
  heading: 'What we do',
  subheading:
    'Pick a service to see exactly what you get and what happens next.',
  bottomCtaLabel: 'Book a free 15-minute call',
  bottomCtaHref: '#/contact',
  services: [
    {
      id: 'presentation-design-storytelling',
      number: '01',
      title: 'Presentation Design and Storytelling',
      outcomeLine:
        'Complex ideas turned into clear, decision-ready visuals in Google Slides.',
      deliverables: [
        'Client pitch decks',
        'Onboarding decks',
        'Annual strategy decks',
        'Google Slides',
      ],
      ctaLabel: 'See how your story could look',
      ctaHref: '#/contact?service=Presentation%20Design%20and%20Storytelling',
      imageUrl:
        '/assets/aistudio/media-generation-services-presentation-design-0-d7c2feb9-10fd-4363-b5cf-5e045c2a4e84_caba5eff.png',
      imageAlt:
        'Character pointing to a presentation slide board with clean strategy visuals',
    },
    {
      id: 'branding',
      number: '02',
      title: 'Branding',
      outcomeLine:
        'Clear brand rules and reusable Canva templates so every new asset stays on brand.',
      deliverables: [
        'Colour rules',
        'Type and imagery guidelines',
        'Layout system',
        'Reusable Canva templates',
      ],
      ctaLabel: 'Start my brand',
      ctaHref: '#/contact?service=Branding',
      imageUrl:
        '/assets/aistudio/media-generation-services-branding-0-8be1438e-d612-441f-a309-747de6301672_b424efa9.png',
      imageAlt:
        'Character holding a brand colour palette card and a clean logo card',
    },
    {
      id: 'google-business-profile',
      number: '03',
      title: 'Google Business Profile',
      outcomeLine:
        'Accurate profiles with posts and reviews so nearby customers find you and get in touch.',
      deliverables: [
        'Complete profile setup',
        'Regular posts and updates',
        'Google Maps accuracy',
        'Review management',
      ],
      ctaLabel: 'Get my free Google Business Profile audit',
      ctaHref: '#/google-business-profile-audit',
      imageUrl:
        '/assets/aistudio/media-generation-trending-google-business-map-p-0-ea3d86fa-2f50-482e-8448-cf0caad9ebf8_e624167a.png',
      imageAlt:
        'Character holding a red map pin while standing on a local street map',
    },
    {
      id: 'seo',
      number: '04',
      title: 'SEO',
      outcomeLine:
        'Local search optimization that helps nearby customers find your business first.',
      deliverables: [
        'Local search optimization',
        'Clear service pages',
        'Local search relevance',
        'Online discoverability',
      ],
      ctaLabel: 'Check where I rank on Google',
      ctaHref: '#/contact?service=SEO',
      imageUrl:
        '/assets/aistudio/media-generation-services-seo-search-0-9ce304bc-8f9f-47ad-9395-4be4f83c6493_cda91834.png',
      imageAlt:
        'Character holding a magnifying glass over a search bar on a yellow background',
    },
    {
      id: 'paid-ads-marketing',
      number: '05',
      title: 'Paid Ads and Marketing',
      outcomeLine:
        'Paid social and search campaigns paired with branding that stays consistent across channels.',
      deliverables: [
        'Paid social campaigns',
        'Paid search campaigns',
        'Ad copywriting',
        'Unified creative direction',
      ],
      ctaLabel: 'Get my ad plan',
      ctaHref: '#/contact?service=Paid%20Ads%20and%20Marketing',
      imageUrl:
        '/assets/aistudio/media-generation-trending-paid-ads-click-icon-0-d10e4c18-789b-4b49-b0b3-0c3ca4752c4d_d7c3e439.png',
      imageAlt:
        'Character holding a click cursor icon with a rising growth arrow over clutter',
    },
    {
      id: 'data-to-decisions',
      number: '06',
      title: 'Data to Decisions',
      outcomeLine:
        'Monthly reporting turned into clear, straightforward priorities for what to improve next month.',
      deliverables: [
        'Google Analytics 4',
        'Search Console insights',
        'Google Business Profile metrics',
        'Next-month priorities',
      ],
      ctaLabel: 'See what my numbers say',
      ctaHref: '#/contact?service=Data%20to%20Decisions',
      imageUrl:
        '/assets/aistudio/media-generation-services-data-decisions-0-8cad1747-a7db-4105-b7d4-0bae0e0c7102_48248f84.png',
      imageAlt:
        'Character thoughtfully reviewing a rising bar chart and trendline panel',
    },
    {
      id: 'ai-assisted-workflows',
      number: '07',
      title: 'AI-Assisted Workflows',
      outcomeLine:
        'Research and content workflows with human review at every step for accuracy and brand fit.',
      deliverables: [
        'ChatGPT workflows',
        'Claude and Google AI Studio',
        'Kling AI visual workflows',
        'Human editing and review',
      ],
      ctaLabel: 'Show me what AI can do for my business',
      ctaHref: '#/contact?service=AI-Assisted%20Workflows',
      imageUrl:
        '/assets/aistudio/media-generation-trending-speed-judgment-juggli-0-e9e03ed9-da2e-4777-95a3-5e91a8a0a9b9_ba7a55ed.png',
      imageAlt:
        'Character juggling AI tool icons with calm focus on a yellow background',
    },
  ],
};
