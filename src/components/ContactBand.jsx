import React from 'react';
import ProjectInquiryForm from './ProjectInquiryForm';
import { CONTACT_EMAIL } from '../config';

export default function ContactBand({ id, heading, text, initialType, initialDetails }) {
  return (
    <section id={id} className="bg-primary-deep">
      <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 text-white">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.08]">{heading}</h2>
          <p className="mt-5 text-lg text-surface-card leading-relaxed max-w-md">{text}</p>
          <p className="mt-8 text-base text-surface-card">
            Prefer email?<br />
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-lg font-medium text-white underline underline-offset-4 break-all">{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-10">
          <ProjectInquiryForm initialType={initialType} initialDetails={initialDetails} />
        </div>
      </div>
    </section>
  );
}
