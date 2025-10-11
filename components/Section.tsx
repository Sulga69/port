
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 lg:py-24">
      <h2 className="text-3xl font-bold text-center text-slate-100 mb-12">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
