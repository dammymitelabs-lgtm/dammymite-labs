import { Mail, Globe, Share2, Send } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
];

const serviceLinks = [
  'Website Design',
  'Website Development',
  'UI/UX Design',
  'E-commerce Websites',
  'Landing Pages',
];

export default function Footer() {
  return (
    <footer
      className="relative border-t border-white/5 py-14"
      style={{
        background:
          'radial-gradient(ellipse 60% 100% at 50% 100%, rgba(8,123,255,0.08), transparent 60%), #05070D',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="max-w-xs">
            <a href="#home" className="block">
              <img
                src="/logo.png"
                alt="DAMMYMITE LABS logo"
                className="h-8 w-auto"
                loading="lazy"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Website Design &amp; Development that helps businesses establish a
              powerful online presence and grow.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-family-[Space_Grotesk],sans-serif text-sm font-semibold uppercase tracking-wider text-white/80">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#00C8F5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-family-[Space_Grotesk],sans-serif text-sm font-semibold uppercase tracking-wider text-white/80">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 transition-colors hover:text-[#00C8F5]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-family-[Space_Grotesk],sans-serif text-sm font-semibold uppercase tracking-wider text-white/80">
              Contact
            </h4>
            <a
              href="mailto:hello@dammymitelabs.com"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-[#00C8F5]"
            >
              <Mail className="h-4 w-4" />
              hello@dammymitelabs.com
            </a>
            <div className="mt-5 flex gap-3">
              {[Globe, Share2, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all hover:border-[#00C8F5]/50 hover:text-[#00C8F5]"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} DAMMYMITE LABS. All rights reserved.
          </p>
          <p className="font-family-[JetBrains_Mono,monospace] text-xs text-white/35">
            DESIGN. BUILD. GROW.
          </p>
        </div>
      </div>
    </footer>
  );
}
