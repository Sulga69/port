
import React from 'react';
import Section from './Section';
import { EXPERIENCE_DATA } from '../constants';
import { Experience as ExperienceType } from '../types';

const TimelineItem: React.FC<{ experience: ExperienceType; isLast: boolean }> = ({ experience, isLast }) => (
  <div className="relative pl-8 sm:pl-32 py-6 group">
    {/* Vertical line */}
    <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-700 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-cyan-500 after:border-4 after:box-content after:border-slate-800 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
      <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-28 h-6 mb-3 sm:mb-0 text-cyan-300 bg-cyan-900/50 rounded-full">{experience.duration}</time>
      <div className="text-xl font-bold text-slate-100">{experience.role} @ {experience.company}</div>
    </div>

    {/* Description */}
    <ul className="list-disc list-inside text-slate-400 mt-2 ml-4 space-y-2">
      {experience.description.map((desc, index) => (
        <li key={index}>{desc}</li>
      ))}
    </ul>
  </div>
);

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Work Experience">
      <div className="max-w-3xl mx-auto">
        {EXPERIENCE_DATA.map((exp, index) => (
          <TimelineItem
            key={exp.company}
            experience={exp}
            isLast={index === EXPERIENCE_DATA.length - 1}
          />
        ))}
      </div>
    </Section>
  );
};

export default Experience;
