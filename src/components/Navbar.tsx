import { useState } from 'react';
import { HEADER_CONFIG } from '../config/headerConfig';
import { getAssetUrl } from '../utils/assets';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const { brand, navigation, cta } = HEADER_CONFIG;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full h-[72px] md:h-[90px] bg-[#F7BC76]/95 backdrop-blur-md border-b border-black/10 px-5 sm:px-8 lg:px-14 flex justify-between items-center">
        <a
          href={brand.homeHref}
          onClick={() => setMenuOpen(false)}
          className="flex items-center shrink-0"
        >
          {brand.logoUrl ? (
            <img
              src={getAssetUrl(brand.logoUrl)}
              alt={brand.logoAlt}
              className="h-9 sm:h-11 md:h-12 w-auto object-contain"
            />
          ) : (
            <span className="font-sans text-[21px] sm:text-[24px] lg:text-[26px] font-extrabold tracking-tight text-black whitespace-nowrap">
              {brand.name}
            </span>
          )}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center md:gap-5 lg:gap-8"
        >
          {navigation.map(({ id, label, href, pendingDestination }) => (
            <a
              key={id}
              href={href}
              data-pending-destination={pendingDestination}
              onClick={(e) => handleNavLinkClick(e, href)}
              className="font-sans text-[16px] lg:text-[18px] font-semibold text-black whitespace-nowrap hover:opacity-60 transition-opacity"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={cta.href}
          data-pending-destination={cta.pendingDestination}
          onClick={(e) => handleNavLinkClick(e, cta.href)}
          className="hidden md:inline-flex items-center justify-center rounded-full border border-black px-5 py-2.5 font-sans text-[15px] lg:text-[16px] font-bold text-black whitespace-nowrap hover:bg-black hover:text-[#F7BC76] transition-colors duration-200 shrink-0"
        >
          {cta.label}
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-[#F7BC76]/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-7 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {navigation.map(({ id, label, href, pendingDestination }) => (
          <a
            key={id}
            href={href}
            data-pending-destination={pendingDestination}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleNavLinkClick(e, href)}
            className="font-sans text-[28px] font-semibold text-black hover:opacity-60 transition-opacity"
          >
            {label}
          </a>
        ))}
        <a
          href={cta.href}
          data-pending-destination={cta.pendingDestination}
          tabIndex={menuOpen ? 0 : -1}
          onClick={(e) => handleNavLinkClick(e, cta.href)}
          className="inline-flex items-center justify-center rounded-full border border-black px-7 py-3 font-sans text-[22px] font-bold text-black hover:bg-black hover:text-[#F7BC76] transition-colors duration-200 mt-2"
        >
          {cta.label}
        </a>
      </div>
    </>
  );
}
