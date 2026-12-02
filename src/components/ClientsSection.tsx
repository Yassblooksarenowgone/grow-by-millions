import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CLIENTS_SECTION_CONFIG,
  type BalconyImageScale,
  type ClientLogoItem,
  type ClientsSectionConfig,
  type GalleryAlignment,
  type GalleryLogoSize,
  type GallerySpacingScale,
  type MarqueeSpeedPreset,
  type SectionHeightPreset,
} from '../config/clientsSectionConfig';
import { getAssetUrl } from '../utils/assets';

const SECTION_HEIGHT_CLASSES: Record<SectionHeightPreset, string> = {
  compact: '',
  auto: '',
  screen: 'md:min-h-screen',
};

const SECTION_PADDING_CLASSES: Record<GallerySpacingScale, string> = {
  compact: 'pt-4 sm:pt-5 md:pt-6 pb-4 sm:pb-5 md:pb-6',
  balanced: 'pt-10 sm:pt-14 md:pt-16 pb-12 sm:pb-16 md:pb-20',
  spacious: 'pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 md:pb-24',
};

const HEADING_ALIGN_CLASSES: Record<GalleryAlignment, string> = {
  left: 'text-left mr-auto',
  center: 'text-center mx-auto',
  right: 'text-right ml-auto',
};

const HEADING_FONT_CLASSES = {
  sans: 'font-sans',
  heading: 'font-[family-name:var(--font-heading)]',
  body: 'font-[family-name:var(--font-body)]',
} as const;

const HEADING_WEIGHT_CLASSES = {
  normal: 'font-normal',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
} as const;

const HEADING_SIZE_CLASSES = {
  compact: 'text-[clamp(24px,3vw,38px)] leading-[1.13]',
  hero: 'text-[clamp(26px,3.6vw,44px)] leading-[1.12]',
  large: 'text-[clamp(30px,4.2vw,52px)] leading-[1.1]',
} as const;

const HEADING_TRACKING_CLASSES = {
  tight: 'tracking-tight',
  normal: 'tracking-normal',
} as const;

const IMAGE_SCALE_CLASSES: Record<BalconyImageScale, string> = {
  compact: 'w-[82%] max-w-[960px]',
  medium: 'w-[90%] max-w-[1140px]',
  wide: 'w-[94%] max-w-[1320px]',
};

const BALCONY_PROXIMITY_CLASSES = {
  tight: '-mt-[6.5%]',
  balanced: 'mt-2 sm:mt-3',
} as const;

const MARQUEE_ITEM_SPACING_CLASSES: Record<GallerySpacingScale, string> = {
  compact: 'mr-7 sm:mr-9 md:mr-11',
  balanced: 'mr-9 sm:mr-12 md:mr-14',
  spacious: 'mr-12 sm:mr-16 md:mr-20',
};

const LOGO_IMAGE_SIZE_CLASSES: Record<GalleryLogoSize, string> = {
  sm: 'h-6 sm:h-7 max-w-[110px]',
  md: 'h-7 sm:h-9 max-w-[140px]',
  lg: 'h-9 sm:h-11 max-w-[170px]',
};

const PLACEHOLDER_SIZE_CLASSES: Record<GalleryLogoSize, string> = {
  sm: 'h-5 sm:h-6',
  md: 'h-6 sm:h-7',
  lg: 'h-8 sm:h-9',
};

const MARQUEE_SPEED_PX: Record<MarqueeSpeedPreset, number> = {
  slow: 32,
  medium: 52,
  fast: 80,
};

const SECTION_BG_CLASSES: Record<string, string> = {
  '#F5EEEF': 'bg-[#F5EEEF]',
  '#FAE7D2': 'bg-[#FAE7D2]',
  '#FFFFFF': 'bg-white',
};

