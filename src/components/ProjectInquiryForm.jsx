import React, { useState } from 'react';
import { CONTACT_EMAIL } from '../config';

const PROJECT_TYPES = [
  'AI assistant or agent',
  'Private AI on our own servers',
  'Internal tool or web app',
  'Offline or local-first app',
  'Website',
  'One of your products',
  'Not sure yet'
];

const labelClass = 'block text-sm font-medium text-ink mb-1.5';
const inputClass = 'editorial-input w-full text-base px-3.5 h-12';

export default function ProjectInquiryForm({ initialType = PROJECT_TYPES[0], initialDetails = '' }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', type: initialType, details: initialDetails });
  const [draftOpened, setDraftOpened] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Project enquiry: ${form.type} (${form.company || form.name})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || 'Not given'}\nProject type: ${form.type}\n\n${form.details}`
  )}`;

  // There is no form backend yet: this opens a draft in the visitor's email app.
  // The confirmation must never say the message was received.
  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = mailto;
    setDraftOpened(true);
  };

  if (draftOpened) {
    return (
      <div role="status">
        <h3 className="text-2xl text-ink">One more step: press send</h3>
        <p className="mt-3 text-base text-body leading-relaxed">
          We opened a draft in your email app with your details filled in. Your message reaches us only when you send it.
        </p>
        <p className="mt-3 text-base text-body leading-relaxed">
          Nothing opened? Write to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary-deep underline underline-offset-4 break-all">{CONTACT_EMAIL}</a>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">Open the draft again</a>
          <button type="button" onClick={() => setDraftOpened(false)} className="btn btn-secondary">Edit my details</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="inq-name" className={labelClass}>Name</label>
          <input id="inq-name" type="text" required autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="inq-email" className={labelClass}>Email</label>
          <input id="inq-email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="inq-company" className={labelClass}>Company (optional)</label>
          <input id="inq-company" type="text" autoComplete="organization" value={form.company} onChange={set('company')} className={inputClass} />
        </div>
        <div>
          <label htmlFor="inq-type" className={labelClass}>What do you need?</label>
          <select id="inq-type" value={form.type} onChange={set('type')} className={inputClass}>
            {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="inq-details" className={labelClass}>Tell us about the project</label>
        <textarea id="inq-details" required rows={4} value={form.details} onChange={set('details')} className="editorial-input w-full text-base px-3.5 py-3" />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">Write the email</button>
      <p className="text-sm text-muted">This opens a ready-to-send draft in your email app.</p>
    </form>
  );
}
