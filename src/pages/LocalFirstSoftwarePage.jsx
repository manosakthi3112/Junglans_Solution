import React from 'react';
import ServiceLayout, { DetailList, wrap, h2Class } from '../components/ServiceLayout';
import OfflineDemo from '../components/OfflineDemo';

const benefits = [
  { title: 'It keeps working offline', text: 'People can read, add and change records in a basement, on the road or during an outage.' },
  { title: 'It responds straight away', text: 'The app reads from the device itself, so opening a record doesn’t mean waiting for a server.' },
  { title: 'Your data stays close', text: 'Records are kept on the device first. You decide whether they sync, and to which server.' },
  { title: 'You can take your data with you', text: 'We can store it in common formats such as SQLite, so it isn’t locked inside one app.' }
];

const good = ['Field sales, delivery and site inspection apps', 'Shops and clinics with unreliable internet', 'Desktop tools for sensitive files', 'Notes, planning and personal finance apps'];
const poor = ['Live auctions, bookings or stock where everyone must see the same number', 'Public websites that people visit once', 'Data sets too large to keep on a device'];

const faqs = [
  { q: 'What does “local-first” mean?', a: 'The app keeps its main copy of the data on your device instead of on a remote server. It works without a connection and can sync with other devices when one is available.' },
  { q: 'What happens if two people change the same record offline?', a: 'We agree the rules with you before building. Some changes can be merged automatically. For others, such as a price, it’s safer to show both versions and let a person choose.' },
  { q: 'What if someone loses their phone or laptop?', a: 'With sync or backup switched on, the data can be restored to a new device. For sensitive data we can also encrypt what’s stored on the device.' },
  { q: 'Which devices can you build for?', a: 'Windows, macOS, Linux, Android, iOS and the web browser. We’ll suggest what suits your users and budget.' },
  { q: 'Can you make our existing app work offline?', a: 'Often, yes, but it depends on how the app was built. We’d look at it first and tell you whether to extend it or rebuild part of it.' }
];

function FitList({ title, items, quiet }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-primary-deep">{title}</h3>
      <ul className="mt-5 space-y-6">
        {items.map((i) => (
          <li key={i} className={`font-heading text-2xl sm:text-3xl leading-[1.15] text-balance ${quiet ? 'text-muted' : 'text-ink'}`}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function LocalFirstSoftwarePage() {
  return (
    <ServiceLayout
      path="/local-first-software"
      name="Local-First Software Development"
      seo={{
        title: 'Local-First and Offline App Development',
        description: 'We build local-first software: desktop, mobile and web apps that store data on the device, respond quickly and keep working without the internet.',
        keywords: 'local-first software development, offline-first app development, offline mobile app, desktop app development India, SQLite apps'
      }}
      heading="Apps that work without the internet."
      intro="We build local-first software. It saves to the device first and syncs later, so a weak connection doesn’t stop anyone’s work."
      shape="offline"
      shapeLabel="A phone with a tick, made of green dots"
      demo={{
        heading: 'Switch the internet off',
        text: 'Then add a note. It’s saved straight away, and it syncs when you switch back on.',
        view: <OfflineDemo />
      }}
      faqs={faqs}
      contact={{ heading: 'Tell us where your app has to work', text: 'Describe who uses it, on which devices, and what goes wrong when the connection drops.', initialType: 'Offline or local-first app' }}
    >
      <section className={`${wrap} py-20 sm:py-32`}>
        <h2 className={`${h2Class} max-w-2xl mb-12 sm:mb-20`}>Why keep data on the device</h2>
        <DetailList items={benefits} />
      </section>

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-20 sm:py-32`}>
          <h2 className={`${h2Class} max-w-2xl`}>Is it right for your project?</h2>
          <div className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-16 lg:gap-24">
            <FitList title="A good fit" items={good} />
            <FitList title="Usually not a good fit" items={poor} quiet />
          </div>
        </div>
      </section>
      <div className="h-12 sm:h-20" />
    </ServiceLayout>
  );
}
