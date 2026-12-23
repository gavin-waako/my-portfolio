import type { ReactElement } from 'react';
import { LinkedInIcon, GitHubIcon, HuggingFaceIcon, MediumIcon, ResumeIcon } from '../icons';
import { socialLinks, resumeHref } from '../../data/site';

const iconById: Record<string, ReactElement> = {
  linkedin: <LinkedInIcon className="h-12 w-12" />,
  github: <GitHubIcon className="h-12 w-12" />,
  huggingface: <HuggingFaceIcon className="h-12 w-12" />,
  medium: <MediumIcon className="h-12 w-12 p-1.5" />,
};

// Row of social icons + the "Download Resume" button.
export default function SocialLinks() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-4 sm:gap-x-4 lg:flex-nowrap">
      {socialLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="transition duration-300 hover:scale-110 hover:opacity-80"
        >
          {iconById[link.id]}
        </a>
      ))}

      <a href={resumeHref} target="_blank" rel="noopener noreferrer" aria-label="Download Resume" className="w-full sm:w-auto">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3 font-bold text-tertiary sm:w-fit sm:py-2 md:ml-2 lg:whitespace-normal shadow-md shadow-primary outline-hidden transition duration-300 hover:scale-110 hover:opacity-80"
        >
          <ResumeIcon />
          Download Resume
        </button>
      </a>
    </div>
  );
}
