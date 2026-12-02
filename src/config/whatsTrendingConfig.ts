export type TrendingIllustrationKey =
  | 'branding'
  | 'presentation'
  | 'gbp'
  | 'gbp-maps'
  | 'seo'
  | 'paid-ads'
  | 'paid-ads-meta'
  | 'data'
  | 'ai-workflows'
  | 'ai-small-business';

export interface TrendingBentoPost {
  id: string;
  topic: string;
  heading: string;
  boldLine: string;
  shortSentence: string;
  imageUrl: string | null;
  imageAlt: string;
  illustrationKey: TrendingIllustrationKey;
}

export interface WhatsTrendingConfig {
  id: string;
  backgroundColor: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  moreLabel: string;
  posts: TrendingBentoPost[];
}

export const WHATS_TRENDING_CONFIG: WhatsTrendingConfig = {
  id: 'whats-trending',
  backgroundColor: '#F7BC76',
  eyebrow: 'Insights & Playbook',
  heading: "What's Trending",
  subheading: 'Hover any card to read a quick takeaway, or slide across.',
  moreLabel: 'More blogs',
  posts: [
    {
      id: 'trending-branding',
      topic: 'Branding',
      heading: 'Identity That Sticks',
      boldLine: 'Consistent Canva templates beat one-off graphics',
      shortSentence:
        'Simple colour and type rules let your team build clean, on-brand posts in minutes.',
      imageUrl:
        '/assets/aistudio/Thoughtful_Woman_on_a_Classical_Balcony_fde58200.png',
      imageAlt: 'Consistent brand identity artwork in site colours',
      illustrationKey: 'branding',
    },
    {
      id: 'trending-presentation-design',
      topic: 'Presentation Design and Storytelling',
      heading: 'Decks That Win Rooms',
      boldLine: 'Slides built for quick client decisions',
      shortSentence:
        'Leading each Google Slide with one clear takeaway helps clients say yes faster.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-wins-trophy-thumbs-up-0-e073e6ef-f212-4e4f-a8af-e2d999fb14aa_995d78fb.png',
      imageAlt:
        'Character holding a gold trophy and giving a thumbs up on yellow background',
      illustrationKey: 'presentation',
    },
    {
      id: 'trending-gbp',
      topic: 'Google Business Profile',
      heading: 'Own Your Map Spot',
      boldLine: 'Active profiles capture nearby search clicks',
      shortSentence:
        'Fresh photos, updated services, and review replies turn Google Maps views into calls.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-google-business-map-p-0-ea3d86fa-2f50-482e-8448-cf0caad9ebf8_e624167a.png',
      imageAlt:
        'Character holding a red map pin while standing on a street map',
      illustrationKey: 'gbp',
    },
    {
      id: 'trending-seo',
      topic: 'SEO',
      heading: 'Found Without Noise',
      boldLine: 'Plain-language answers match local search intent',
      shortSentence:
        'Clear service pages rank better when they answer real local questions directly.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-found-without-noise-0-b2123bf0-0629-4468-b03b-2b6bbbdd090f_4fd7fd77.png',
      imageAlt:
        'Character covering ears with eyes closed peacefully above search clutter',
      illustrationKey: 'seo',
    },
    {
      id: 'trending-paid-ads',
      topic: 'Paid Ads and Marketing',
      heading: 'Clicks That Fit',
      boldLine: 'Aligned landing visuals sharpen campaign recall',
      shortSentence:
        'Ads convert stronger when the headline and landing page match in look and message.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-paid-ads-click-icon-0-d10e4c18-789b-4b49-b0b3-0c3ca4752c4d_d7c3e439.png',
      imageAlt:
        'Character holding a click cursor icon with a rising growth arrow over clutter',
      illustrationKey: 'paid-ads',
    },
    {
      id: 'trending-data-decisions',
      topic: 'Data to Decisions',
      heading: 'Signals Over Clutter',
      boldLine: 'Focused monthly checks guide your next move',
      shortSentence:
        'Checking Analytics, Search Console, and profile calls together highlights what works.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-signal-balance-money-0-5eb4d097-f7f8-437d-8fc1-82ce107af6f0_521699c3.png',
      imageAlt:
        'Character holding a weighing balance comparing growing returns with wasted spend',
      illustrationKey: 'data',
    },
    {
      id: 'trending-ai-workflows',
      topic: 'AI-Assisted Workflows',
      heading: 'Speed Plus Judgment',
      boldLine: 'Human review keeps AI workflows sharp and on brand',
      shortSentence:
        'Pairing ChatGPT, Claude, Google AI Studio, and Kling AI with editing protects your voice.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-speed-judgment-juggli-0-e9e03ed9-da2e-4777-95a3-5e91a8a0a9b9_ba7a55ed.png',
      imageAlt:
        'Character juggling AI tool icons with calm focus on yellow background',
      illustrationKey: 'ai-workflows',
    },
    {
      id: 'trending-local-maps-visibility',
      topic: 'Google Business Profile',
      heading: 'Local Visibility on Google Maps',
      boldLine: 'Complete categories and service areas win nearby intent',
      shortSentence:
        'Accurate hours, categories, and area details help local shoppers pick you first.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-local-visibility-car-0-10156c8e-1cad-404a-964b-cae3d2be1b51_0c4c9699.png',
      imageAlt:
        'Character sitting in a car with a map behind her and a phone in hand',
      illustrationKey: 'gbp-maps',
    },
    {
      id: 'trending-meta-ads-clicks',
      topic: 'Paid Ads and Marketing',
      heading: 'Meta Ads That Get Clicks',
      boldLine: 'Clear offers paired with clean creative convert',
      shortSentence:
        'Simple visuals and direct hooks help social ads stand out without noise.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-meta-ads-phone-screen-0-d02429ec-2efa-41c3-ac5e-6cd40fb7e3ea_294e9273.png',
      imageAlt:
        'Character seen from the back looking at an ad performance screen on her phone',
      illustrationKey: 'paid-ads-meta',
    },
    {
      id: 'trending-storytelling-decks',
      topic: 'Presentation Design and Storytelling',
      heading: 'Storytelling in Decks',
      boldLine: 'Structure turns complex offers into a clear path',
      shortSentence:
        'Replacing crowded bullets with visual flow keeps every client meeting focused.',
      imageUrl:
        '/assets/aistudio/media-generation-services-presentation-design-0-d7c2feb9-10fd-4363-b5cf-5e045c2a4e84_caba5eff.png',
      imageAlt:
        'Character presenting clear visual strategy boards on a slide screen',
      illustrationKey: 'presentation',
    },
    {
      id: 'trending-brand-consistency',
      topic: 'Branding',
      heading: 'Brand Consistency',
      boldLine: 'Shared templates keep every channel unmistakable',
      shortSentence:
        'Consistent colours, fonts, and layouts make your business easy to recognize anywhere.',
      imageUrl:
        '/assets/aistudio/media-generation-services-branding-0-8be1438e-d612-441f-a309-747de6301672_b424efa9.png',
      imageAlt:
        'Character holding a warm colour palette grid and clean logo card',
      illustrationKey: 'branding',
    },
    {
      id: 'trending-ai-small-business',
      topic: 'AI-Assisted Workflows',
      heading: 'AI Tools for Small Business',
      boldLine: 'Use AI workflows daily without losing personal touch',
      shortSentence:
        'Use ChatGPT, Claude, Google AI Studio, and Kling AI for drafts while keeping edits human.',
      imageUrl:
        '/assets/aistudio/media-generation-trending-ai-tools-small-busine-0-e9d770f8-f15f-4259-bffe-b4687f9ca64d_a8602d0f.png',
      imageAlt:
        'Character outside a bakery showing her phone to a smiling baker with a lightbulb idea above his head',
      illustrationKey: 'ai-small-business',
    },
    {
      id: 'trending-reading-numbers',
      topic: 'Data to Decisions',
      heading: 'Reading Your Numbers',
      boldLine: 'Track the few metrics tied to real calls',
      shortSentence:
        'Watch search clicks, page visits, and profile calls to spot what deserves focus.',
      imageUrl:
        '/assets/aistudio/media-generation-services-data-decisions-0-8cad1747-a7db-4105-b7d4-0bae0e0c7102_48248f84.png',
      imageAlt:
        'Character reviewing rising growth bars and trend metrics on a glass display',
      illustrationKey: 'data',
    },
  ],
};