function NeutralLogoPlaceholder({
  index,
  alt,
  sizeClass,
}: {
  index: number;
  alt: string;
  sizeClass: string;
}) {
  const variant = index % 4;

  return (
    <svg
      width="124"
      height="28"
      viewBox="0 0 124 28"
      fill="none"
      role="img"
      aria-label={alt}
      className={`${sizeClass} w-auto text-black/25 select-none`}
    >
      {variant === 0 && (
        <circle cx="14" cy="14" r="9" fill="currentColor" />
      )}
      {variant === 1 && (
        <rect x="5" y="5" width="18" height="18" rx="4" fill="currentColor" />
      )}
      {variant === 2 && (
        <path d="M14 4L24 22H4L14 4Z" fill="currentColor" />
      )}
      {variant === 3 && (
        <rect
          x="14"
          y="3"
          width="15"
          height="15"
          rx="2"
          transform="rotate(45 14 3)"
          fill="currentColor"
        />
      )}
      <rect x="34" y="9" width="78" height="10" rx="5" fill="currentColor" />
    </svg>
  );
}

function ClientLogoSlot({
  item,
  index,
  logoSize,
  spacingClass,
  decorative = false,
}: {
  item: ClientLogoItem;
  index: number;
  logoSize: GalleryLogoSize;
  spacingClass: string;
  decorative?: boolean;
}) {
  const content = item.logoUrl ? (
    <img
      src={getAssetUrl(item.logoUrl)}
      alt={decorative ? '' : item.alt}
      className={`${LOGO_IMAGE_SIZE_CLASSES[logoSize]} w-auto object-contain opacity-85`}
    />
  ) : (
    <NeutralLogoPlaceholder
      index={index}
      alt={item.alt}
      sizeClass={PLACEHOLDER_SIZE_CLASSES[logoSize]}
    />
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={decorative ? -1 : undefined}
        className={`inline-flex items-center justify-center shrink-0 ${spacingClass}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${spacingClass}`}
    >
      {content}
    </div>
  );
}

