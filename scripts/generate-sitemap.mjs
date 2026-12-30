import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectsData } from '../src/data/projectsData.js';
import { blogsData } from '../src/data/blogsData.js';
import { packagesData } from '../src/data/packagesData.js';
import { isoDate } from '../src/utils/blog.js';

const SITE_URL = 'https://www.junglans.in';

const services = [
  ['/ai-software-development', 'AI software development', 'Assistants, agents and chatbots connected to a business’s own data and tools.'],
  ['/enterprise-ai', 'Private AI', 'Language models and document search that run on the client’s own servers or private cloud.'],
  ['/local-first-software', 'Local-first apps', 'Desktop, mobile and web apps that store data on the device and work offline.']
];

// lastmod is given only where there is a real date. A date that changes on every build teaches search engines to ignore it.
const pages = [
  '/', ...services.map(([path]) => path), '/products', '/packages', '/blogs', '/team', '/contact', '/privacy', '/terms',
  ...packagesData.map((p) => `/packages/${p.slug}`),
  ...projectsData.map((p) => `/product/${p.slug}`)
].map((path) => ({ path }));
blogsData.forEach((b) => pages.push({ path: `/blog/${b.slug}`, date: isoDate(b) }));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${SITE_URL}${p.path}</loc>${p.date ? `\n    <lastmod>${p.date}</lastmod>` : ''}\n  </url>`).join('\n')}
</urlset>
`;

// A short plain-text guide to the site for AI assistants (llmstxt.org).
const item = (path, name, text) => `- [${name}](${SITE_URL}${path}): ${text}`;
const llms = `# Junglans Solutions

> Junglans Solutions is an AI and custom software company in Coimbatore, Tamil Nadu, India. It builds AI assistants, private AI that runs on a client’s own servers, internal tools, web apps and apps that work offline.

## Services

${services.map((s) => item(...s)).join('\n')}

## Products

${projectsData.map((p) => item(`/product/${p.slug}`, p.name, p.status ? `${p.summary} Status: ${p.status}.` : p.summary)).join('\n')}

## Developer packages

${packagesData.map((p) => item(`/packages/${p.slug}`, p.name, p.summary)).join('\n')}

## Company

${item('/team', 'Team', 'The people who work at Junglans Solutions.')}
${item('/contact', 'Contact', 'How to discuss a project.')}
${item('/blogs', 'Guides', 'Technical articles on machine learning, language models, robotics and security.')}
`;

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(publicDir, { recursive: true });
writeFileSync(join(publicDir, 'sitemap.xml'), xml, 'utf8');
writeFileSync(join(publicDir, 'llms.txt'), llms, 'utf8');
console.log(`sitemap.xml (${pages.length} URLs) and llms.txt written`);
