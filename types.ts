import type { ReactNode } from 'react';

export interface Profile {
  name: string;
  title: string;
  bio: string;
  avatarUrl: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}

export interface Skill {
  name: string;
  // FIX: Replaced JSX.Element with ReactNode and added the corresponding import
  // to resolve the "Cannot find namespace 'JSX'" error.
  icon: ReactNode;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}
