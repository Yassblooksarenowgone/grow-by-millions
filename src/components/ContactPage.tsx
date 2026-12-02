import { useState } from 'react';
import { FooterSection } from './FooterSection';
import { Navbar } from './Navbar';
import { WhatsAppButton } from './WhatsAppButton';

export function ContactPage() {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const initialService = params.get('service') || '';

  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState(initialService);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:chhavi@growbymillions.com?subject=Inquiry%20-%20${encodeURIComponent(
    need || 'General Inquiry',
  )}&body=Name:%20${encodeURIComponent(name)}%0ABusiness:%20${encodeURIComponent(
    business,
  )}%0AEmail:%20${encodeURIComponent(email)}%0AWhat%20they%20need:%20${encodeURIComponent(
    need,
  )}`;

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
                Let's Connect
              </p>
              <h1 className="font-sans text-[clamp(26px,3.5vw,36px)] leading-[1.15] tracking-tight font-extrabold text-[#111111] mb-2">
                Book a free 15-minute call
              </h1>
              <p className="text-[15px] sm:text-[16px] text-black/80">
                Fill in your details below and tell us what you need. We'll get back to you promptly.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-[48px] px-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00]"
                  />
                </div>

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

                <div>
                  <label className="block font-sans text-[14px] font-bold text-black mb-1.5">
                    What You Need / Service Requested
                  </label>
                  <input
                    type="text"
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    placeholder="e.g. Presentation Design and Storytelling"
                    className="w-full h-[48px] px-4 rounded-xl border border-black/20 bg-[#FAF6EE] text-[15px] text-black focus:outline-none focus:border-[#8A4B00]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-[52px] w-full rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[15px] font-bold hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] transition-all cursor-pointer"
                  >
                    Submit Details
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 py-4">
                <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-black/15 space-y-2">
                  <p className="font-sans text-[16px] font-bold text-[#8A4B00]">
                    Details Recorded Successfully:
                  </p>
                  <p className="text-[14.5px] text-black/85"><strong>Name:</strong> {name}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Business:</strong> {business}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Email:</strong> {email}</p>
                  <p className="text-[14.5px] text-black/85"><strong>Need:</strong> {need || 'General Inquiry'}</p>
                </div>

                <div className="space-y-3">
                  <p className="text-[14px] text-black/75">
                    Click below to open your email client and send these details directly to Chhavi at <strong>chhavi@growbymillions.com</strong>:
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center h-[52px] w-full rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[15px] font-bold hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] transition-all cursor-pointer"
                  >
                    Open Email to Send Details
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
