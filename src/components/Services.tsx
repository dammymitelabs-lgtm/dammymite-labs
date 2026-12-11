import { motion } from 'framer-motion';
import {
  Palette,
  Code2,
  MousePointer2,
  ShoppingBag,
  Rocket,
  Smartphone,
} from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'Website Design',
    description:
      'Beautiful, modern and professional designs crafted around your brand, your audience and your goals.',
  },
  {
    icon: Code2,
    title: 'Website Development',
    description:
      'Clean, fast and reliable code that brings your design to life with smooth, flawless performance.',
  },
  {
    icon: MousePointer2,
    title: 'UI/UX Design',
    description:
      'Carefully arranged interfaces and smooth user experiences that keep visitors engaged and converting.',
  },
  {
    icon: ShoppingBag,
    title: 'E-commerce Website',
    description:
      'Professional online stores with simple navigation and an impressive, seamless shopping experience.',
  },
  {
    icon: Rocket,
    title: 'Landing Pages',
    description:
      'Visually appealing, high-converting landing pages that communicate your message in seconds.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Development',
    description:
      'Websites that work beautifully across desktop, tablet and mobile devices — every single time.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28"
      style={{ background: '#05070D' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
            Services
          </span>
          <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What We Can Do For You
          </h2>
          <p className="mt-4 text-base text-white/55 sm:text-lg">
            Full-service web design and development, from the first sketch to the
            final launch and beyond.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0C1530] to-[#070C1A] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#087BFF]/50 hover:shadow-[0_24px_70px_-20px_rgba(8,123,255,0.55)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#087BFF]/10 blur-2xl transition-opacity duration-300 group-hover:bg-[#00C8F5]/15"
              />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#087BFF]/10 text-[#00C8F5]">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-5 font-family-[Space_Grotesk],sans-serif text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/55">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
