import { useEffect, useState } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { ScrubVideoBackground } from './ScrubVideoBackground';

const HERO_PROMPT =
  "You're good at what you do. Do enough people know about it?\n\nLet's get your business noticed.";

export function HeroSection() {
  const { displayed, done } = useTypewriter(HERO_PROMPT, 38, 600);
  const [ctasVisible, setCtasVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCtasVisible(true);
    }, 400);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const scrollToFooter = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document
      .getElementById('site-footer')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] lg:h-screen w-full overflow-hidden bg-[#F7BC76] flex flex-col justify-start pt-[84px] sm:pt-[96px] pb-10 lg:pt-0 lg:pb-0 lg:justify-center px-5 sm:px-8 md:px-10 lg:px-14"
    >
      <div className="max-w-[380px] sm:max-w-[430px] xl:max-w-[460px] relative z-10">
        <p className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#8A4B00] mb-2 sm:mb-3">
          Grow by Millions · Visibility &amp; AI-Assisted Marketing
        </p>

        <h1 className="mb-3 sm:mb-5 font-sans text-[clamp(24px,6.8vw,40px)] leading-[1.12] tracking-tight font-extrabold text-black">
          You build the business.
          <br />
          We build the visibility.
        </h1>

        <p className="text-black mb-4 sm:mb-6 text-[clamp(16px,4.2vw,24px)] leading-[1.35] font-normal min-h-[48px] whitespace-pre-line">
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-[blink_1s_step-end_infinite]"
            />
          )}
        </p>

        <div
          className={`transition-[opacity,transform] duration-[400ms] ease-[ease] ${
            ctasVisible
              ? 'opacity-100 translate-y-0'
              : 'max-lg:opacity-100 max-lg:translate-y-0 opacity-0 translate-y-[8px]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-4">
            <a
              href="#site-footer"
              onClick={scrollToFooter}
              className="inline-flex items-center justify-center h-[52px] px-6 rounded-full bg-[#F7BC76] text-[#111111] border-2 border-[#111111] shadow-[0_3px_0_#111111] font-sans text-[14px] sm:text-[15px] font-bold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#111111] cursor-pointer"
            >
              Book a free 15-minute call
            </a>

            <a
              href="#site-footer"
              onClick={scrollToFooter}
              className="inline-flex items-center justify-center h-[50px] px-5 rounded-full bg-transparent text-[#111111] border border-[#111111]/45 font-sans text-[13.5px] sm:text-[14.5px] font-bold whitespace-nowrap transition-colors duration-200 hover:border-[#111111] hover:bg-black/5 cursor-pointer"
            >
              Get my free Google Business Profile audit
            </a>
          </div>

          <p className="font-sans text-[12px] sm:text-[12.5px] leading-[1.45] font-medium text-black/75">
            For owner-operated businesses · Branding, Local SEO, Slides, Paid
            Ads, and AI workflows with ChatGPT, Claude, Google AI Studio &amp;
            Kling AI.
          </p>
        </div>
      </div>

      <div className="w-full max-w-[350px] mx-auto mt-6 sm:mt-8 rounded-[18px] overflow-hidden border border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.06)] aspect-[16/10] sm:aspect-video relative bg-[#F7BC76] lg:contents">
        <ScrubVideoBackground />
      </div>
    </section>
  );
}
