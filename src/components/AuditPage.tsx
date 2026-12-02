import { useState } from 'react';
import { FooterSection } from './FooterSection';
import { Navbar } from './Navbar';
import { WhatsAppButton } from './WhatsAppButton';

export function AuditPage() {
  const [business, setBusiness] = useState('');
  const [mapLocation, setMapLocation] = useState('');
  const [issues, setIssues] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:chhavi@growbymillions.com?subject=Google%20Business%20Profile%20Audit%20Request%20-%20${encodeURIComponent(
    business || 'Business Audit',
  )}&body=Business%20Name:%20${encodeURIComponent(business)}%0AMaps%20Link/Location:%20${encodeURIComponent(
    mapLocation,
  )}%0ACurrent%20Ranking%20/%20Issues:%20${encodeURIComponent(
    issues,
  )}%0AEmail:%20${encodeURIComponent(email)}`;

  const handleBackHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FAF6EE] text-black">
      <Navbar />

      <main className="pt-[92px] md:pt-[110px] pb-16 px-5 sm:px-8 md:px-10 lg:px-14">
        <div className="max-w-2xl mx-auto">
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
              <span>Back to home</span>
            </a>
          </div>

          <div className="bg-white border border-black/10 rounded-[24px] p-6 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.06)] space-y-6">
            <div>
              <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-1.5">
                Free Expert Audit
              </p>
              <h1 className="font-sans text-[clamp(26px,3.5vw,36px)] leading-[1.15] tracking-tight font-extrabold text-[#111111] mb-2">
                Google Business Profile Audit Request
              </h1>
              <p className="text-[15px] sm:text-[16px] text-black/80">
                Provide your business details and location so Chhavi can analyze your Google Maps ranking and review your profile.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="Your business name"
                    className="w-full h-[48px] px-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00]"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    Google Maps Link or Location
                  </label>
                  <input
                    type="text"
                    required
                    value={mapLocation}
                    onChange={(e) => setMapLocation(e.target.value)}
                    placeholder="Paste Google Maps link or City/Address"
                    className="w-full h-[48px] px-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00]"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    Current Ranking / Issues or Goals
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={issues}
                    onChange={(e) => setIssues(e.target.value)}
                    placeholder="e.g. Not showing up in local map pack for our main keyword..."
                    className="w-full p-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00] resize-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-[48px] px-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-[52px] w-full rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[15px] font-bold hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] transition-all cursor-pointer"
                  >
                    Request Free GBP Audit
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 py-4">
                <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-black/15 space-y-2">
                  <p className="font-sans text-[16px] font-bold text-[#8A4B00]">
                    Audit Request Details Recorded:
                  </p>
                  <p className="text-[14.5px] text-black/85"><strong>Business Name:</strong> {business}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Maps Link / Location:</strong> {mapLocation}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Current Ranking / Issues:</strong> {issues}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Email:</strong> {email}</p>
                </div>

                <div className="space-y-3">
                  <p className="text-[14px] text-black/75">
                    Click below to open your email client and send these audit details directly to Chhavi at <strong>chhavi@growbymillions.com</strong>:
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center h-[52px] w-full rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[15px] font-bold hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] transition-all cursor-pointer"
                  >
                    Open Email to Send Audit Request
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <FooterSection />
      <WhatsAppButton />
    </div>
  );
}
