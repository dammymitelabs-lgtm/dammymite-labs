import { motion } from 'framer-motion';
import { Search, PenTool, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description:
      'We discuss your goals, your business and your vision to plan the project in detail.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description:
      'We craft a beautiful, modern design that perfectly represents your brand and business.',
  },
  {
    icon: Wrench,
    title: 'Develop',
    description:
      'We build your website with clean, responsive code and smooth, reliable performance.',
  },
  {
    icon: CheckCircle2,
    title: 'Deliver',
    description:
      'We launch, refine and support your website so it delivers lasting results.',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-28" style={{ background: '#05070D' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
            How We Work
          </span>
          <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple, Straightforward Process
          </h2>
          <p className="mt-4 text-base text-white/55 sm:text-lg">
            From the first conversation to the final launch, we keep everything
            smooth and transparent.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-[#0C1530] to-[#070C1A] p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#087BFF]/30 bg-[#087BFF]/10 text-[#00C8F5]">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="font-family-[Space_Grotesk],sans-serif text-3xl font-bold text-white/15">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-family-[Space_Grotesk],sans-serif text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
