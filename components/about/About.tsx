import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-10 sm:px-16 sm:py-16">
      <SectionHeading eyebrow="Introduction" title="About Me." />
      <Reveal as="p" className="mt-4 max-w-6xl text-[17px] leading-[30px] text-secondary">
        For more than three years, I ran my own software development agency as a self-taught developer. I designed,
        built, and shipped production-ready web and mobile applications used by real customers. Running the business taught
        me that good software isn&apos;t measured in lines of code. It&apos;s measured by how reliable and fast it is,
        and by whether it actually solves the user&apos;s problem.
        <br />
        <br />
        I&apos;m now pursuing an Associate&apos;s Degree in Computer Science at Massachusetts Bay Community College,
        where I&apos;m backing that hands-on experience with formal training in Computer Science theory and systems.
        I&apos;m focusing on software engineering and expect to graduate in Fall 2027.
        <br />
        <br />
        Alongside my studies, I work as a Student Assistant in MassBay&apos;s Career Services Office, where I build
        automated tools and resources that make the team&apos;s work more efficiently.      
      </Reveal>
    </section>
  );
}
