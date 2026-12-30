import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import ContactBand from '../components/ContactBand';
import DotFigure from '../components/DotFigure';
import WorkShowcase from '../components/WorkShowcase';
import AskDataDemo from '../components/AskDataDemo';
import { SITE_URL, CONTACT_EMAIL } from '../config';

const services = [
  { shape: 'assistant', name: 'AI assistants', text: 'They answer questions and do routine work, using the tools your team already has.', to: '/ai-software-development', label: 'A speech bubble made of green dots' },
  { shape: 'private', name: 'Private AI', text: 'It runs on your own servers, so sensitive files never leave your business.', to: '/enterprise-ai', label: 'Servers and a padlock made of green dots' },
  { shape: 'offline', name: 'Offline apps', text: 'They keep working when the internet drops, and catch up when it returns.', to: '/local-first-software', label: 'A phone with a tick, made of green dots' }
];

const faqs = [
  {
    q: 'What does Junglans Solutions do?',
    a: 'Junglans Solutions is an AI and custom software company in Coimbatore, Tamil Nadu, India. We build AI assistants, private AI that runs on your own servers, internal tools, web apps and apps that work offline. We also design our own products and publish free developer packages on npm and PyPI.'
  },
  {
    q: 'How much does a project cost?',
    a: 'It depends on what you need built and which systems it has to connect to. Tell us about the project and we will discuss scope and budget before any work starts.'
  },
  {
    q: 'How long does it take?',
    a: 'A small tool takes far less time than a full platform, so we agree the timeline with you once the scope is clear. We start with a prototype so you see something working early.'
  },
  {
    q: 'Where will our data be stored?',
    a: 'You choose. We can build software that runs on your own servers, in your private cloud or on each person’s device. We settle this with you before development begins.'
  },
  {
    q: 'Can you work with the software we already have?',
    a: 'Usually, yes. If your current tools have an API or a database we can reach, we can normally connect to them. We check this during the first discussion.'
  },
  {
    q: 'Can we use one of your products instead of a custom build?',
    a: 'Yes, if one fits. Look through the products page and tell us which one interests you. We will explain what it does today and what would need changing for you.'
  },
  {
    q: 'Do you work with companies outside Coimbatore?',
    a: 'Yes. We are based in Coimbatore, Tamil Nadu, and work with clients remotely.'
  }
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Junglans Solutions',
    alternateName: ['Junglans', 'Junglans AI'],
    url: SITE_URL,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Junglans Solutions',
    url: SITE_URL,
    logo: `${SITE_URL}/squirrel_logo.webp`,
    image: `${SITE_URL}/squirrel_logo.webp`,
    email: CONTACT_EMAIL,
    description: 'AI and custom software development company in Coimbatore, Tamil Nadu, India.',
    foundingDate: '2024',
    founder: {
      '@type': 'Person',
      name: 'Manosakthi Thiyagarajan',
      jobTitle: 'Founder & Lead AI Architect',
      url: 'https://github.com/manot6114'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641001',
      addressCountry: 'IN'
    },
    areaServed: ['India', 'Worldwide'],
    sameAs: ['https://github.com/manot6114', 'https://www.linkedin.com/company/junglans-solutions'],
    knowsAbout: ['AI software development', 'Private LLM deployment', 'Local-first software', 'AI agents', 'Natural language SQL', 'ROS robotics']
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }
];

const wrap = 'max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12';
const h2 = 'text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-ink text-balance';
const textLink = 'font-semibold text-primary-deep underline underline-offset-[6px] decoration-2 decoration-hairline hover:decoration-primary-deep transition-colors';

