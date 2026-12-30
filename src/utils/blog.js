// The data has 19 narrow categories. Readers get these broader topics instead.
const TOPICS = {
  'Machine Learning Foundations': 'Machine learning',
  'Model Architectures': 'Machine learning',
  'LLM Evaluation & Benchmarking': 'Language models',
  'LLM Engineering': 'Language models',
  'AI Architecture & Agents': 'Language models',
  'RAG & Knowledge Retrieval': 'Language models',
  'AI Cybersecurity & Offensive Security': 'Security',
  'AI Mergers & Market Economics': 'AI industry',
  'AR/VR & Spatial Computing': 'AR and VR'
};

export const topicOf = (post) => TOPICS[post.category] || 'Robotics';

// Counted from the text at 200 words a minute, not the hand-written readTime.
export const readMinutes = (post) => Math.max(1, Math.round(post.content.split(/\s+/).length / 200));

const time = (post) => new Date(`${post.publishDate} UTC`).getTime();
export const isoDate = (post) => new Date(time(post)).toISOString().slice(0, 10);
export const displayDate = (post) =>
  new Date(time(post)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const byNewest = (posts) => [...posts].sort((a, b) => time(b) - time(a));
export const authorName = (post) => post.author?.name || 'Junglans Solutions';
