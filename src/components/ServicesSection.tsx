import { useState } from 'react';
import {
  SERVICES_SECTION_CONFIG,
  type ServicesSectionConfig,
} from '../config/servicesSectionConfig';
import { getAssetUrl } from '../utils/assets';

export function ServicesSection({
  config = SERVICES_SECTION_CONFIG,
}: {
  config?: ServicesSectionConfig;
}) {
  const {
    id,
    eyebrow,
    heading,
    subheading,
    bottomCtaLabel,
    bottomCtaHref,
    services,
  } = config;

  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? '');

  const activeService =
    services.find((item) => item.id === activeId) ?? services[0];

  const scrollToHref = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith('#/')) {
      event.preventDefault();
      window.location.hash = href;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (!href.startsWith('#')) return;
    event.preventDefault();
    document
      .getElementById(href.slice(1))
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChipClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    serviceId: string,
  ) => {
    event.preventDefault();
    window.location.hash = `#/services/${serviceId}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <section
      id={id}
      aria-labelledby="services-section-heading"
      className="relative z-[1] w-full bg-[#FAF6EE] scroll-mt-[72px] md:scroll-mt-[90px] border-t border-black/10 py-12 sm:py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-14"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-7 sm:mb-9">
          {eyebrow && (
            <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-1.5">
              {eyebrow}
            </p>
          )}
          <h2
            id="services-section-heading"
            className="font-sans text-[clamp(26px,3.6vw,42px)] leading-[1.12] tracking-tight font-extrabold text-[#111111] mb-2"
          >
            {heading}
          </h2>
          <p className="text-[clamp(15px,1.7vw,18px)] leading-[1.45] font-normal text-black/80">
            {subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          <div
            role="tablist"
            aria-label="Service topics"
            className="lg:col-span-5 border-y border-black/15 divide-y divide-black/15"
          >
            {services.map((service) => {
              const isActive = service.id === activeService?.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="active-service-panel"
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`w-full py-3.5 sm:py-4 px-3 sm:px-4 flex items-center justify-between gap-3 text-left transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4B00]/50 ${
                    isActive
                      ? 'bg-white text-[#111111]'
                      : 'bg-transparent text-black/60 hover:text-[#111111] hover:bg-white/55'
                  }`}
                >
                  <div className="flex items-baseline gap-3 sm:gap-4 min-w-0">
                    <span
                      className={`font-sans text-[12px] font-bold tracking-[0.08em] shrink-0 transition-colors duration-200 ${
                        isActive ? 'text-[#8A4B00]' : 'text-black/45'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="font-sans text-[15px] sm:text-[16.5px] leading-[1.3] font-bold truncate">
                      {service.title}
                    </span>
                  </div>

                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className={`shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-[#8A4B00] translate-x-0 opacity-100'
                        : 'text-black/35 -translate-x-0.5 opacity-60'
                    }`}
                  >
                    <path
                      d="M5.5 3.5L10.5 8L5.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          {activeService && (
            <div
              id="active-service-panel"
              role="tabpanel"
              aria-live="polite"
              className="lg:col-span-7 bg-white border border-black/10 rounded-[20px] p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.06)] lg:min-h-[540px] flex flex-col justify-between gap-5"
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="w-full rounded-[14px] overflow-hidden border border-black/10 aspect-video bg-[#F7BC76]">
                  <img
                    src={getAssetUrl(activeService.imageUrl)}
                    alt={activeService.imageAlt}
                    className="w-full h-full object-contain block select-none"
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-sans text-[12px] font-bold tracking-[0.08em] text-[#8A4B00]">
                      {activeService.number}
                    </span>
                    <h3 className="font-sans text-[20px] sm:text-[24px] leading-[1.2] tracking-tight font-extrabold text-[#111111]">
                      {activeService.title}
                    </h3>
                  </div>

                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.5] font-normal text-black/85">
                    {activeService.outcomeLine}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeService.deliverables.map((chip) => (
                    <a
                      key={chip}
                      href={`#/services/${activeService.id}`}
                      onClick={(e) => handleChipClick(e, activeService.id)}
                      className="inline-flex items-center rounded-lg bg-[#FAF6EE] border border-black/10 px-3 py-1.5 font-sans text-[12.5px] sm:text-[13px] font-semibold text-[#111111] hover:bg-[#F7BC76]/30 hover:border-[#8A4B00]/40 transition-colors cursor-pointer"
                    >
                      {chip}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={activeService.ctaHref}
                  onClick={(e) => scrollToHref(e, activeService.ctaHref)}
                  className="inline-flex items-center justify-center h-[48px] px-5 rounded-full bg-transparent text-[#111111] border border-[#111111]/45 font-sans text-[14px] font-bold whitespace-nowrap transition-colors duration-200 hover:border-[#111111] hover:bg-black/5 cursor-pointer"
                >
                  {activeService.ctaLabel}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 relative z-20 pointer-events-auto">
          <a
            href={bottomCtaHref}
            onClick={(e) => scrollToHref(e, bottomCtaHref)}
            className="inline-flex items-center justify-center h-[52px] px-7 rounded-full bg-[#F7BC76] text-[#111111] border border-[#111111]/20 font-sans text-[15px] font-bold whitespace-nowrap shadow-sm transition-colors duration-200 hover:bg-[#ebb068] cursor-pointer pointer-events-auto"
          >
            {bottomCtaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
