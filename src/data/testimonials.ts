/**
 * DAMMYMITE LABS — Testimonials
 * ============================
 * CENTRAL DATA FILE — edit everything here to update the testimonials section.
 *
 * Add / remove / edit any testimonial below. The continuous marquee
 * automatically includes every review, then duplicates the track internally
 * to create its seamless infinite loop.
 */

export interface Testimonial {
  /** Unique identifier (used for keys and avatar gradient). */
  id: number;
  /** Client full name. */
  name: string;
  /** Service the client booked — shown as a tag on the card. */
  service: string;
  /** Rating from 1 to 5 (shown as gold stars). */
  rating: number;
  /** The testimonial quote. */
  text: string;
}

/** Section copy — also editable from this single file. */
export const testimonialSectionConfig = {
  heading: 'What Our Clients Say',
  subtitle: 'Real experiences, genuine feedback and lasting relationships.',
  totalReviews: 10,
} as const;

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Michael Johnson',
    service: 'Website Design',
    rating: 5,
    text: 'Working with DAMMYMITE LABS was an excellent experience. They understood exactly what I wanted and transformed my ideas into a beautiful, modern and professional website. The attention to detail was impressive. Highly recommended!',
  },
  {
    id: 2,
    name: 'Sarah Williams',
    service: 'Website Development',
    rating: 5,
    text: 'I\'m extremely impressed with the quality of work delivered by DAMMYMITE LABS. My website looks professional, works smoothly and is fully responsive. Communication throughout the project was excellent.',
  },
  {
    id: 3,
    name: 'David Anderson',
    service: 'Business Website',
    rating: 5,
    text: 'From the initial discussion to the final delivery, the entire experience was outstanding. DAMMYMITE LABS created a website that perfectly represents my business. Professional service and excellent results!',
  },
  {
    id: 4,
    name: 'Emily Thompson',
    service: 'E-commerce Website',
    rating: 5,
    text: 'I needed a professional online store, and DAMMYMITE LABS delivered a beautiful result. The design is clean, navigation is simple, and the overall shopping experience is impressive. I am very satisfied!',
  },
  {
    id: 5,
    name: 'Daniel Brown',
    service: 'Landing Page Design',
    rating: 5,
    text: 'Excellent creativity and professionalism! The landing page was beautifully designed, visually appealing and easy to navigate. I appreciate the dedication and attention given to every detail.',
  },
  {
    id: 6,
    name: 'Jessica Miller',
    service: 'Website Redesign',
    rating: 5,
    text: 'My previous website needed a complete transformation, and DAMMYMITE LABS did an amazing job. The new design looks modern, professional and much more attractive. I love the final result!',
  },
  {
    id: 7,
    name: 'Christopher Davis',
    service: 'UI/UX Design',
    rating: 5,
    text: 'The design quality exceeded my expectations. Everything was carefully arranged, the interface looks fantastic, and the user experience is smooth. I would definitely recommend DAMMYMITE LABS.',
  },
  {
    id: 8,
    name: 'Olivia Wilson',
    service: 'Portfolio Website',
    rating: 5,
    text: 'I wanted a professional portfolio that would showcase my work beautifully, and the result was excellent. The website looks clean, modern and professional. Great attention to detail!',
  },
  {
    id: 9,
    name: 'Matthew Garcia',
    service: 'Responsive Website Development',
    rating: 5,
    text: 'Very impressive work! My website works beautifully across desktop, tablet and mobile devices. The development quality and overall presentation are excellent. A great experience from beginning to end.',
  },
  {
    id: 10,
    name: 'Sophia Martinez',
    service: 'Website Design & Development',
    rating: 5,
    text: 'Working with DAMMYMITE LABS was a wonderful experience. They brought my vision to life with a beautiful and functional website. Their creativity, professionalism and dedication truly stand out.',
  },
];
