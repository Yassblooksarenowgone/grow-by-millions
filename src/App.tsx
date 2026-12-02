/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AuditPage } from './components/AuditPage';
import { ClientsSection } from './components/ClientsSection';
import { ContactPage } from './components/ContactPage';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhatsTrendingSection } from './components/WhatsTrendingSection';

// You can reorder, move, add, or delete homepage frames here by moving the lines up or down.
const HOMEPAGE_FRAMES = [
  { id: 'hero', Component: HeroSection },
  { id: 'clients', Component: ClientsSection },
  { id: 'services', Component: ServicesSection },
  { id: 'testimonials', Component: TestimonialsSection },
  { id: 'whats-trending', Component: WhatsTrendingSection },
  { id: 'footer', Component: FooterSection },
] as const;

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentHash.startsWith('#/contact')) {
    return <ContactPage />;
  }

  if (currentHash.startsWith('#/google-business-profile-audit')) {
    return <AuditPage />;
  }

  const serviceMatch = currentHash.match(/^#\/services\/(.+)$/);
  if (serviceMatch && serviceMatch[1]) {
    return <ServiceDetailPage serviceId={serviceMatch[1]} />;
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F7BC76]">
      <Navbar />
      <main>
        {HOMEPAGE_FRAMES.map(({ id, Component }) => (
          <Component key={id} />
        ))}
      </main>
      <WhatsAppButton />
    </div>
  );
}
