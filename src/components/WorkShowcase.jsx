import React, { useState } from 'react';
import WorkShot from './WorkShot';

const projects = [
  { name: 'Amman Motors', image: 'amman', url: 'https://amman-motors.vercel.app/', text: 'A garage website where customers estimate a repair and book it on WhatsApp.' },
  { name: 'Ascendia Edu', image: 'ascendia', url: 'https://ascendiaedu.online/', text: 'A website for an engineering internship and training programme.' },
  { name: 'JungCode', image: 'jungcode', url: 'https://jungcode.junglans.in/', text: 'Runs your code one line at a time and shows what changes.' },
  { name: 'JungVis', image: 'jungvis', url: 'https://jungvis.junglans.in/', text: 'A lab where you can watch machine learning models learn.' },
  { name: 'JunglansForge', image: 'jungforge', url: 'https://jungforge.junglans.in/', text: 'A canvas for designing chatbots and adding them to a website.' }
];

export default function WorkShowcase() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Large screens: point at a name to see the project */}
      <div className="hidden lg:grid grid-cols-12 gap-12 items-center">
        <ul className="col-span-5">
          {projects.map((p, i) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`block py-2.5 font-heading text-5xl xl:text-6xl leading-none transition-[color,transform] duration-300 ${
                  i === active ? 'text-primary-deep translate-x-4' : 'text-muted-soft'
                }`}
              >
                {p.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="col-span-7 min-w-0">
          <a href={projects[active].url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden rounded-3xl bg-white">
            {projects.map((p, i) => (
              <div
                key={p.name}
                className="absolute inset-0 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
                style={{ clipPath: i <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
              >
                <WorkShot image={p.image} sizes="55vw" alt="" />
              </div>
            ))}
          </a>
          <p className="mt-5 text-lg text-body min-h-14">{projects[active].text}</p>
        </div>
      </div>

      {/* Small screens: swipe through them */}
      <ul className="lg:hidden -mx-5 sm:-mx-8 px-5 sm:px-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 sm:scroll-px-8 no-scrollbar">
        {projects.map((p) => (
          <li key={p.name} className="w-[84%] sm:w-[60%] flex-shrink-0 snap-start">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">
              <div className="overflow-hidden rounded-2xl bg-white">
                <WorkShot image={p.image} sizes="84vw" alt={`${p.name} home page`} />
              </div>
              <h3 className="mt-4 text-2xl text-ink">{p.name}</h3>
              <p className="mt-1 text-base text-body leading-relaxed">{p.text}</p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
