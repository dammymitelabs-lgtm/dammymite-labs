import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const sectionIds = links.map((l) => l.href.replace('#', ''));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      // Switch to the dark glass bar once the light hero has been scrolled past
      const hero = document.getElementById('home');
      const threshold = hero ? Math.max(hero.offsetHeight - 64, 320) : 640;
      setScrolled(window.scrollY > threshold);

      // Active section (scroll-spy)
      const pos = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const light = !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        light
          ? 'border-b border-[#12192B]/5 bg-[#F8F9FF]/90 backdrop-blur-xl'
          : 'border-b border-white/5 bg-[#05070D]/80 backdrop-blur-xl'
      }`}
    >
      <nav className="flex items-center justify-between px-5 py-4 sm:px-10 lg:px-14">
        {/* Logo lockup */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/logo-mark.png"
            alt="DAMMYMITE LABS logo"
            className="h-10 w-10 rounded-xl object-cover shadow-[0_6px_18px_-6px_rgba(8,123,255,0.7)]"
            loading="eager"
          />
          <span className="flex flex-col leading-none">
            <span className="font-family-[Space_Grotesk],sans-serif text-[15px] font-bold uppercase tracking-[0.02em] sm:text-[17px]">
              <span className={light ? 'text-[#12192B]' : 'text-white'}>Dammymite</span>{' '}
              <span className={light ? 'text-[#087BFF]' : 'text-[#00C8F5]'}>Labs</span>
            </span>
            <span
              className={`mt-1 text-[9px] font-medium uppercase tracking-[0.32em] ${
                light ? 'text-[#8A93A6]' : 'text-white/45'
              }`}
            >
              Design. Build. Grow.
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[14px] font-medium transition-colors ${
                  light
                    ? isActive
                      ? 'text-[#12192B]'
                      : 'text-[#616B79] hover:text-[#12192B]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/60 hover:text-[#00C8F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#087BFF]" />
                )}
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-[#087BFF] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_-12px_rgba(8,123,255,0.9)] transition-all hover:bg-[#0069db] hover:shadow-[0_16px_32px_-12px_rgba(8,123,255,1)]"
          >
            Let&rsquo;s Talk
            <ArrowUpRight className="h-[17px] w-[17px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden ${
            light
              ? 'border-[#12192B]/10 bg-white/70 text-[#12192B]'
              : 'border-white/10 bg-white/5 text-white/80'
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className={`border-t px-5 py-5 backdrop-blur-xl lg:hidden ${
            light
              ? 'border-[#12192B]/5 bg-[#F7F8FF]/95 text-[#12192B]'
              : 'border-white/5 bg-[#05070D]/95'
          }`}
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                  light
                    ? 'text-[#4A5568] hover:bg-[#087BFF]/10 hover:text-[#087BFF]'
                    : 'text-white/75 hover:bg-white/5 hover:text-[#00C8F5]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#087BFF] px-5 py-3.5 text-[15px] font-semibold text-white"
            >
              Let&rsquo;s Talk
              <ArrowUpRight className="h-[17px] w-[17px]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
