import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../config';

const groups = [
  {
    title: 'Services',
    links: [
      ['/ai-software-development', 'AI software development'],
      ['/enterprise-ai', 'Private AI'],
      ['/local-first-software', 'Local-first apps'],
      ['/contact', 'Contact']
    ]
  },
  {
    title: 'Products',
    links: [
      ['/product/junglans-project-manager', 'Junglans Project Manager'],
      ['/product/jung', 'Jung'],
      ['/product/junglans-ide', 'Junglans IDE'],
      ['/product/junglans-chat', 'JunglansChat'],
      ['/product/talktodb', 'TalkToDB'],
      ['/products', 'All products']
    ]
  },
  {
    title: 'Developers',
    links: [
      ['/packages/trail', '@junglans/trail'],
      ['/packages/trail-server', '@junglans/trail-server'],
      ['/packages/trail-react', '@junglans/trail-react'],
      ['/packages/jung', 'jung'],
      ['/packages/junglans-trail', 'junglans-trail'],
      ['/packages', 'All packages']
    ]
  },
  {
    title: 'Company',
    links: [
      ['/team', 'Team'],
      ['/blogs', 'Blog'],
      ['/privacy', 'Privacy policy'],
      ['/terms', 'Terms of service']
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-hairline text-body">
      <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 grid grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-10">
        <div className="col-span-2">
          <div className="flex items-center gap-3">
            <img src="/squirrel_logo-128.webp" alt="" width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 object-contain rounded-lg" />
            <span className="font-heading text-xl text-ink">Junglans Solutions</span>
          </div>
          <p className="mt-4 text-base leading-relaxed max-w-xs">AI and custom software, built in Coimbatore, Tamil Nadu, India.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 inline-block text-base font-medium text-primary-deep underline underline-offset-4 break-all">{CONTACT_EMAIL}</a>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="text-base text-ink">{g.title}</h2>
            <ul className="mt-3">
              {g.links.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1.5 text-base hover:text-primary-deep hover:underline underline-offset-4 break-words">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12 py-6 border-t border-hairline-soft text-sm text-muted">© 2026 Junglans Solutions</p>
    </footer>
  );
}
