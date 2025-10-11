
import React from 'react';
import { PROFILE_DATA } from '../constants';

const Hero: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };
    
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center">
      <div className="space-y-8">
        <img
          src={PROFILE_DATA.avatarUrl}
          alt={PROFILE_DATA.name}
          className="w-40 h-40 rounded-full mx-auto border-4 border-cyan-400 shadow-lg"
        />
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-2">
            Hi, I'm <span className="text-cyan-400">{PROFILE_DATA.name}</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium mb-6">
            {PROFILE_DATA.title}
          </p>
          <p className="max-w-2xl mx-auto text-slate-300">
            {PROFILE_DATA.bio}
          </p>
        </div>
        <div className="flex justify-center space-x-4">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
          >
            Get In Touch
          </a>
          <a
            href={PROFILE_DATA.resumeUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-transform transform hover:scale-105"
          >
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