export default function HomePage() {
  const [picked, setPicked] = useState(null);
  const service = services.find((s) => s.shape === picked);

  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo
        path="/"
        title="AI Software Development in Coimbatore | Junglans Solutions"
        description="Junglans Solutions builds private AI assistants, internal tools and web apps for businesses, and can host them on your own servers. Based in Coimbatore, India."
        keywords="Junglans Solutions, AI software development company, AI company Coimbatore, private LLM deployment, custom software development, local-first software"
        jsonLd={jsonLd}
      />

      <section id="solutions" className={`${wrap} grid lg:grid-cols-12 lg:gap-6 items-center pt-10 sm:pt-14 lg:pt-4 pb-16 lg:min-h-[calc(100svh-5rem)]`}>
        <div className="lg:col-span-7 min-w-0 relative z-10 pointer-events-none [&_a]:pointer-events-auto">
          <h1 className="text-[3.1rem] min-[400px]:text-6xl sm:text-8xl xl:text-[7.25rem] leading-[0.92] tracking-[-0.045em]">
            We build AI that keeps your data home.
          </h1>
          <p className="mt-7 lg:mt-9 text-lg sm:text-xl text-body leading-relaxed max-w-md">
            Junglans Solutions is an AI and custom software company in Coimbatore. We build private AI, internal tools and web apps for businesses.
          </p>
          <Link to="/#request-solution" className="btn btn-primary mt-8">Discuss your project</Link>
        </div>

        <div className="lg:col-span-5 min-w-0 mt-8 lg:mt-0">
          <DotFigure
            shape={picked || 'squirrel'}
            label={service ? service.label : 'The Junglans squirrel made of green dots'}
            className="aspect-square max-h-[56svh] lg:max-h-none lg:w-[108%] lg:-ml-[4%] cursor-pointer"
          />
          <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="What we build">
            {services.map((s) => (
              <button
                key={s.shape}
                type="button"
                aria-pressed={picked === s.shape}
                onClick={() => setPicked(picked === s.shape ? null : s.shape)}
                className={`press min-h-12 px-5 rounded-full text-base font-medium cursor-pointer ${
                  picked === s.shape ? 'bg-primary-deep text-white' : 'bg-surface-card text-primary-deep hover:bg-surface-strong'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 mx-auto max-w-sm min-h-20 text-center text-base text-body leading-relaxed">
            {service ? <>{service.text} <Link to={service.to} className={textLink}>See how it works</Link></> : 'Pick one to see what we build.'}
          </p>
        </div>
      </section>

      <section id="websites" className="bg-surface-card py-20 sm:py-32">
        <div className={wrap}>
          <h2 className={`${h2} mb-12 sm:mb-20`}>Open something we made</h2>
          <WorkShowcase />
        </div>
      </section>

      <section id="ecosystem" className={`${wrap} py-20 sm:py-36 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
        <div className="lg:col-span-5 min-w-0">
          <h2 className={h2}>Ask your data a question</h2>
          <p className="mt-6 text-lg sm:text-xl text-body leading-relaxed max-w-md">
            TalkToDB turns plain questions into answers. This small demo uses sample café data, so go ahead and ask.
          </p>
          <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-lg">
            <Link to="/product/talktodb" className={textLink}>About TalkToDB</Link>
            <Link to="/products" className={textLink}>All {projectsData.length} products</Link>
          </p>
        </div>
        <div className="lg:col-span-7 min-w-0"><AskDataDemo /></div>
      </section>

      <section id="process" className="bg-canvas-subtle py-20 sm:py-36">
        <div className={wrap}>
          <h2 className="sr-only">How we work</h2>
          <p className="font-heading text-3xl sm:text-5xl lg:text-6xl leading-[1.12] text-ink max-w-6xl text-pretty">
            Tell us the problem. We’ll build a small version you can try, then the real thing, and stay to look after it.
          </p>
          <p id="founder" className="mt-10 text-lg sm:text-xl"><Link to="/team" className={textLink}>Meet the people who’ll do it</Link></p>
        </div>
      </section>

      <div className={`${wrap} py-12 sm:py-20`}>
        <FaqSection heading="Good questions" items={faqs} />
      </div>

      <ContactBand
        id="request-solution"
        heading="What should we build?"
        text="A rough idea is enough. Tell us the problem and we’ll work out the right approach together."
      />
    </div>
  );
}
