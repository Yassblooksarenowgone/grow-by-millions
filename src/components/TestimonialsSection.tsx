import { useEffect, useState } from 'react';
import {
  TESTIMONIALS_SECTION_CONFIG,
  type TestimonialsSectionConfig,
} from '../config/testimonialsSectionConfig';
import { getAssetUrl } from '../utils/assets';

function getVisibleTestimonialCount(): 1 | 2 {
  if (typeof window === 'undefined') return 2;
  return window.innerWidth >= 768 ? 2 : 1;
}

function FiveStarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, idx) => (
        <svg
          key={idx}
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill={idx < rating ? '#E09100' : 'none'}
          stroke="#B46900"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M10 1.75L12.45 6.72L17.94 7.52L13.97 11.39L14.91 16.86L10 14.28L5.09 16.86L6.03 11.39L2.06 7.52L7.55 6.72L10 1.75Z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection({
  config = TESTIMONIALS_SECTION_CONFIG,
}: {
  config?: TestimonialsSectionConfig;
}) {
  const {
    id,
    eyebrow,
    heading,
    subheading,
    speechBubbleText,
    testimonials,
    media,
  } = config;

  const [visibleCount, setVisibleCount] = useState<1 | 2>(
    getVisibleTestimonialCount,
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleTestimonialCount());
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxTrackIndex = Math.max(0, testimonials.length - visibleCount);
  const trackIndex = Math.min(activeIndex, maxTrackIndex);

  const stepBy = (direction: -1 | 1) => {
    setActiveIndex((prev) =>
      Math.max(0, Math.min(testimonials.length - 1, prev + direction)),
    );
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  return (
    <section
      id={id}
      aria-labelledby="testimonials-section-heading"
      className="relative z-[1] w-full bg-[#F7BC76] scroll-mt-[72px] md:scroll-mt-[90px] overflow-hidden border-t border-black/10"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 xl:col-span-8 py-11 sm:py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:pl-14 lg:pr-6 flex flex-col justify-center">
          <div className="max-w-3xl">
            <div className="mb-3">
              <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-1.5">
                {eyebrow}
              </p>
              <h2
                id="testimonials-section-heading"
                className="font-sans text-[clamp(26px,3.6vw,44px)] leading-[1.12] tracking-tight font-extrabold text-black mb-1.5"
              >
                {heading}
              </h2>
              <p className="text-[clamp(14.5px,1.65vw,17px)] leading-[1.45] font-normal text-black/85 max-w-xl">
                {subheading}
              </p>
            </div>

            <div className="relative flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous testimonial"
                className="shrink-0 z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-black/15 text-black inline-flex items-center justify-center shadow-md transition-colors duration-200 hover:bg-black hover:text-[#F7BC76] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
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
                aria-label="Testimonials carousel. Use left and right arrow keys to step through client highlights."
                onKeyDown={handleTrackKeyDown}
                className="flex-1 min-w-0 overflow-hidden px-3 sm:px-5 py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 rounded-2xl"
              >
                <div
                  className="flex items-start gap-4 sm:gap-5 transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(calc(-${trackIndex} * ((100% + ${
                      visibleCount === 2 ? 20 : 16
                    }px) / ${visibleCount})), 0, 0)`,
                  }}
                >
                  {testimonials.map((item, index) => {
                    const isInView =
                      index >= trackIndex && index < trackIndex + visibleCount;
                    const isActive = index === activeIndex;

                    return (
                      <article
                        key={item.id}
                        tabIndex={isInView ? 0 : -1}
                        aria-hidden={!isInView}
                        onClick={() => setActiveIndex(index)}
                        data-draft-quote={item.isDraftQuote ? 'true' : 'false'}
                        style={{
                          width: `calc((100% - ${(visibleCount - 1) * 20}px) / ${visibleCount})`,
                        }}
                        className={`group shrink-0 relative z-0 isolate bg-white rounded-[18px] overflow-hidden p-4 sm:p-5 flex flex-col cursor-pointer shadow-[0_2px_10px_rgba(0,0,0,0.06)] translate-y-0 scale-100 transition-all duration-[280ms] ease-out will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B00]/50 hover:z-20 focus:z-20 hover:-translate-y-2 focus:-translate-y-2 hover:scale-[1.05] focus:scale-[1.05] hover:bg-[#FFF0C2] focus:bg-[#FFF0C2] hover:border-[#8A4B00]/25 focus:border-[#8A4B00]/25 hover:shadow-[0_22px_44px_-12px_rgba(0,0,0,0.28),0_10px_18px_-6px_rgba(0,0,0,0.14)] focus:shadow-[0_22px_44px_-12px_rgba(0,0,0,0.28),0_10px_18px_-6px_rgba(0,0,0,0.14)] ${
                          isActive
                            ? 'border border-black/25'
                            : 'border border-black/10'
                        } ${
                          isInView
                            ? 'opacity-100 pointer-events-auto'
                            : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <FiveStarRating rating={item.rating} />
                          <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#8A4B00]">
                            {item.serviceFocus}
                          </span>
                        </div>

                        <p className="text-[14px] leading-[1.5] font-normal text-black/85 mb-3">
                          {item.quote}
                        </p>

                        <div className="pt-2.5 border-t border-black/10">
                          <p className="font-sans text-[13px] sm:text-[13.5px] font-bold text-black transition-colors duration-[280ms] ease-out group-hover:text-[#8A4B00] group-focus:text-[#8A4B00]">
                            {item.businessLabel}
                          </p>
                        </div>

                        <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin] duration-[280ms] ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-2.5 group-focus:grid-rows-[1fr] group-focus:opacity-100 group-focus:mt-2.5">
                          <div className="overflow-hidden border-t border-black/10 pt-2">
                            <p className="text-[12.5px] leading-[1.45] font-normal text-[#8A4B00]">
                              {item.hoverDetail}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => stepBy(1)}
                disabled={activeIndex === testimonials.length - 1}
                aria-label="Next testimonial"
                className="shrink-0 z-20 w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-black/15 text-black inline-flex items-center justify-center shadow-md transition-colors duration-200 hover:bg-black hover:text-[#F7BC76] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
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

            <div
              className="flex items-center justify-center gap-2 mt-1"
              role="tablist"
              aria-label="Choose testimonial"
            >
              {testimonials.map((item, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View testimonial ${index + 1}: ${item.businessLabel}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'w-7 bg-black'
                        : 'w-2.5 bg-black/25 hover:bg-black/50'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#site-footer"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('site-footer')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center h-[50px] px-6 rounded-full bg-transparent text-[#111111] border border-[#111111]/45 font-sans text-[14px] font-bold whitespace-nowrap transition-colors duration-200 hover:border-[#111111] hover:bg-black/5 cursor-pointer"
              >
                Get my free Google Business Profile audit
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 xl:col-span-4 relative overflow-hidden flex items-end justify-end min-h-[340px] lg:min-h-[500px]">
          {media.imageUrl ? (
            <div className="relative w-full flex justify-end items-end">
              <div
                aria-hidden="true"
                className="animate-speech-float [animation:speechFloat_4.2s_ease-in-out_infinite] absolute left-4 sm:left-8 lg:left-0 top-6 sm:top-10 lg:top-12 z-10 max-w-[175px] bg-white border border-black/10 rounded-2xl px-4 py-3 shadow-md"
              >
                <p className="font-sans text-[13px] sm:text-[14px] leading-[1.35] font-bold text-[#8A4B00]">
                  {speechBubbleText}
                </p>
                <span className="absolute -right-1.5 top-5 w-3 h-3 bg-white border-t border-r border-black/10 rotate-45" />
              </div>

              <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[460px]">
                <img
                  src={getAssetUrl(media.imageUrl)}
                  alt={media.imageAlt}
                  className="w-full h-auto block select-none [mask-image:linear-gradient(to_right,transparent,black_55%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_55%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F7BC76,transparent_55%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2.2%] bg-[linear-gradient(to_bottom,#F7BC76,transparent)]"
                />
              </div>
            </div>
          ) : (
            <div className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] flex items-center justify-end py-8 lg:py-12 pl-5 sm:pl-8 lg:pl-10 pr-0">
              <div className="w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-l-2xl border border-r-0 border-dashed border-black/25 bg-[#F7BC76] flex flex-col items-center justify-center px-6 sm:px-10 text-center">
                <p className="font-sans text-[15px] sm:text-[17px] font-bold text-black mb-2">
                  Half-Face Character Area
                </p>
                <p className="text-[14px] sm:text-[15px] leading-[1.5] text-black/75 max-w-xs">
                  {media.placeholderLabel}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
