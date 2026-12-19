// "Featured Moments" photo gallery.
// Each moment (event) can have as many photos as you like: they show as a slider on its card.
// To add a photo: put it in public/images/featured/ (WebP, ~1600px wide is ideal),
// then add a { src, alt } line to that moment's `images` list. The first photo is the cover.

export type FeaturedCategory = 'Events' | 'Hackathons' | 'Community' | 'Journey' | 'Photography';

export interface FeaturedImage {
  src: string;
  alt: string;
}

export interface FeaturedMoment {
  title: string;
  date: string;
  caption: string;
  category: FeaturedCategory;
  images: FeaturedImage[];
}

export const featuredCategories: FeaturedCategory[] = ['Events', 'Hackathons', 'Community', 'Journey', 'Photography'];

export const featuredMoments: FeaturedMoment[] = [
  {
    title: 'MassBay STEM Expo Fall 2026',
    date: 'Fall 2026',
    caption: 'Presented a video game I built to 15+ students and faculty.',
    category: 'Events',
    images: [
      { src: '/images/featured/stem-expo-2026-fall-presenting.jpg', alt: 'Gavin presenting at the MassBay STEM Expo, Fall 2026' },
      { src: '/images/featured/stem-expo-2026-fall-presenting-2.jpg', alt: 'Gavin at the MassBay STEM Expo, Fall 2026' },
    ],
  },
  {
    title: 'World Cup Weekend in NY/NJ',
    date: 'Summer 2026',
    caption: 'Visited NYC/NJto watch the 2026 FIFA World Cup.',
    category: 'Community',
    images: [
      { src: '/images/featured/world-cup-weekend-1.jpg', alt: 'Gavin in NYC' }, 
      { src: '/images/featured/world-cup-weekend-2.jpg', alt: 'Gavin in NJ' },
      { src: '/images/featured/world-cup-weekend-3.jpg', alt: 'Gavin in NJ' },
      { src: '/images/featured/world-cup-weekend-4.jpg', alt: 'Gavin in NJ' },
    ]
  },
  // {
  //   title: 'Exploring Upstate New York',
  //   date: 'Summer 2026',
  //   caption: 'Built a project with a team under a time limit. Replace with what you built, team size, and your role.',
  //   category: 'Hackathons',
  //   images: [{ src: '/images/featured/hackathon.svg', alt: 'Gavin coding with his team at a hackathon' }],
  // },
  // {
  //   title: 'MassBay Career Services',
  //   date: 'Fall 2026',
  //   caption: 'Helping students find internships as a student ambassador: Handshake tutorials, flyers, and career fair support.',
  //   category: 'Community',
  //   images: [{ src: '/images/featured/career-services.svg', alt: 'Gavin at a MassBay career fair' }],
  // },
  // {
  //   title: 'MathWorks Engineering Apprentice',
  //   date: 'January 2027',
  //   caption: 'Selected for a 3-day engineering program at MathWorks in Natick, MA. Photo coming after the program (check photo rules first).',
  //   category: 'Events',
  //   images: [{ src: '/images/featured/mathworks.svg', alt: 'Gavin at the MathWorks engineering program' }],
  // },
  // {
  //   title: 'Beluga Tech Solutions',
  //   date: '2021 – 2024',
  //   caption: 'Where it started: building websites and mobile apps for 15+ clients in Kampala, Uganda, as a self-taught founder.',
  //   category: 'Journey',
  //   images: [{ src: '/images/featured/beluga-tech.svg', alt: 'Gavin working on client projects in Kampala, Uganda' }],
  // },
  // {
  //   title: 'Through My Lens',
  //   date: 'Add date',
  //   caption: 'Photography is how I unwind. Replace with one of your own shots and where you took it.',
  //   category: 'Photography',
  //   images: [{ src: '/images/featured/photography.svg', alt: 'A photograph taken by Gavin' }],
  // },
];
