import React from 'react';
import ServiceLayout, { DetailList, wrap, h2Class } from '../components/ServiceLayout';
import DataPathDemo from '../components/DataPathDemo';

const uses = [
  { title: 'Search your own documents', text: 'Ask about contracts, manuals or reports and get an answer with links to the pages it came from.' },
  { title: 'Draft and summarise', text: 'Turn long files into short notes, or prepare a first draft, without pasting them into a public AI tool.' },
  { title: 'Help inside your systems', text: 'Connect a private model to the internal tools your staff use, with access limited to what each person may see.' },
  { title: 'Models tuned to your terms', text: 'When a general model struggles with your vocabulary, we can adapt an open one using examples from your work.' }
];

const faqs = [
  { q: 'What is private AI?', a: 'Private AI is an AI model that runs on servers you control, either in your building or in your own cloud account. Your questions and files go to that model instead of a public AI service.' },
  { q: 'Can it run with no internet connection at all?', a: 'Yes. Open models can run entirely on hardware inside your network. Updates are then brought in by hand, following your own security process.' },
  { q: 'What hardware do we need?', a: 'It depends on the model and how many people use it at once. A smaller model can run on a single GPU, while a larger one needs a proper server. We’ll size it with you before you buy anything.' },
  { q: 'Is a private model as good as the well-known AI services?', a: 'For broad, difficult questions the largest hosted models are usually stronger. For focused work such as searching your documents, a smaller private model is often good enough. We test with your examples first.' },
  { q: 'Will this make us compliant with GDPR or other rules?', a: 'Not by itself. Keeping data on your own systems can make compliance simpler, but it also depends on your processes. We can work with your legal or compliance team on what the software needs to do.' },
  { q: 'Can we control who sees what?', a: 'Yes. We can plan access rules with you so that people only get answers from documents they’re already allowed to open.' }
];

export default function EnterpriseAiPage() {
  return (
    <ServiceLayout
      path="/enterprise-ai"
      name="Private AI for Business"
      seo={{
        title: 'Private AI and On-Premise LLM Deployment',
        description: 'We set up private AI for businesses: language models and document search that run on your own servers or private cloud, so sensitive files stay with you.',
        keywords: 'private AI, on-premise LLM, private LLM deployment, enterprise AI solutions, air-gapped AI, enterprise AI India'
      }}
      heading="Private AI on your own servers."
      intro="Give your team the help of a modern AI assistant without sending contracts, customer records or source code to an outside service."
      shape="private"
      shapeLabel="Servers and a padlock made of green dots"
      demo={{
        heading: 'Where does your question go?',
        text: 'Private isn’t always the right choice. Pick a setup and watch where a question travels.',
        view: <DataPathDemo />
      }}
      faqs={faqs}
      contact={{ heading: 'Tell us what has to stay private', text: 'Describe the data and who needs to use it. Please don’t include confidential details in this first message.', initialType: 'Private AI on our own servers' }}
    >
      <section className={`${wrap} py-20 sm:py-32`}>
        <h2 className={`${h2Class} max-w-2xl mb-12 sm:mb-20`}>What teams use it for</h2>
        <DetailList items={uses} />
      </section>
    </ServiceLayout>
  );
}
