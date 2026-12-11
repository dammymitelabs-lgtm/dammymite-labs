import { Star } from 'lucide-react';
import { testimonials, testimonialSectionConfig } from '../data/testimonials';

/** Swatches for the elegant client avatars (electric blue → cyan palette). */
const AVATAR_GRADIENTS: Array<[string, string]> = [
  ['#087BFF', '#00C8F5'],
  ['#00C8F5', '#087BFF'],
  ['#1D4ED8', '#22D3EE'],
  ['#0E7490', '#087BFF'],
  ['#2563EB', '#06B6D4'],
  ['#0891B2', '#3B82F6'],
  ['#1E40AF', '#00C8F5'],
  ['#0F766E', '#0EA5E9'],
  ['#1D4ED8', '#00C8F5'],
  ['#087BFF', '#22D3EE'],
];

const GOLD = '#F7C948';

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`h-4 w-4 ${index < rating ? 'fill-current' : 'fill-white/15'}`}
          style={{ color: GOLD }}
        />
      ))}
    </div>
  );
}

function Avatar({ name, id }: { name: string; id: number }) {
  const [from, to] = AVATAR_GRADIENTS[id % AVATAR_GRADIENTS.length];

  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white shadow-lg ring-1 ring-white/15"
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {getInitials(name)}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <article className="testimonial-card group/card relative flex min-h-[294px] flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-[#0C1530] to-[#070C1A] p-6 shadow-[0_18px_50px_-35px_rgba(0,0,0,0.85)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#087BFF]/50 hover:shadow-[0_24px_70px_-20px_rgba(8,123,255,0.55)] sm:min-h-[310px] sm:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-4 select-none text-7xl leading-none text-white/5"
      >
        &rdquo;
      </span>

      <div className="flex items-center justify-between gap-3">
        <StarRow rating={testimonial.rating} />
        <span className="max-w-[62%] truncate rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-3 py-1 text-xs font-medium text-[#00C8F5]">
          {testimonial.service}
        </span>
      </div>

      <blockquote className="relative mt-5 text-[15px] leading-relaxed text-white/70">
        <p>“{testimonial.text}”</p>
      </blockquote>

      <footer className="mt-auto flex items-center gap-4 border-t border-white/10 pt-5">
        <Avatar name={testimonial.name} id={testimonial.id} />
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-white/45">Client Review</p>
        </div>
      </footer>
    </article>
  );
}

/** One complete, ordered set of all reviews. */
function TestimonialSet({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="testimonial-marquee-set"
      aria-hidden={duplicate || undefined}
      role={duplicate ? undefined : 'list'}
    >
      {testimonials.map((testimonial) => (
        <div
          key={`${duplicate ? 'duplicate-' : ''}${testimonial.id}`}
          className="testimonial-marquee-item"
          role={duplicate ? undefined : 'listitem'}
        >
          <TestimonialCard testimonial={testimonial} />
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(8,123,255,0.14), transparent 60%), radial-gradient(ellipse 70% 45% at 90% 10%, rgba(0,200,245,0.10), transparent 60%), #05070D',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#087BFF]/30 bg-[#087BFF]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#00C8F5]">
            Testimonials
          </span>
          <h2 className="mt-5 font-family-[Space_Grotesk],sans-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {testimonialSectionConfig.heading}
          </h2>
          <p className="mt-4 text-base text-white/55 sm:text-lg">
            {testimonialSectionConfig.subtitle}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <StarRow rating={5} />
            <span className="text-sm font-medium text-white/70">
              5.0 out of 5 · {testimonialSectionConfig.totalReviews} client reviews
            </span>
          </div>
        </div>

        <div className="relative mt-12 md:mt-14">
          <div
            className="testimonial-marquee"
            aria-roledescription="continuous carousel"
            aria-label="Continuously moving client testimonials. Hover or touch and hold to pause."
          >
            <div className="testimonial-marquee-track">
              {/* The matching second set lets -50% land on the first frame with no visual jump. */}
              <TestimonialSet />
              <TestimonialSet duplicate />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#05070D] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#05070D] to-transparent sm:w-14"
          />
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          Hover or touch and hold the reviews to pause the movement.
        </p>
      </div>
    </section>
  );
}
