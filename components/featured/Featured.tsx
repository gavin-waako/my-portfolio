import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import FeaturedGallery from './FeaturedGallery';
import { featuredMoments, featuredCategories } from '../../data/featured';

export default function Featured() {
  return (
    <section id="featured" className="relative mx-auto max-w-7xl px-6 py-8 sm:px-16 sm:py-12">
      <SectionHeading eyebrow="Beyond the code" title="Featured Moments." size="sm" />
      <Reveal as="p" className="mt-2 max-w-3xl text-[15px] leading-[26px] text-secondary">
        Expos, hackathons, community work, and a few moments from the journey that brought me here.
      </Reveal>
      <FeaturedGallery moments={featuredMoments} categories={featuredCategories} />
    </section>
  );
}