export function ClientsSection({
  config = CLIENTS_SECTION_CONFIG,
}: {
  config?: ClientsSectionConfig;
}) {
  const { id, layout, heading, media, gallery, logos } = config;
  const bgClass = SECTION_BG_CLASSES[layout.backgroundColor] ?? 'bg-[#F5EEEF]';
  const heightClass = SECTION_HEIGHT_CLASSES[layout.sectionHeight];
  const paddingClass = SECTION_PADDING_CLASSES[layout.verticalPadding];
  const spacingClass = MARQUEE_ITEM_SPACING_CLASSES[gallery.horizontalSpacing];

  const visibleLogos = useMemo(() => {
    const filtered = logos.filter(
      (item) => Boolean(item.logoUrl) || Boolean(item.isPlaceholder),
    );
    return [...filtered].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [logos]);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const baseSetRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const halfTrackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);

  const [copiesPerHalf, setCopiesPerHalf] = useState(2);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const baseSet = baseSetRef.current;
    if (!viewport || !baseSet) return;

    const updateRepeatCount = () => {
      const viewportWidth = viewport.getBoundingClientRect().width;
      const baseWidth = baseSet.getBoundingClientRect().width;
      if (viewportWidth > 0 && baseWidth > 0) {
        const needed = Math.min(12, Math.max(1, Math.ceil(viewportWidth / baseWidth)));
        setCopiesPerHalf(needed);
      }
    };

    updateRepeatCount();

    const observer = new ResizeObserver(updateRepeatCount);
    observer.observe(viewport);
    observer.observe(baseSet);

    return () => observer.disconnect();
  }, [visibleLogos, gallery.logoSize, gallery.horizontalSpacing]);

  const isManuallyPaused = userPaused ?? prefersReducedMotion;
  const isAnimating = !isManuallyPaused && !(gallery.pauseOnHover && isHovered);

  useEffect(() => {
    if (!isAnimating || visibleLogos.length === 0) {
      return;
    }

    const speed =
      gallery.speedPxPerSec ?? MARQUEE_SPEED_PX[gallery.marqueeSpeed];
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfTrack = halfTrackRef.current;
      const track = trackRef.current;
      if (halfTrack && track) {
        const halfWidth = halfTrack.getBoundingClientRect().width;
        if (halfWidth > 0) {
          offsetRef.current = (offsetRef.current + speed * dt) % halfWidth;
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [
    isAnimating,
    visibleLogos.length,
    gallery.marqueeSpeed,
    gallery.speedPxPerSec,
    copiesPerHalf,
  ]);

  const repeatIndexes = useMemo(
    () => Array.from({ length: copiesPerHalf }, (_, idx) => idx),
    [copiesPerHalf],
  );

  return (
    <section
      id={id}
      aria-labelledby="clients-section-heading"
      className={`relative z-[1] w-full ${bgClass} ${heightClass} ${paddingClass}`}
    >
      <div className="px-5 sm:px-8 md:px-10 mb-2 sm:mb-3 text-center">
        <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-1.5">
          {heading.eyebrow}
        </p>
        <h2
          id="clients-section-heading"
          className={`max-w-2xl text-black ${HEADING_ALIGN_CLASSES[heading.align]} ${HEADING_FONT_CLASSES[heading.fontFamily]} ${HEADING_SIZE_CLASSES[heading.fontSize]} ${HEADING_TRACKING_CLASSES[heading.letterSpacing]} ${HEADING_WEIGHT_CLASSES[heading.fontWeight]}`}
        >
          {heading.line1}
          <br />
          {heading.line2}
        </h2>
        <p className="mt-1.5 max-w-xl mx-auto text-[14px] sm:text-[15px] leading-[1.45] font-normal text-black/75">
          {heading.subheading}
        </p>
      </div>

      <div className={`${IMAGE_SCALE_CLASSES[media.imageScale]} mx-auto`}>
        <div className="overflow-hidden">
          <img
            src={getAssetUrl(media.imageUrl)}
            alt={media.alt}
            width={1672}
            height={941}
            className="w-full h-auto block -mb-[18%] select-none [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
          />
        </div>

        {visibleLogos.length > 0 && (
          <div
            className={`relative z-10 ${BALCONY_PROXIMITY_CLASSES[gallery.balconyProximity]} px-5 sm:px-8 pt-1 pb-1`}
          >
            <div className="max-w-5xl mx-auto flex items-center gap-3">
              <div
                ref={viewportRef}
                onMouseEnter={() => {
                  if (gallery.pauseOnHover) setIsHovered(true);
                }}
                onMouseLeave={() => {
                  if (gallery.pauseOnHover) setIsHovered(false);
                }}
                className="flex-1 min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
              >
                <div
                  ref={trackRef}
                  className="flex flex-nowrap w-max items-center will-change-transform"
                >
                  <div
                    ref={halfTrackRef}
                    className="flex flex-nowrap items-center shrink-0"
                  >
                    {repeatIndexes.map((copyIndex) => (
                      <div
                        key={`primary-${copyIndex}`}
                        ref={copyIndex === 0 ? baseSetRef : undefined}
                        aria-hidden={copyIndex > 0 ? true : undefined}
                        className="flex flex-nowrap items-center shrink-0"
                      >
                        {visibleLogos.map((item, index) => (
                          <ClientLogoSlot
                            key={`primary-${copyIndex}-${item.id}`}
                            item={item}
                            index={index}
                            logoSize={gallery.logoSize}
                            spacingClass={spacingClass}
                            decorative={copyIndex > 0}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex flex-nowrap items-center shrink-0"
                  >
                    {repeatIndexes.map((copyIndex) => (
                      <div
                        key={`clone-${copyIndex}`}
                        className="flex flex-nowrap items-center shrink-0"
                      >
                        {visibleLogos.map((item, index) => (
                          <ClientLogoSlot
                            key={`clone-${copyIndex}-${item.id}`}
                            item={item}
                            index={index}
                            logoSize={gallery.logoSize}
                            spacingClass={spacingClass}
                            decorative
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setUserPaused(!isManuallyPaused)}
                aria-pressed={isManuallyPaused}
                aria-label={
                  isManuallyPaused
                    ? 'Resume client logo marquee'
                    : 'Pause client logo marquee'
                }
                title={isManuallyPaused ? 'Play' : 'Pause'}
                className="shrink-0 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-black/55 hover:text-black focus-visible:outline-2 focus-visible:outline-black cursor-pointer"
              >
                {isManuallyPaused ? (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M3 2.25v7.5L9.5 6 3 2.25Z" />
                  </svg>
                ) : (
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="2.25" width="2.25" height="7.5" rx="0.5" />
                    <rect x="7.25" y="2.25" width="2.25" height="7.5" rx="0.5" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
