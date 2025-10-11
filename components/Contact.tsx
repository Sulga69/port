
import React from 'react';
import Section from './Section';
import { PROFILE_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-lg text-slate-400 mb-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. My inbox is always open!
        </p>
        <a 
          href={PROFILE_DATA.socials.email}
          className="inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-lg py-4 px-8 rounded-lg transition-transform transform hover:scale-105"
        >
          Say Hello
        </a>
      </div>
    </Section>
  );
};

export default Contact;
