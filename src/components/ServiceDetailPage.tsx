import { useEffect } from 'react';
import {
  SERVICES_SECTION_CONFIG,
  type ServiceListItem,
} from '../config/servicesSectionConfig';
import { getAssetUrl } from '../utils/assets';
import { FooterSection } from './FooterSection';
import { Navbar } from './Navbar';
import { WhatsAppButton } from './WhatsAppButton';

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const service: ServiceListItem =
    SERVICES_SECTION_CONFIG.services.find((s) => s.id === serviceId) ??
    SERVICES_SECTION_CONFIG.services[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [serviceId]);

  const scrollToContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (service.ctaHref.startsWith('#/')) {
      window.location.hash = service.ctaHref;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => {
      document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleBackHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF6EE] text-black">
      <Navbar />

      <main className="pt-[92px] md:pt-[110px] pb-16 px-5 sm:px-8 md:px-10 lg:px-14">
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <div className="mb-6">
            <a
              href="#"
              onClick={handleBackHome}
              className="inline-flex items-center gap-2 font-sans text-[14px] font-bold text-[#8A4B00] hover:underline"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 15.5L7 10L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to What we do</span>
            </a>
          </div>

          {/* Service Detail Card */}
          <article className="bg-white border border-black/10 rounded-[24px] p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.06)] space-y-8">
            {/* Header info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-sans text-[13px] font-bold tracking-[0.08em] px-3 py-1 rounded-full bg-[#FAF6EE] text-[#8A4B00]">
                  Service {service.number}
                </span>
              </div>
              <h1 className="font-sans text-[clamp(28px,4vw,40px)] leading-[1.15] tracking-tight font-extrabold text-[#111111]">
                {service.title}
              </h1>
              <p className="text-[17px] sm:text-[18.5px] leading-[1.55] font-medium text-black/90">
                {service.outcomeLine}
              </p>
            </div>

            {/* Featured Image */}
            <div className="w-full rounded-[18px] overflow-hidden border border-black/10 aspect-video bg-[#F7BC76]">
              <img
                src={getAssetUrl(service.imageUrl)}
                alt={service.imageAlt}
                className="w-full h-full object-contain block select-none"
              />
            </div>

            {/* What you get & Deliverables (including matching keywords) */}
            <div className="space-y-6 pt-2">
              <h2 className="font-sans text-[22px] sm:text-[24px] font-bold text-[#111111]">
                What you get with {service.title}
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] font-normal text-black/80">
                Every deliverable for {service.title} is designed to be clear, practical, and built for everyday use. When you partner with us for {service.title}, our primary focus is ensuring your offering is fully equipped with professional deliverables.
              </p>

              <div className="space-y-3">
                <h3 className="font-sans text-[16px] font-bold text-[#8A4B00] uppercase tracking-wider">
                  Core Deliverables &amp; Keywords included:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF6EE] border border-black/10"
                    >
                      <span className="shrink-0 w-6 h-6 rounded-full bg-[#8A4B00] text-[#FFF0C2] inline-flex items-center justify-center text-xs font-bold">
                        ✓
                      </span>
                      <div>
                        <p className="font-sans text-[15px] font-bold text-[#111111]">
                          {item}
                        </p>
                        <p className="text-[13.5px] text-black/75">
                          Included as standard in our {service.title} scope.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 border-t border-black/10 flex flex-wrap items-center gap-4">
              <a
                href={service.ctaHref}
                onClick={scrollToContact}
                className="inline-flex items-center justify-center h-[52px] px-7 rounded-full bg-[#F7BC76] text-[#111111] border border-[#111111]/20 font-sans text-[15px] font-bold whitespace-nowrap shadow-sm transition-colors duration-200 hover:bg-[#ebb068] cursor-pointer"
              >
                {service.ctaLabel}
              </a>
            </div>
          </article>
        </div>
      </main>

      <FooterSection />
      <WhatsAppButton />
    </div>
  );
}
