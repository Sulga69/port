
import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="max-w-3xl mx-auto text-center text-lg text-slate-400 leading-relaxed">
        <p className="mb-4">
          Hello! I'm a dedicated frontend engineer with a deep-seated passion for creating dynamic, intuitive, and beautiful web experiences. My journey in web development started years ago, and since then, I've been hooked on the blend of creativity and technical challenge it offers.
        </p>
        <p className="mb-4">
          I specialize in the React ecosystem, leveraging modern tools like TypeScript, Next.js, and Tailwind CSS to build robust and scalable applications. I believe in writing clean, maintainable code and am always eager to learn and adapt to new technologies.
        </p>
        <p>
          When I'm not coding, you can find me exploring new hiking trails, experimenting with new recipes, or diving into a good sci-fi novel.
        </p>
      </div>
    </Section>
  );
};

export default About;
