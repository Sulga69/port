
import React from 'react';
import Section from './Section';
import { SKILLS_DATA } from '../constants';
import { Skill } from '../types';

const SkillCard: React.FC<{ skill: Skill }> = ({ skill }) => (
    <div className="bg-slate-800 p-6 rounded-lg flex flex-col items-center justify-center text-center space-y-3 transition-all duration-300 hover:bg-slate-700 hover:scale-105 transform">
        <div className="text-cyan-400">{skill.icon}</div>
        <h3 className="font-semibold text-lg text-slate-200">{skill.name}</h3>
    </div>
);


const Skills: React.FC = () => {
  return (
    <Section id="skills" title="My Tech Stack">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {SKILLS_DATA.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
