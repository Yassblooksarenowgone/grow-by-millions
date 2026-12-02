import { useEffect, useState } from 'react';
import {
  FOOTER_CONFIG,
  type FooterConfig,
  type FooterPolicyItem,
} from '../config/footerConfig';

export function FooterSection({
  config = FOOTER_CONFIG,
}: {
  config?: FooterConfig;
}) {
  const {
    id,
    brandName,
    tagline,
    seoDescription,
    aboutUsSummary,
    navigationLinks,
    contactEmail,
    whatsappLabel,
    policies,
    sitemapLinks,
    copyrightName,
  } = config;

  const [selectedPolicy, setSelectedPolicy] = useState<FooterPolicyItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedPolicy) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPolicy(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedPolicy]);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    document
      .getElementById(href.slice(1))
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id={id}
      className="relative z-[1] w-full bg-[#F7BC76] border-t border-black/15 py-12 sm:py-14 md:py-16 px-5 sm:px-8 md:px-10 lg:px-14 text-black"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 pb-9 border-b border-black/15">
          <div className="md:col-span-4 space-y-3">
            <a
              href="/"
              className="inline-block font-sans text-[22px] sm:text-[24px] font-extrabold tracking-tight text-black"
            >
              {brandName}
            </a>
            <p className="text-[15px] sm:text-[16px] leading-[1.5] font-bold text-black">
              {tagline}
            </p>
            <p className="text-[14px] leading-[1.6] font-normal text-black/80 max-w-sm">
              {seoDescription}
            </p>
          </div>

          <div id="footer-about-panel" className="md:col-span-3 space-y-2.5">
            <p className="font-sans text-[13px] font-bold uppercase tracking-wider text-black/65">
              About Us
            </p>
            <p className="text-[14px] leading-[1.55] font-normal text-black/85">
              {aboutUsSummary}
            </p>
            <nav
              aria-label="Footer navigation"
              className="pt-1 flex flex-col gap-2"
            >
              {navigationLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="w-fit font-sans text-[15px] font-semibold text-black hover:opacity-65 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2.5">
            <p className="font-sans text-[13px] font-bold uppercase tracking-wider text-black/65">
              Policies
            </p>
            {policies.map((policy) => (
              <button
                key={policy.id}
                type="button"
                onClick={() => setSelectedPolicy(policy)}
                className="w-fit text-left font-sans text-[15px] font-semibold text-black hover:opacity-65 transition-opacity cursor-pointer"
              >
                {policy.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="font-sans text-[13px] font-bold uppercase tracking-wider text-black/65">
              Contact Us
            </p>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = '#/contact';
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="w-fit inline-flex items-center justify-center h-[50px] px-5 rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[14px] font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] cursor-pointer"
            >
              Book a free 15-minute call
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="w-fit font-sans text-[14px] font-semibold text-black underline underline-offset-4 hover:opacity-65 transition-opacity break-all"
            >
              Get in Touch: {contactEmail}
            </a>
            <button
              type="button"
              data-whatsapp-pending="true"
              aria-label="Contact via WhatsApp"
              className="w-fit inline-flex items-center gap-2 rounded-full border border-black px-4 py-1.5 font-sans text-[14px] font-bold text-black hover:bg-black hover:text-[#F7BC76] transition-colors duration-200 cursor-pointer"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 32 32"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.004 3C8.834 3 3 8.834 3 16.004c0 2.573.753 5.05 2.176 7.175L3.63 28.84l5.822-1.525A12.94 12.94 0 0 0 16.004 29C23.174 29 29 23.174 29 16.004 29 8.834 23.174 3 16.004 3Zm7.575 18.436c-.317.893-1.858 1.698-2.567 1.797-.655.092-1.482.131-2.392-.152-.55-.175-1.258-.411-2.164-.803-3.805-1.644-6.29-5.479-6.481-5.733-.19-.253-1.547-2.06-1.547-3.93 0-1.87.977-2.79 1.324-3.17.347-.38.758-.475 1.01-.475.253 0 .506.003.727.013.233.011.546-.089.854.651.317.76 1.077 2.63 1.172 2.821.095.19.158.412.032.665-.127.253-.19.412-.38.634-.19.222-.4.496-.57.665-.19.19-.388.396-.167.776.222.38.985 1.624 2.114 2.63 1.452 1.294 2.677 1.695 3.057 1.885.38.19.602.158.823-.095.222-.253.95-1.109 1.203-1.489.253-.38.506-.317.854-.19.348.127 2.214 1.045 2.594 1.235.38.19.633.285.728.443.095.159.095.918-.222 1.811Z" />
              </svg>
              <span>{whatsappLabel}</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] sm:text-[14px] font-normal text-black/80">
          <p>
            &copy; {copyrightName}. All rights reserved.
          </p>

          <nav
            aria-label="Site sections sitemap"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5"
          >
            <span className="font-bold text-black/70">Sitemap:</span>
            {sitemapLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="text-black/80 hover:text-black underline-offset-4 hover:underline transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {selectedPolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-dialog-title"
          className="fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-5"
          onClick={() => setSelectedPolicy(null)}
        >
          <div
            className="bg-white border border-black/15 rounded-[18px] max-w-md w-full p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="policy-dialog-title"
              className="font-sans text-[21px] leading-[1.2] font-extrabold text-black mb-3"
            >
              {selectedPolicy.label}
            </h3>
            <p className="text-[15px] leading-[1.6] font-normal text-black/85 mb-6">
              {selectedPolicy.placeholderText}
            </p>
            <button
              type="button"
              onClick={() => setSelectedPolicy(null)}
              className="inline-flex items-center justify-center rounded-full border border-black px-5 py-2 font-sans text-[14px] font-bold text-black hover:bg-black hover:text-[#F7BC76] transition-colors duration-200 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
