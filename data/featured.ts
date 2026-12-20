// "Featured Moments" photo gallery.
// Each moment (event) can have as many photos as you like: they show as a slider on its card.
// To add a photo: put it in public/images/featured/ (WebP, ~1600px wide is ideal),
// then add a { src, alt } line to that moment's `images` list. The first photo is the cover.

export type FeaturedCategory = 'Tech Events' | 'Travel';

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

export const featuredCategories: FeaturedCategory[] = ['Tech Events', 'Travel'];

export const featuredMoments: FeaturedMoment[] = [
  {
    title: 'MassBay STEM Expo Fall 2026',
    date: 'Fall 2026',
    caption: 'Presented a video game I built to 15+ students and faculty.',
    category: 'Tech Events',
    images: [
      { src: '/images/featured/stem-expo-2026-fall-presenting.jpg', alt: 'Gavin presenting at the MassBay STEM Expo, Fall 2026' },
      { src: '/images/featured/stem-expo-2026-fall-presenting-2.jpg', alt: 'Gavin at the MassBay STEM Expo, Fall 2026' },
    ],
  },
  {
    title: 'World Cup Weekend in NY/NJ',
    date: 'Summer 2026',
    caption: 'Visited NYC/NJto watch the 2026 FIFA World Cup.',
    category: 'Travel',
    images: [
      { src: '/images/featured/world-cup-weekend-1.jpg', alt: 'Gavin in NYC/NJ' }, 
      { src: '/images/featured/world-cup-weekend-2.jpg', alt: 'Gavin in NYC/NJ' },
      { src: '/images/featured/world-cup-weekend-3.jpg', alt: 'Gavin in NYC/NJ' },
      { src: '/images/featured/world-cup-weekend-4.jpg', alt: 'Gavin in NYC/NJ' },
    ]
  }
];
