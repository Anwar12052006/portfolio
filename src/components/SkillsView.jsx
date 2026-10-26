import React from 'react';
import { ScrollCurvedLogoTrail } from './ui/scroll-curved-logo-trail';
import { Sparkles, ArrowDown } from 'lucide-react';

const TECH_ITEMS = [
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend',
    color: '#e34f26',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#e34f26]">
        <path d="M1.5 0h21l-1.9 21.3L12 24l-8.6-2.7L1.5 0zm17.6 4.3H4.9l.4 4.5h13.3l-.5 5.5-4.1 1.2-4.1-1.2-.3-2.9H6.9l.4 5 4.7 1.3 4.7-1.3 1.1-12.1h.9V4.3z" />
      </svg>
    ),
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend',
    color: '#1572b6',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#1572b6]">
        <path d="M1.5 0h21l-1.9 21.3L12 24l-8.6-2.7L1.5 0zm17.6 4.3H4.9l.4 4.5h13.3l-.5 5.5-4.1 1.2-4.1-1.2-.3-2.9H6.9l.4 5 4.7 1.3 4.7-1.3 1.1-12.1h.9V4.3z" />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    color: '#38bdf8',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#38bdf8]">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'Programming & Frontend',
    color: '#e2d680',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <rect width="24" height="24" rx="4" fill="#e2d680" />
        <path d="M7 17.5c0 1.5 1 2.5 2.5 2.5 1.5 0 2.5-1 2.5-2.5V8.5h-2v9c0 .5-.3.8-.8.8s-.7-.3-.7-.8v-3H7v3.5zm7.5 2.5c2.5 0 4-1.5 4-3.5 0-1.8-1.2-2.5-2.8-3l-.7-.3c-.8-.3-1.2-.6-1.2-1.2 0-.6.5-1 1.2-1 .7 0 1.2.3 1.5 1h2c-.4-1.8-1.8-2.6-3.5-2.6-2 0-3.5 1.3-3.5 3 0 1.6 1 2.3 2.5 2.8l.8.3c1 .4 1.4.7 1.4 1.4 0 .7-.6 1.2-1.5 1.2-.9 0-1.6-.5-1.8-1.3H13c.2 1.8 1.7 3.2 3.5 3.2z" fill="#000" />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    color: '#00d8ff',
    svg: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-full h-full">
        <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
        <g stroke="#00d8ff" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend Runtime',
    color: '#539e43',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#539e43]">
        <path d="M12 0L2 5.8v11.6L12 23.2l10-5.8V5.8L12 0zm7.8 16.3L12 20.8l-7.8-4.5V7.1L12 2.6l7.8 4.5v9.2z" />
      </svg>
    ),
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend Framework',
    color: '#ffffff',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 14h-2l3-4.5-2.8-4.5h2.1l1.8 3.1 1.8-3.1h2.1l-2.8 4.5 3 4.5h-2.1l-2-3.3-2.1 3.3z" />
      </svg>
    ),
  },
  {
    id: 'rest',
    name: 'REST APIs',
    category: 'Backend Architecture',
    color: '#38bdf8',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#38bdf8]">
        <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 4v2h12V8H6zm0 4v2h8v-2H6z" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    color: '#13aa52',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#13aa52]">
        <path d="M12 0C11.5 1.5 8 7 8 13.5c0 4.2 2.3 7.8 4 10.5 1.7-2.7 4-6.3 4-10.5C16 7 12.5 1.5 12 0zm-.5 3.2c.2-.5.8-.5 1 0 .8 1.8 2.5 6.2 2.5 10.3 0 3.2-1.5 6-3 8.3-1.5-2.3-3-5.1-3-8.3 0-4.1 1.7-8.5 2.5-10.3z" />
      </svg>
    ),
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database',
    color: '#336791',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#336791]">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-3 0-5.5-2-5.5-5s2.5-5 5.5-5 5.5 2 5.5 5-2.5 5-5 5z" />
      </svg>
    ),
  },
  {
    id: 'jwt',
    name: 'JWT Authentication',
    category: 'Authentication & Security',
    color: '#d63aff',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#d63aff]">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
      </svg>
    ),
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming Language',
    color: '#00599c',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#00599c]">
        <path d="M11.5 2L1.8 7.6v11.2l9.7 5.6 9.7-5.6V7.6L11.5 2zm5 12h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm3 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z" />
      </svg>
    ),
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'Computer Science',
    color: '#facc15',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#facc15]">
        <path d="M12 2a3 3 0 0 0-3 3c0 .4.08.77.22 1.12L5.86 8.5a3 3 0 0 0-.86-.14 3 3 0 1 0 3 3c0-.4-.08-.78-.23-1.13l3.36-2.38c.27.1.56.15.87.15s.6-.05.87-.15l3.36 2.38c-.15.35-.23.73-.23 1.13a3 3 0 1 0 3-3c-.29 0-.58.05-.86.14l-3.36-2.38c.14-.35.22-.72.22-1.12a3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Version Control & Tools',
    color: '#f05032',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#f05032]">
        <path d="M23.5 10.8L13.2.5c-.7-.7-1.8-.7-2.5 0L8.4 2.8l3.1 3.1c.7-.2 1.6 0 2.2.6.6.6.8 1.5.6 2.2l3 3c.7-.2 1.6 0 2.2.6.8.8.8 2.2 0 3-.8.8-2.2.8-3 0-.6-.6-.8-1.5-.6-2.2l-2.8-2.8v5.8c.2.2.3.4.3.7 0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-.8.4-1.5 1.1-1.9V8.9c-.7-.4-1.1-1.1-1.1-1.9 0-.3.1-.6.2-.8L5.3 3.3.5 8.1c-.7.7-.7 1.8 0 2.5l10.3 10.3c.7.7 1.8.7 2.5 0l10.2-10.1z" />
      </svg>
    ),
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'API Development & Testing',
    color: '#ff6c37',
    svg: (
      <svg viewBox="0 0 24 24" className="w-full h-full fill-[#ff6c37]">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.93V17h-2v-.07A6.002 6.002 0 0 1 6.07 12H6v-2h.07A6.002 6.002 0 0 1 11 5.07V5h2v.07A6.002 6.002 0 0 1 17.93 10H18v2h-.07A6.002 6.002 0 0 1 13 16.93z" />
      </svg>
    ),
  },
];

export default function SkillsView() {
  return (
    <div className="skills-view relative w-full overflow-hidden select-none pt-12 pb-16 px-6 sm:px-10 lg:px-14">
      {/* Clean Minimal Header */}
      <div className="section-header mb-2 relative z-20">
        <span className="section-tag inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-neutral-300">
          <Sparkles size={13} className="text-[#e2d680]" />
          Skills & Tech Stack
        </span>
        <h2 className="section-title text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-3">
          Technologies
        </h2>
        <p className="section-subtitle text-neutral-400 text-sm sm:text-base max-w-[540px] mt-1.5 flex items-center gap-2">
          <span>Scroll to guide the tech stack ribbon</span>
          <ArrowDown size={14} className="text-[#e2d680] animate-bounce" />
        </p>
      </div>

      {/* On-Scroll Curved Logo Trail */}
      <div className="relative -mt-6 sm:-mt-10 md:-mt-12 w-full">
        <ScrollCurvedLogoTrail items={TECH_ITEMS} />
      </div>
    </div>
  );
}
