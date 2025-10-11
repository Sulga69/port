
import React from 'react';
import { Profile, Skill, Experience, Project } from './types';

// Heroicons - https://heroicons.com/
const CodeBracketIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>
);

const CommandLineIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>
);

const CloudIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.5 4.5 0 002.25 15z" /></svg>
);

const CircleStackIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" /></svg>
);


export const PROFILE_DATA: Profile = {
  name: "Alex Doe",
  title: "Senior Frontend React Engineer",
  bio: "I craft beautiful, responsive, and highly performant web applications with a passion for user experience and clean code. Turning complex problems into elegant solutions is what I do best.",
  avatarUrl: "https://picsum.photos/seed/alex-doe/400/400",
  resumeUrl: "#", // Replace with your resume link
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "mailto:alex.doe@example.com"
  },
};

export const SKILLS_DATA: Skill[] = [
  { name: "React", icon: <CodeBracketIcon className="w-8 h-8" /> },
  { name: "TypeScript", icon: <CodeBracketIcon className="w-8 h-8" /> },
  { name: "Next.js", icon: <CodeBracketIcon className="w-8 h-8" /> },
  { name: "Node.js", icon: <CommandLineIcon className="w-8 h-8" /> },
  { name: "Tailwind CSS", icon: <CodeBracketIcon className="w-8 h-8" /> },
  { name: "GraphQL", icon: <CircleStackIcon className="w-8 h-8" /> },
  { name: "Docker", icon: <CommandLineIcon className="w-8 h-8" /> },
  { name: "AWS", icon: <CloudIcon className="w-8 h-8" /> },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Tech Solutions Inc.",
    duration: "Jan 2021 - Present",
    description: [
      "Led the development of a large-scale e-commerce platform using React, Next.js, and TypeScript, resulting in a 30% increase in user engagement.",
      "Architected and implemented a new design system with Storybook, improving developer productivity and UI consistency.",
      "Mentored junior developers, conducting code reviews and promoting best practices in frontend development.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Innovate Co.",
    duration: "Jun 2018 - Dec 2020",
    description: [
      "Developed and maintained user-facing features for a SaaS application using React and Redux.",
      "Collaborated with UI/UX designers to translate wireframes into high-quality, responsive code.",
      "Improved application performance by optimizing component rendering and implementing code splitting.",
    ],
  },
  {
    role: "Junior Web Developer",
    company: "Digital Creations",
    duration: "Sep 2016 - May 2018",
    description: [
        "Built and styled responsive web pages from mockups using HTML, CSS, and JavaScript.",
        "Assisted in the migration of a legacy jQuery codebase to a modern React application.",
        "Gained foundational experience in version control with Git and agile development methodologies."
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A feature-rich, modern e-commerce website with a focus on performance and user experience, built with Next.js and Stripe for payments.",
    imageUrl: "https://picsum.photos/seed/project1/600/400",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Project Management Dashboard",
    description: "A collaborative dashboard for teams to manage tasks, track progress, and communicate effectively. Features real-time updates with WebSockets.",
    imageUrl: "https://picsum.photos/seed/project2/600/400",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "AI-Powered Content Generator",
    description: "A web app that leverages the Gemini API to generate creative content, from blog posts to social media captions, based on user prompts.",
    imageUrl: "https://picsum.photos/seed/project3/600/400",
    tags: ["React", "Gemini API", "Vite", "Firebase"],
    liveUrl: "#",
    repoUrl: "#",
  },
    {
    title: "Data Visualization Hub",
    description: "An interactive platform for visualizing complex datasets using D3.js and Recharts, offering various chart types and customization options.",
    imageUrl: "https://picsum.photos/seed/project4/600/400",
    tags: ["React", "D3.js", "Recharts", "TypeScript"],
    liveUrl: "#",
    repoUrl: "#",
  },
];
