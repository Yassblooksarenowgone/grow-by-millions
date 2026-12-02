import { useEffect, useRef, useState } from 'react';
import {
  WHATS_TRENDING_CONFIG,
  type TrendingIllustrationKey,
  type WhatsTrendingConfig,
} from '../config/whatsTrendingConfig';
import { getAssetUrl } from '../utils/assets';

function getVisibleCount(): 1 | 2 | 3 {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function TrendingIllustration({
  kind,
  alt,
}: {
  kind: TrendingIllustrationKey;
  alt: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full bg-[#FAE7D2] flex items-center justify-center p-4 overflow-hidden select-none"
    >
      {kind === 'gbp-maps' && (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <rect x="20" y="18" width="280" height="144" rx="16" fill="#F5EEEF" stroke="#111111" strokeOpacity="0.14" strokeWidth="2" />
          <path d="M20 96H300M136 18V162M224 18V162" stroke="#111111" strokeOpacity="0.08" strokeWidth="10" />
          <circle cx="136" cy="86" r="42" fill="#F7BC76" fillOpacity="0.45" />
          <path d="M136 44C121.64 44 110 55.64 110 70C110 89.25 136 116 136 116C136 116 162 89.25 162 70C162 55.64 150.36 44 136 44Z" fill="#8A4B00" />
          <circle cx="136" cy="70" r="10" fill="#FFF0C2" />
          <rect x="64" y="128" width="144" height="18" rx="9" fill="#FFFFFF" stroke="#111111" strokeOpacity="0.12" strokeWidth="1.5" />
          <rect x="84" y="135" width="74" height="4" rx="2" fill="#111111" fillOpacity="0.4" />
        </svg>
      )}

      {kind === 'paid-ads-meta' && (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <rect x="24" y="20" width="172" height="140" rx="16" fill="#FFFFFF" stroke="#111111" strokeOpacity="0.14" strokeWidth="2" />
          <rect x="42" y="38" width="136" height="58" rx="10" fill="#F7BC76" />
          <circle cx="66" cy="67" r="12" fill="#FFF0C2" />
          <rect x="88" y="59" width="70" height="8" rx="4" fill="#8A4B00" />
          <rect x="88" y="73" width="50" height="6" rx="3" fill="#8A4B00" fillOpacity="0.45" />
          <rect x="42" y="108" width="96" height="9" rx="4.5" fill="#111111" />
          <rect x="42" y="126" width="68" height="18" rx="9" fill="#8A4B00" />
          <path d="M206 90H234" stroke="#8A4B00" strokeWidth="3" strokeLinecap="round" />
          <path d="M226 82L234 90L226 98" stroke="#8A4B00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="244" y="34" width="54" height="112" rx="14" fill="#FFF0C2" stroke="#8A4B00" strokeOpacity="0.28" strokeWidth="2" />
          <rect x="255" y="50" width="32" height="32" rx="8" fill="#F7BC76" />
          <rect x="255" y="94" width="32" height="8" rx="4" fill="#111111" />
          <rect x="255" y="110" width="24" height="8" rx="4" fill="#8A4B00" fillOpacity="0.4" />
        </svg>
      )}

      {kind === 'ai-small-business' && (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <rect x="18" y="50" width="76" height="80" rx="14" fill="#FFFFFF" stroke="#111111" strokeOpacity="0.15" strokeWidth="2" />
          <rect x="34" y="72" width="44" height="8" rx="4" fill="#8A4B00" />
          <rect x="34" y="88" width="34" height="7" rx="3.5" fill="#111111" fillOpacity="0.25" />
          <rect x="34" y="102" width="38" height="7" rx="3.5" fill="#111111" fillOpacity="0.18" />
          <path d="M100 90H118" stroke="#8A4B00" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="122" y="38" width="78" height="104" rx="16" fill="#F7BC76" stroke="#8A4B00" strokeOpacity="0.3" strokeWidth="2" />
          <circle cx="161" cy="76" r="18" fill="#FFFFFF" />
          <path d="M153 76L158 81L169 70" stroke="#8A4B00" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="139" y="106" width="44" height="8" rx="4" fill="#111111" />
          <rect x="145" y="120" width="32" height="6" rx="3" fill="#8A4B00" fillOpacity="0.55" />
          <path d="M206 90H224" stroke="#8A4B00" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="228" y="50" width="74" height="80" rx="14" fill="#FFFFFF" stroke="#111111" strokeOpacity="0.15" strokeWidth="2" />
          <rect x="242" y="72" width="46" height="8" rx="4" fill="#111111" />
          <rect x="242" y="88" width="36" height="7" rx="3.5" fill="#8A4B00" fillOpacity="0.45" />
          <rect x="242" y="102" width="28" height="7" rx="3.5" fill="#111111" fillOpacity="0.2" />
        </svg>
      )}
    </div>
  );
}

export function WhatsTrendingSection({
  config = WHATS_TRENDING_CONFIG,
}: {
  config?: WhatsTrendingConfig;
}) {
  const { id, eyebrow, heading, subheading, moreLabel, posts } = config;
  const [visibleCount, setVisibleCount] = useState<1 | 2 | 3>(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);

  const maxIndex = Math.max(0, posts.length - visibleCount);

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCount();
      setVisibleCount(nextCount);
      setCurrentIndex((prev) =>
        Math.min(prev, Math.max(0, posts.length - nextCount)),
      );
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [posts.length]);

  const canSlideLeft = currentIndex > 0;
  const canSlideRight = currentIndex < maxIndex;

  const slideBy = (direction: -1 | 1) => {
    setExpandedPostId(null);
    setCurrentIndex((prev) =>
      Math.max(0, Math.min(maxIndex, prev + direction)),
    );
  };

  const touchStartXRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0 && canSlideLeft) {
        slideBy(-1);
      } else if (diff < 0 && canSlideRight) {
        slideBy(1);
      }
    }
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      slideBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slideBy(-1);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby="whats-trending-heading"
      className="relative z-[1] w-full bg-[#F7BC76] scroll-mt-[72px] md:scroll-mt-[90px] border-t border-black/10 py-9 sm:py-11 md:py-12 px-5 sm:px-8 md:px-10 lg:px-14"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-1 sm:mb-2">
          <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-1.5">
            {eyebrow}
          </p>
          <h2
            id="whats-trending-heading"
            className="font-sans text-[clamp(24px,3.2vw,38px)] leading-[1.12] tracking-tight font-extrabold text-black mb-1"
          >
            {heading}
          </h2>
          <p className="text-[clamp(15px,1.65vw,18px)] leading-[1.4] font-normal text-black/85">
            {subheading}
          </p>
        </div>

        <div className="relative w-full max-w-[350px] sm:max-w-none mx-auto lg:flex lg:items-center lg:gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              slideBy(-1);
            }}
            disabled={!canSlideLeft}
            aria-label="Previous blogs"
            className="absolute left-1 top-1/2 -translate-y-1/2 z-20 lg:static lg:top-auto lg:translate-y-0 shrink-0 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white/95 backdrop-blur-sm lg:bg-white border border-black/15 text-black inline-flex items-center justify-center shadow-lg lg:shadow-md transition-colors duration-200 hover:bg-black hover:text-[#F7BC76] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12.5 4.5L7 10L12.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            tabIndex={0}
            role="region"
            aria-label="What's Trending articles slider. Use left and right arrow keys to explore blogs."
            onKeyDown={handleTrackKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="w-full max-w-[350px] sm:max-w-none mx-auto lg:flex-1 min-w-0 overflow-hidden px-0 sm:px-4 lg:px-6 py-5 sm:py-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-2xl"
          >
            <div
              className="flex items-start gap-5 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(calc(-${currentIndex} * ((100% + 20px) / ${visibleCount})), 0, 0)`,
              }}
            >
              {posts.map((post, index) => {
                const isInView =
                  index >= currentIndex && index < currentIndex + visibleCount;
                const isExpanded = expandedPostId === post.id;

                return (
                  <article
                    key={post.id}
                    tabIndex={isInView ? 0 : -1}
                    aria-hidden={!isInView}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedPostId((prev) =>
                        prev === post.id ? null : post.id,
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpandedPostId((prev) =>
                          prev === post.id ? null : post.id,
                        );
                      }
                    }}
                    style={{
                      width: `calc((100% - ${(visibleCount - 1) * 20}px) / ${visibleCount})`,
                    }}
                    className={`group shrink-0 relative isolate rounded-[18px] overflow-hidden flex flex-col cursor-pointer transition-all duration-[260ms] ease-out will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B00]/45 ${
                      isExpanded
                        ? 'z-20 bg-[#FFF8E8] border border-black/20 -translate-y-1.5 scale-[1.03] shadow-[0_18px_36px_-12px_rgba(0,0,0,0.22),0_8px_16px_-6px_rgba(0,0,0,0.1)]'
                        : 'z-0 bg-white border border-black/10 translate-y-0 scale-100 shadow-[0_2px_10px_rgba(0,0,0,0.06)] hover:z-20 focus:z-20 hover:-translate-y-1.5 focus:-translate-y-1.5 hover:scale-[1.03] focus:scale-[1.03] hover:bg-[#FFF8E8] focus:bg-[#FFF8E8] hover:border-black/20 focus:border-black/20 hover:shadow-[0_18px_36px_-12px_rgba(0,0,0,0.22),0_8px_16px_-6px_rgba(0,0,0,0.1)] focus:shadow-[0_18px_36px_-12px_rgba(0,0,0,0.22),0_8px_16px_-6px_rgba(0,0,0,0.1)]'
                    } ${
                      isInView
                        ? 'opacity-100 pointer-events-auto'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="w-full shrink-0 border-b border-black/10 overflow-hidden rounded-t-[17px] aspect-video bg-[#F7BC76]">
                      {post.imageUrl ? (
                        <img
                          src={getAssetUrl(post.imageUrl)}
                          alt={post.imageAlt}
                          className="w-full h-full object-contain block select-none"
                        />
                      ) : (
                        <TrendingIllustration
                          kind={post.illustrationKey}
                          alt={post.imageAlt}
                        />
                      )}
                    </div>

                    <div className="p-4 flex flex-col">
                      <p className="font-sans text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#8A4B00] mb-1">
                        {post.topic}
                      </p>
                      <h3 className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.22] tracking-tight font-bold text-black mb-1">
                        {post.heading}
                      </h3>
                      <p className="text-[13px] leading-[1.38] font-bold text-black/90">
                        {post.boldLine}
                      </p>

                      <div
                        className={`grid transition-[grid-template-rows,opacity,margin] duration-[260ms] ease-out ${
                          isExpanded
                            ? 'grid-rows-[1fr] opacity-100 mt-2.5'
                            : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-2.5 group-focus:grid-rows-[1fr] group-focus:opacity-100 group-focus:mt-2.5'
                        }`}
                      >
                        <div className="overflow-hidden border-t border-black/10 pt-2">
                          <p className="text-[13px] leading-[1.45] font-normal text-black/80">
                            {post.shortSentence}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              slideBy(1);
            }}
            disabled={!canSlideRight}
            aria-label={moreLabel}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-20 lg:static lg:top-auto lg:translate-y-0 shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm lg:bg-white border border-black/15 w-11 h-11 min-w-[44px] min-h-[44px] sm:w-auto sm:px-3.5 sm:py-2.5 font-sans text-[12px] sm:text-[13px] font-bold text-black shadow-lg lg:shadow-md whitespace-nowrap transition-colors duration-200 hover:bg-black hover:text-[#F7BC76] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <span className="hidden sm:inline">{moreLabel}</span>
            <svg
              width="17"
              height="17"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7.5 4.5L13 10L7.5 15.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
