import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const highlights = [
  'Modern, professional designs that represent your business perfectly',
  'Fast, fully responsive websites that work on every device',
  'Clean code and smooth performance from start to finish',
  'Clear communication and dedication to every detail',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 sm:py-28"
      style={{
        background:
          'radial-gradient(ellipse 50% 50% at 100% 50%, rgba(0,200,245,0.08), transparent 60%), #05070D',
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Visual panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0C1530] to-[#070C1A] p-10">
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '150+', label: 'Projects Completed' },
                { value: '50+', label: 'Clients Served' },
                { value: '98%', label: 'Satisfaction Rate' },
                { value: '5.0', label: 'Average Rating' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="font-family-[Space_Grotesk],sans-serif text-3xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-3 rounded-2xl border border-[#087BFF]/20 bg-[#087BFF]/5 px-6 py-5 text-center">
              <p className="font-family-[Space_Grotesk],sans-serif text-lg font-semibold text-white">
                DESIGN. BUILD. GROW.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="order-1 lg:order-2"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
            About DAMMYMITE LABS
          </span>
          <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Partner for a Powerful Online Presence
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/55 sm:text-lg">
            DAMMYMITE LABS is a web design and development studio focused on
            delivering modern, responsive and high-performing digital experiences.
            From the initial discussion to the final delivery, we bring your vision
            to life with creativity, professionalism and a relentless attention to
            detail — helping your business stand out and grow online.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#087BFF] to-[#00C8F5]">
                  <Check className="h-3 w-3 text-white" />
                </span>
                <span className="text-sm text-white/70">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
