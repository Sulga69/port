
import React from 'react';
import { PROFILE_DATA } from '../constants';

const GithubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 16 16" fill="currentColor" height="1em" width="1em" {...props}><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
);
const LinkedinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" height="1em" width="1em" {...props}><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
);
const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" height="1em" width="1em" {...props}><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.297 1.631 4.209 3.79 4.649-.69.188-1.452.23-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.588-7.52 2.588-.49 0-.974-.03-1.455-.086 2.679 1.73 5.864 2.746 9.248 2.746 11.096 0 17.165-9.248 17.165-17.165 0-.26-.005-.522-.017-.781.992-.714 1.853-1.608 2.538-2.628z"></path></svg>
);


const Footer: React.FC = () => {
  const { socials, name } = PROFILE_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800/50">
      <div className="container mx-auto px-6 md:px-12 py-8 text-center text-slate-400">
        <div className="flex justify-center space-x-6 mb-6">
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><GithubIcon className="w-6 h-6" /></a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><LinkedinIcon className="w-6 h-6" /></a>
            <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors"><TwitterIcon className="w-6 h-6" /></a>
        </div>
        <p>&copy; {currentYear} {name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
