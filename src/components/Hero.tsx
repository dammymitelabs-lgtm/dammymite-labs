import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Layers, Navigation } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, ease: 'easeOut' as const },
};

const features = [
  { icon: Monitor, label: 'Responsive Design' },
  { icon: Layers, label: 'Thoughtful Details' },
  { icon: Navigation, label: 'Made for People' },
];

export default function Hero() {
  // Users who prefer reduced motion get the poster frame instead of the video
  const [motionOk, setMotionOk] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotionOk(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section id="home" className="relative bg-[#F0F2FF]">
      <div className="grid items-stretch lg:grid-cols-[1.04fr_1fr]">
        {/* ---------------- Copy panel ---------------- */}
        <div className="relative flex flex-col justify-center px-5 pb-16 pt-32 sm:px-10 lg:pb-24 lg:pt-36 lg:pl-14 lg:pr-10 lg:rounded-bl-[28px]">
          <motion.div {...fadeUp} className="w-full max-w-[720px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-11 rounded-full bg-[#087BFF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5B667A] sm:text-[13px]">
                Website Designer &amp; Developer
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-7 max-w-[16ch] font-family-[Space_Grotesk],sans-serif text-[38px] font-bold leading-[1.06] tracking-[-0.02em] text-[#12192B] sm:text-[52px] lg:text-[58px]">
              I design &amp; develop
              <br />
              <span className="text-[#087BFF]">digital experiences</span>
              <br />
              that drive results.
            </h1>

            {/* Paragraph */}
            <p className="mt-6 max-w-[560px] text-[15px] leading-[1.75] text-[#58647A] sm:text-[17px]">
              I create modern, responsive, and user-friendly websites that help
              businesses, brands, and individuals establish a powerful online
              presence and grow their digital identity.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#087BFF] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_30px_-10px_rgba(8,123,255,0.65)] transition-all hover:bg-[#0069db] hover:shadow-[0_16px_36px_-10px_rgba(8,123,255,0.8)]"
              >
                View My Work
                <ArrowUpRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-xl border border-[#D9DEE9] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#12192B] transition-all hover:border-[#087BFF]/40 hover:text-[#087BFF]"
              >
                Let&rsquo;s Work Together
                <ArrowUpRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Feature chips */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
              {features.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4EAFF]">
                    <item.icon className="h-[19px] w-[19px] text-[#3269E8]" strokeWidth={2.1} />
                  </span>
                  <span className="text-[15px] font-semibold text-[#1E2A47]">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ---------------- Video panel ---------------- */}
        <div className="relative flex items-end justify-center overflow-hidden bg-white lg:rounded-br-[28px]">
          {/* Video background — trimmed clean version (ending promo text removed).
              Shown at its native 5:4 ratio so the 720x576 source is never upscaled. */}
          <div className="relative w-full">
            {motionOk ? (
              <video
                className="block aspect-square w-full object-cover object-center"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/hero-poster.jpg"
                disablePictureInPicture
                disableRemotePlayback
                aria-hidden="true"
              >
                <source src="/hero-bg.mp4" type="video/mp4" />
              </video>
            ) : (
              <img
                src="/hero-poster.jpg"
                alt=""
                aria-hidden="true"
                className="block aspect-square w-full object-cover object-center"
              />
            )}

            {/* Floating badge */}
            <div className="absolute bottom-5 left-5 z-10 flex h-[138px] w-[138px] flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#087BFF] to-[#3E97FF] px-4 text-center shadow-[0_20px_45px_-12px_rgba(8,123,255,0.65)] sm:h-[150px] sm:w-[150px]">
              <span className="mb-2 flex h-3 w-3 items-center justify-center rounded-full bg-[#7CE8A0] shadow-[0_0_0_4px_rgba(124,232,160,0.25)]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-white">
                Projects
              </span>
              <span className="mt-1.5 text-[13px] font-medium leading-[1.35] text-white/95 sm:text-[14px]">
                Available for
                <br />
                new projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
