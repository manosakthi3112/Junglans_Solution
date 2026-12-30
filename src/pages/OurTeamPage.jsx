import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import DotFigure from '../components/DotFigure';
import { wrap, h1Class, textLink } from '../components/ServiceLayout';
import { SITE_URL } from '../config';

const CAREERS_EMAIL = 'careers@junglans.io';

// Add "links" only for real profiles. No personal email addresses: this page is public.
const founders = [
  {
    name: 'Manosakthi Thiyagarajan',
    role: 'Founder and lead AI architect',
    bio: 'Leads AI and software design at Junglans. Holds a B.Tech in Artificial Intelligence and Data Science from P.A. College of Engineering and Technology, and co-founded AscendiaEdu.',
    links: [['GitHub', 'https://github.com/manot6114'], ['AscendiaEdu', 'https://ascendiaedu.online']]
  },
  {
    name: 'Sri Kanish P',
    role: 'Co-founder and robotics developer',
    bio: 'Works on robot software, sensors and hardware control. Holds a B.Tech in Artificial Intelligence and Data Science and a diploma in ROS from iHub School of Learning.',
    links: [['LinkedIn', 'https://www.linkedin.com/in/srikanish-parthiban-56a783368/']]
  }
];

const team = [
  {
    name: 'Yashika P',
    role: 'Lead DevOps engineer',
    bio: 'Sets up the systems that test, release and host our software, using Docker and Terraform. Founder of AscendiaEdu.',
    links: [['LinkedIn', 'https://linkedin.com/in/yashikap21'], ['AscendiaEdu', 'https://ascendiaedu.online']]
  },
  { name: 'Govindarajan Selvaraj', role: 'Machine learning engineer', bio: 'Builds and trains models for images, language and robotics with PyTorch and TensorFlow.' },
  { name: 'Aishwarya S', role: 'AI and machine learning engineer', bio: 'Works on computer vision and video analysis. Holds an M.Tech in Artificial Intelligence from Amrita Vishwa Vidyapeetham.' },
  {
    name: 'Siva S',
    role: 'AI and automation engineer',
    bio: 'Connects systems, automates data work and builds Power BI dashboards.',
    links: [['LinkedIn', 'https://www.linkedin.com/in/siva-sankaravel-400145323'], ['GitHub', 'https://github.com/Siva-S-05']]
  },
  { name: 'Sharmila S', role: 'AI engineer', bio: 'Works on language models, and on testing how well AI models perform.' },
  { name: 'Surya N', role: 'Full-stack developer', bio: 'Builds web apps with React, Next.js, Node.js and MongoDB.' },
  { name: 'Vinoth M', role: 'Full-stack developer', bio: 'Builds web apps and the databases and services behind them.' },
  { name: 'Akshaya Keerthi A V', role: 'UI/UX developer', bio: 'Designs screens and prototypes in Figma and builds them for the web.' },
  { name: 'Sri Sakthi Sivani', role: 'HR technology specialist', bio: 'Looks after people and HR systems. Holds an M.Sc in Clinical Psychology.' }
];

function Links({ person }) {
  if (!person.links) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-5">
      {person.links.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on ${label}`} className={`py-1.5 text-base ${textLink}`}>{label}</a>
      ))}
    </p>
  );
}

const people = [...founders, ...team];

const initials = (name) => {
  const words = name.split(' ');
  return words[0][0] + words[words.length - 1][0];
};

export default function OurTeamPage() {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  // The dots follow whoever is in the middle of the screen, or under the pointer.
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.index)); }),
      { rootMargin: '-49% 0px -50% 0px' }
    );
    [...list.current.children].forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo
        path="/team"
        title="Our Team in Coimbatore"
        description="Meet the people behind Junglans Solutions: AI engineers, web developers, robotics and DevOps engineers, and designers in Coimbatore, India."
        keywords="Junglans team, software company Coimbatore, AI engineers Coimbatore"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'Junglans Solutions team',
          url: `${SITE_URL}/team`,
          mainEntity: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'Junglans Solutions',
            url: SITE_URL,
            founder: founders.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role }))
          }
        }}
      />

      <section className={`${wrap} pt-10 sm:pt-16`}>
        <h1 className={`${h1Class} max-w-6xl`}>Meet the people who’ll build it.</h1>
        <p className="mt-7 text-lg sm:text-xl text-body leading-relaxed max-w-lg">
          Junglans Solutions is an AI and custom software company in Coimbatore, Tamil Nadu. Our team of {people.length} covers AI, web development, robotics, hosting and design.
        </p>
      </section>

      <section className={`${wrap} lg:pt-16 pb-24 sm:pb-36 grid lg:grid-cols-12 lg:gap-12`}>
        <h2 className="sr-only">Founders and team</h2>
        <div aria-hidden="true" className="lg:order-2 lg:col-span-5 min-w-0 sticky lg:static top-0 pt-16 lg:pt-0 z-10 bg-white">
          <DotFigure shape={`text:${initials(people[active].name)}`} className="lg:sticky lg:top-28 h-36 sm:h-48 lg:h-auto lg:aspect-square cursor-pointer" />
        </div>
        <ul ref={list} className="lg:col-span-7 min-w-0">
          {people.map((p, i) => (
            <li key={p.name} data-index={i} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }} className="py-8 sm:py-10">
              <h3 className={`text-4xl sm:text-5xl xl:text-6xl leading-[1.02] tracking-[-0.03em] break-words transition-colors ${i === active ? 'text-primary-deep' : 'text-ink'}`}>{p.name}</h3>
              <p className="mt-3 text-lg font-semibold text-ink">{p.role}</p>
              <p className="mt-2 text-base sm:text-lg text-body leading-relaxed max-w-xl">{p.bio}</p>
              <Links person={p} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-primary-deep text-white">
        <div className={`${wrap} py-16 sm:py-24 grid md:grid-cols-2 gap-12`}>
          <div>
            <h2 className="text-4xl sm:text-5xl leading-[1.04]">Have a project in mind?</h2>
            <p className="mt-4 text-lg text-surface-card leading-relaxed max-w-md">Tell us what you need and the right person will look at it.</p>
            <Link to="/contact" className="btn btn-secondary mt-7">Discuss your project</Link>
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl leading-[1.04]">Want to work with us?</h2>
            <p className="mt-4 text-lg text-surface-card leading-relaxed max-w-md">
              Send your CV and a few lines about what you’d like to do to{' '}
              <a href={`mailto:${CAREERS_EMAIL}`} className="font-medium text-white underline underline-offset-4 break-all">{CAREERS_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
