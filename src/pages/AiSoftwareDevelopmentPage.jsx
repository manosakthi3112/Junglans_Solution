import React from 'react';
import { Link } from 'react-router-dom';
import ServiceLayout, { DetailList, wrap, h2Class } from '../components/ServiceLayout';
import AssistantDemo from '../components/AssistantDemo';

const builds = [
  { title: 'Assistants for your team', text: 'Staff ask a question in plain language and get an answer drawn from your documents, policies or past work.' },
  { title: 'Agents that handle routine tasks', text: 'Software that reads a request, takes the steps you’ve allowed and asks a person before anything important happens.' },
  { title: 'Chatbots for customers', text: 'Answers on your website based on your own content, with a clear way to reach a person.' },
  { title: 'Questions to your database', text: 'Managers ask for a figure in plain language and see the result as a table or chart, without writing SQL.' },
  { title: 'AI inside software you already use', text: 'Search, summaries or drafting added to your existing system, so nobody has to learn a new tool.' }
];

const examples = [
  { name: 'TalkToDB', text: 'Turns spoken or typed questions into database queries and charts.', to: '/product/talktodb' },
  { name: 'Jung', text: 'Records which code changes came from AI, with the prompt, plan and cost behind each one.', to: '/product/jung' },
  { name: 'Junglans IDE', text: 'A code editor where several AI agents plan, write and review changes.', to: '/product/junglans-ide' },
  { name: 'JunglansForge', text: 'A visual builder for AI chatbots. Opens in a new tab.', href: 'https://jungforge.junglans.in/' }
];

const faqs = [
  { q: 'What is AI software development?', a: 'It means building software that uses AI models to do part of the work, such as answering questions, reading documents or handling routine requests. We connect the model to your data and tools, test it with your examples and decide with you where a person must approve.' },
  { q: 'We’re not sure AI is the right answer. Can you help us decide?', a: 'Yes. Tell us about the task and how it’s done today. Sometimes a simple automation or a better form solves the problem, and we’ll say so.' },
  { q: 'Which AI models do you use?', a: 'It depends on the task, your budget and how private the data is. We can use a hosted service such as Claude, GPT or Gemini, or an open model running on your own servers.' },
  { q: 'What happens when the AI gets something wrong?', a: 'AI does make mistakes, so we plan for them. We test with your real examples, show where answers came from when we can, and keep a person in charge of important decisions.' },
  { q: 'What do you need from us to start?', a: 'A description of the problem, a few real examples and someone who knows the work well. We can sort out technical access after the first discussion.' },
  { q: 'What does it cost to run after launch?', a: 'Hosted models usually charge by use, while your own servers have a more fixed cost. We’ll compare both with you before you choose.' }
];

export default function AiSoftwareDevelopmentPage() {
  return (
    <ServiceLayout
      path="/ai-software-development"
      name="AI Software Development"
      seo={{
        title: 'AI Software Development Company in India',
        description: 'Custom AI software development from Coimbatore, India. We build AI assistants, agents, chatbots and database tools that fit the way your team already works.',
        keywords: 'AI software development company, custom AI development India, AI agents, AI chatbot development, AI company Coimbatore'
      }}
      heading="Hand the routine work to AI."
      intro="AI software development for businesses. We build assistants and agents that connect to your own data and tools, starting with one task worth fixing."
      shape="assistant"
      shapeLabel="A speech bubble made of green dots"
      demo={{
        heading: 'You stay in charge',
        text: 'Give this example assistant a customer’s message. It does the legwork, then asks before anything important happens.',
        view: <AssistantDemo />
      }}
      faqs={faqs}
      contact={{ heading: 'Tell us which task to fix first', text: 'Describe what takes too long today. We’ll tell you whether AI is a good way to improve it.', initialType: 'AI assistant or agent' }}
    >
      <section className={`${wrap} py-20 sm:py-32`}>
        <h2 className={`${h2Class} max-w-2xl mb-12 sm:mb-20`}>What we can build</h2>
        <DetailList items={builds} />
      </section>

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-20 sm:py-32`}>
          <h2 className={`${h2Class} max-w-2xl`}>AI tools we’ve designed ourselves</h2>
          <ul className="mt-12 sm:mt-16 grid md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-12">
            {examples.map((e) => {
              const Tag = e.to ? Link : 'a';
              return (
                <li key={e.name}>
                  <Tag {...(e.to ? { to: e.to } : { href: e.href, target: '_blank', rel: 'noopener noreferrer' })} className="group block">
                    <h3 className="text-3xl sm:text-5xl leading-[1.05] text-ink group-hover:text-primary-deep transition-colors">{e.name}</h3>
                    <p className="mt-3 text-base sm:text-lg text-body leading-relaxed max-w-lg">{e.text}</p>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <div className="h-12 sm:h-20" />
    </ServiceLayout>
  );
}
