/**
 * CENTRAL PORTFOLIO DATA FILE
 * ---------------------------------
 * Every project shown in the "Selected Work" gallery lives here.
 * To add a project: drop a screenshot into `public/portfolio/full/` and
 * `public/portfolio/thumbs/`, then add an entry to the array below.
 */

export type PortfolioCategory =
  | 'E-commerce'
  | 'Business'
  | 'Health'
  | 'Legal'
  | 'Automotive'
  | 'Creative'
  | 'Real Estate';

export interface PortfolioProject {
  id: number;
  title: string;
  tagline: string;
  category: PortfolioCategory;
  /** Full-length screenshot used in the project viewer. */
  image: string;
  /** Lightweight thumbnail used in the gallery grid. */
  thumb: string;
}

export const portfolioSectionConfig = {
  eyebrow: 'Portfolio',
  heading: 'Selected Work',
  subtitle:
    'A look at websites and digital experiences we have designed and built for brands across industries — real projects, real results.',
};

export const categories = [
  'All', 'E-commerce', 'Business', 'Health', 'Legal', 'Automotive', 'Creative', 'Real Estate',
] as const;

export type CategoryFilter = (typeof categories)[number];

export const projects: PortfolioProject[] = [
  {
    id: 1,
    title: 'Talamus Health',
    tagline: 'Healthcare Platform',
    category: 'Health',
    image: '/portfolio/full/work-01.webp',
    thumb: '/portfolio/thumbs/work-01.webp',
  },
  {
    id: 2,
    title: 'Brighter',
    tagline: 'Nutrition Brand',
    category: 'Health',
    image: '/portfolio/full/work-02.webp',
    thumb: '/portfolio/thumbs/work-02.webp',
  },
  {
    id: 3,
    title: 'Extraordinary Life',
    tagline: 'Home & Interiors Store',
    category: 'E-commerce',
    image: '/portfolio/full/work-03.webp',
    thumb: '/portfolio/thumbs/work-03.webp',
  },
  {
    id: 4,
    title: 'Craziously',
    tagline: 'Cereal Brand',
    category: 'E-commerce',
    image: '/portfolio/full/work-04.webp',
    thumb: '/portfolio/thumbs/work-04.webp',
  },
  {
    id: 5,
    title: 'Wyoming Estate Law',
    tagline: 'Law Firm',
    category: 'Legal',
    image: '/portfolio/full/work-05.webp',
    thumb: '/portfolio/thumbs/work-05.webp',
  },
  {
    id: 6,
    title: 'SFIX',
    tagline: 'Insurance Brokerage',
    category: 'Business',
    image: '/portfolio/full/work-06.webp',
    thumb: '/portfolio/thumbs/work-06.webp',
  },
  {
    id: 7,
    title: 'Amla',
    tagline: 'Natural Food Brand',
    category: 'E-commerce',
    image: '/portfolio/full/work-07.webp',
    thumb: '/portfolio/thumbs/work-07.webp',
  },
  {
    id: 8,
    title: 'GreenMile',
    tagline: 'Seasonal Décor Store',
    category: 'E-commerce',
    image: '/portfolio/full/work-08.webp',
    thumb: '/portfolio/thumbs/work-08.webp',
  },
  {
    id: 9,
    title: 'Wardrobe',
    tagline: 'Multi-Brand Fashion Store',
    category: 'E-commerce',
    image: '/portfolio/full/work-09.webp',
    thumb: '/portfolio/thumbs/work-09.webp',
  },
  {
    id: 10,
    title: 'ST. AGNI',
    tagline: 'Fashion Label',
    category: 'E-commerce',
    image: '/portfolio/full/work-10.webp',
    thumb: '/portfolio/thumbs/work-10.webp',
  },
  {
    id: 11,
    title: 'Reconnect',
    tagline: 'Spa & Wellness',
    category: 'Health',
    image: '/portfolio/full/work-11.webp',
    thumb: '/portfolio/thumbs/work-11.webp',
  },
  {
    id: 12,
    title: 'Céline',
    tagline: 'Luxury Fashion Editorial',
    category: 'E-commerce',
    image: '/portfolio/full/work-12.webp',
    thumb: '/portfolio/thumbs/work-12.webp',
  },
  {
    id: 13,
    title: 'Barndiva',
    tagline: 'Restaurant & Wine Bar',
    category: 'Business',
    image: '/portfolio/full/work-13.webp',
    thumb: '/portfolio/thumbs/work-13.webp',
  },
  {
    id: 14,
    title: 'Orma',
    tagline: 'Fragrance House',
    category: 'E-commerce',
    image: '/portfolio/full/work-14.webp',
    thumb: '/portfolio/thumbs/work-14.webp',
  },
  {
    id: 15,
    title: 'Atlas',
    tagline: 'Marketing Agency',
    category: 'Business',
    image: '/portfolio/full/work-15.webp',
    thumb: '/portfolio/thumbs/work-15.webp',
  },
  {
    id: 16,
    title: 'Anyc Singer',
    tagline: 'Fashion Store',
    category: 'E-commerce',
    image: '/portfolio/full/work-16.webp',
    thumb: '/portfolio/thumbs/work-16.webp',
  },
  {
    id: 17,
    title: 'Healthcare Staffing',
    tagline: 'Medical Recruitment',
    category: 'Health',
    image: '/portfolio/full/work-17.webp',
    thumb: '/portfolio/thumbs/work-17.webp',
  },
  {
    id: 18,
    title: 'Umar Sadiq',
    tagline: 'Personal Brand',
    category: 'Creative',
    image: '/portfolio/full/work-18.webp',
    thumb: '/portfolio/thumbs/work-18.webp',
  },
  {
    id: 19,
    title: 'Family Law Chambers',
    tagline: 'Legal Services',
    category: 'Legal',
    image: '/portfolio/full/work-19.webp',
    thumb: '/portfolio/thumbs/work-19.webp',
  },
  {
    id: 20,
    title: 'Boutique Law Firm',
    tagline: 'Legal Services',
    category: 'Legal',
    image: '/portfolio/full/work-20.webp',
    thumb: '/portfolio/thumbs/work-20.webp',
  },
  {
    id: 21,
    title: 'Appliance Repair Co.',
    tagline: 'Home Services',
    category: 'Business',
    image: '/portfolio/full/work-21.webp',
    thumb: '/portfolio/thumbs/work-21.webp',
  },
  {
    id: 22,
    title: 'Glow Aesthetics',
    tagline: 'Skincare Clinic',
    category: 'Health',
    image: '/portfolio/full/work-22.webp',
    thumb: '/portfolio/thumbs/work-22.webp',
  },
  {
    id: 23,
    title: 'Solar Behavioral Health',
    tagline: 'Mental Health Clinic',
    category: 'Health',
    image: '/portfolio/full/work-23.webp',
    thumb: '/portfolio/thumbs/work-23.webp',
  },
  {
    id: 24,
    title: 'Nationwide Restoration',
    tagline: 'Disaster Recovery',
    category: 'Business',
    image: '/portfolio/full/work-24.webp',
    thumb: '/portfolio/thumbs/work-24.webp',
  },
  {
    id: 25,
    title: 'Elevate Kitchens',
    tagline: 'Kitchen Remodeling',
    category: 'Business',
    image: '/portfolio/full/work-25.webp',
    thumb: '/portfolio/thumbs/work-25.webp',
  },
  {
    id: 26,
    title: 'The Intrapreneur Leader',
    tagline: 'Book Launch',
    category: 'Creative',
    image: '/portfolio/full/work-26.webp',
    thumb: '/portfolio/thumbs/work-26.webp',
  },
  {
    id: 27,
    title: 'Coffee Craft',
    tagline: 'Coffee Roastery',
    category: 'E-commerce',
    image: '/portfolio/full/work-27.webp',
    thumb: '/portfolio/thumbs/work-27.webp',
  },
  {
    id: 28,
    title: 'FreshCart',
    tagline: 'Grocery E-commerce',
    category: 'E-commerce',
    image: '/portfolio/full/work-28.webp',
    thumb: '/portfolio/thumbs/work-28.webp',
  },
  {
    id: 29,
    title: 'Canoga Garage',
    tagline: 'Contractor Services',
    category: 'Business',
    image: '/portfolio/full/work-29.webp',
    thumb: '/portfolio/thumbs/work-29.webp',
  },
  {
    id: 30,
    title: 'HighRes Transfers',
    tagline: 'Print Studio',
    category: 'Creative',
    image: '/portfolio/full/work-30.webp',
    thumb: '/portfolio/thumbs/work-30.webp',
  },
  {
    id: 31,
    title: 'Confident Smiles',
    tagline: 'Orthodontics',
    category: 'Health',
    image: '/portfolio/full/work-31.webp',
    thumb: '/portfolio/thumbs/work-31.webp',
  },
  {
    id: 32,
    title: 'Oxford College',
    tagline: 'Online Education',
    category: 'Business',
    image: '/portfolio/full/work-32.webp',
    thumb: '/portfolio/thumbs/work-32.webp',
  },
  {
    id: 33,
    title: 'Blinds & Curtains Co.',
    tagline: 'Window Treatments',
    category: 'Business',
    image: '/portfolio/full/work-33.webp',
    thumb: '/portfolio/thumbs/work-33.webp',
  },
  {
    id: 34,
    title: 'Logico Cargo',
    tagline: 'Logistics & Freight',
    category: 'Business',
    image: '/portfolio/full/work-34.webp',
    thumb: '/portfolio/thumbs/work-34.webp',
  },
  {
    id: 35,
    title: 'Wide Realty',
    tagline: 'Real Estate Agency',
    category: 'Real Estate',
    image: '/portfolio/full/work-35.webp',
    thumb: '/portfolio/thumbs/work-35.webp',
  },
  {
    id: 36,
    title: 'Equipment IQ',
    tagline: 'Industrial Services',
    category: 'Business',
    image: '/portfolio/full/work-36.webp',
    thumb: '/portfolio/thumbs/work-36.webp',
  },
  {
    id: 37,
    title: 'Bonde Detail',
    tagline: 'Auto Detailing',
    category: 'Automotive',
    image: '/portfolio/full/work-37.webp',
    thumb: '/portfolio/thumbs/work-37.webp',
  },
  {
    id: 38,
    title: 'Plymouth Auto',
    tagline: 'Auto Services',
    category: 'Automotive',
    image: '/portfolio/full/work-38.webp',
    thumb: '/portfolio/thumbs/work-38.webp',
  },
  {
    id: 39,
    title: 'BANG! Studio',
    tagline: 'Creative Agency',
    category: 'Creative',
    image: '/portfolio/full/work-39.webp',
    thumb: '/portfolio/thumbs/work-39.webp',
  },
  {
    id: 40,
    title: 'Brooklyn Contractor',
    tagline: 'Installation & Repair',
    category: 'Business',
    image: '/portfolio/full/work-40.webp',
    thumb: '/portfolio/thumbs/work-40.webp',
  },
  {
    id: 41,
    title: 'San Antonio Landscaping',
    tagline: 'Landscaping',
    category: 'Business',
    image: '/portfolio/full/work-41.webp',
    thumb: '/portfolio/thumbs/work-41.webp',
  },
  {
    id: 42,
    title: 'Clean Easy',
    tagline: 'Cleaning Services',
    category: 'Business',
    image: '/portfolio/full/work-42.webp',
    thumb: '/portfolio/thumbs/work-42.webp',
  },
  {
    id: 43,
    title: 'Michigan Auto Glass',
    tagline: 'Auto Glass & Tops',
    category: 'Automotive',
    image: '/portfolio/full/work-43.webp',
    thumb: '/portfolio/thumbs/work-43.webp',
  },
  {
    id: 44,
    title: 'Orion Auto Service',
    tagline: 'Auto Repair',
    category: 'Automotive',
    image: '/portfolio/full/work-44.webp',
    thumb: '/portfolio/thumbs/work-44.webp',
  },
  {
    id: 45,
    title: 'Drywall & Remodel Co.',
    tagline: 'Construction',
    category: 'Business',
    image: '/portfolio/full/work-45.webp',
    thumb: '/portfolio/thumbs/work-45.webp',
  },
  {
    id: 46,
    title: 'TopView 3D',
    tagline: 'Property Scanning',
    category: 'Real Estate',
    image: '/portfolio/full/work-46.webp',
    thumb: '/portfolio/thumbs/work-46.webp',
  },
  {
    id: 47,
    title: 'PestGuard',
    tagline: 'Pest Control',
    category: 'Business',
    image: '/portfolio/full/work-47.webp',
    thumb: '/portfolio/thumbs/work-47.webp',
  },
  {
    id: 48,
    title: 'City Church',
    tagline: 'Faith Community',
    category: 'Creative',
    image: '/portfolio/full/work-48.webp',
    thumb: '/portfolio/thumbs/work-48.webp',
  },
  {
    id: 49,
    title: 'Erbacher',
    tagline: 'Classic Car Studio',
    category: 'Automotive',
    image: '/portfolio/full/work-49.webp',
    thumb: '/portfolio/thumbs/work-49.webp',
  },
  {
    id: 50,
    title: 'Techno Club',
    tagline: 'Fitness Club',
    category: 'Health',
    image: '/portfolio/full/work-50.webp',
    thumb: '/portfolio/thumbs/work-50.webp',
  },
];
