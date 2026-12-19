import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import FeaturedGallery from './FeaturedGallery';
import { featuredMoments, featuredCategories } from '../../data/featured';

export default function Featured() {
  return (
    <section id="featured" className="relative mx-auto max-w-7xl px-6 py-10 sm:px-16 sm:py-16">
      <SectionHeading eyebrow="Beyond the code" title="Featured Moments." />
      <Reveal as="p" className="mt-3 max-w-5xl text-[17px] leading-[30px] text-secondary">
        Expos, hackathons, community work, and a few moments from the journey that brought me here.
      </Reveal>
      <FeaturedGallery moments={featuredMoments} categories={featuredCategories} />
    </section>
  );
}
