export type GalleryAlignment = 'left' | 'center' | 'right';
export type GallerySpacingScale = 'compact' | 'balanced' | 'spacious';
export type GalleryLogoSize = 'sm' | 'md' | 'lg';
export type MarqueeSpeedPreset = 'slow' | 'medium' | 'fast';
export type SectionHeightPreset = 'compact' | 'auto' | 'screen';
export type BalconyImageScale = 'compact' | 'medium' | 'wide';

export interface ClientLogoItem {
  id: string;
  alt: string;
  logoUrl: string | null;
  href?: string;
  order?: number;
  isPlaceholder?: boolean;
}

export interface ClientsSectionConfig {
  id: string;
  layout: {
    sectionHeight: SectionHeightPreset;
    verticalPadding: GallerySpacingScale;
    backgroundColor: string;
  };
  heading: {
    eyebrow: string;
    line1: string;
    line2: string;
    subheading: string;
    align: GalleryAlignment;
    fontFamily: 'sans' | 'heading' | 'body';
    fontWeight: 'normal' | 'semibold' | 'bold' | 'extrabold';
    fontSize: 'compact' | 'hero' | 'large';
    letterSpacing: 'tight' | 'normal';
    color: string;
  };
  media: {
    imageUrl: string;
    alt: string;
    imageScale: BalconyImageScale;
  };
  gallery: {
    logoSize: GalleryLogoSize;
    horizontalSpacing: GallerySpacingScale;
    balconyProximity: 'tight' | 'balanced';
    marqueeSpeed: MarqueeSpeedPreset;
    speedPxPerSec?: number;
    pauseOnHover: boolean;
  };
  logos: ClientLogoItem[];
}

export const CLIENTS_SECTION_CONFIG: ClientsSectionConfig = {
  id: 'clients',
  layout: {
    sectionHeight: 'compact',
    verticalPadding: 'compact',
    backgroundColor: '#F5EEEF',
  },
  heading: {
    eyebrow: 'People We Worked With',
    line1: 'Every business has a story.',
    line2: "We're proud to be part of it.",
    subheading:
      'Brands and local businesses we have partnered with across design, search, and growth.',
    align: 'center',
    fontFamily: 'sans',
    fontWeight: 'extrabold',
    fontSize: 'compact',
    letterSpacing: 'tight',
    color: '#000000',
  },
  media: {
    imageUrl:
      '/assets/aistudio/Thoughtful_Woman_on_a_Classical_Balcony_fde58200.png',
    alt: 'Woman looking down from a classical balcony toward client logos',
    imageScale: 'wide',
  },
  gallery: {
    logoSize: 'md',
    horizontalSpacing: 'balanced',
    balconyProximity: 'tight',
    marqueeSpeed: 'slow',
    pauseOnHover: true,
  },
  logos: [
    {
      id: 'client-1',
      alt: 'Client logo placeholder 1',
      logoUrl: null,
      order: 1,
      isPlaceholder: true,
    },
    {
      id: 'client-2',
      alt: 'Client logo placeholder 2',
      logoUrl: null,
      order: 2,
      isPlaceholder: true,
    },
    {
      id: 'client-3',
      alt: 'Client logo placeholder 3',
      logoUrl: null,
      order: 3,
      isPlaceholder: true,
    },
    {
      id: 'client-4',
      alt: 'Client logo placeholder 4',
      logoUrl: null,
      order: 4,
      isPlaceholder: true,
    },
    {
      id: 'client-5',
      alt: 'Client logo placeholder 5',
      logoUrl: null,
      order: 5,
      isPlaceholder: true,
    },
  ],
};
