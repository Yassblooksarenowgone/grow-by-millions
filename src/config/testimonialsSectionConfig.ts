export interface TestimonialItem {
  id: string;
  /** Draft quote based on verified project work, to be replaced with final client words when ready. */
  isDraftQuote: boolean;
  rating: number;
  serviceFocus: string;
  quote: string;
  hoverDetail: string;
  businessLabel: string;
}

export interface TestimonialsSectionConfig {
  id: string;
  backgroundColor: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  speechBubbleText: string;
  testimonials: TestimonialItem[];
  media: {
    imageUrl: string | null;
    imageAlt: string;
    placeholderLabel: string;
  };
}

export const TESTIMONIALS_SECTION_CONFIG: TestimonialsSectionConfig = {
  id: 'testimonials',
  backgroundColor: '#F7BC76',
  eyebrow: 'Client Feedback · Real Work',
  heading: 'Testimonials',
  subheading:
    'Anonymous highlights from real projects. Hover any card for more detail, or step through one by one.',
  speechBubbleText: 'Real work. Real visibility.',
  testimonials: [
    // Draft quote based on verified work; anonymous label used intentionally with zero names.
    {
      id: 'testimonial-locksmith-kw',
      isDraftQuote: true,
      rating: 5,
      serviceFocus: 'Google Business Profile',
      quote:
        '"Designing and managing our Google Business Profile put us in the top five on Google Maps for locksmith near me and brought 3 to 4 calls a day."',
      hoverDetail:
        'Built and maintained accurate Google Business Profile details and updates for Kitchener-Waterloo local searches.',
      businessLabel: 'Locksmith, Kitchener-Waterloo',
    },
    // Draft quote based strictly on Meta ads work; zero invented branding claims or metrics.
    {
      id: 'testimonial-home-decor-us',
      isDraftQuote: true,
      rating: 5,
      serviceFocus: 'Meta Ads',
      quote:
        '"Focused Meta ads campaigns kept our US online home decor store visible in front of the right shoppers."',
      hoverDetail:
        'Planned and managed targeted Meta ads campaigns for a US-based online home decor brand.',
      businessLabel: 'Home Decor, US',
    },
    // Draft quote based on verified hospital pop-up promotion; zero invented metrics.
    {
      id: 'testimonial-scrubs-kitchener',
      isDraftQuote: true,
      rating: 5,
      serviceFocus: 'Local Promotion',
      quote:
        '"Targeted local promotion helped our Kitchener scrubs boutique connect with nearby visitors for our hospital pop-up."',
      hoverDetail:
        'Delivered local campaign promotion focused on bringing nearby shoppers to the Kitchener hospital pop-up.',
      businessLabel: 'Scrubs Boutique, Kitchener',
    },
  ],
  media: {
    imageUrl: '/assets/aistudio/character-half-face-on-right_4d0b314c.png',
    imageAlt: 'Grow by Millions character half-face portrait at the right edge',
    placeholderLabel:
      'Character image area. Upload portrait for right-edge half-face crop.',
  },
};
