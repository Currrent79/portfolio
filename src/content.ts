export type CollectionKey =
  | 'projects'
  | 'research'
  | 'walkthroughs'
  | 'certifications'
  | 'skills'
  | 'homelab'
  | 'blog'
  | 'experience'
  | 'achievements';

export type ContentItem = {
  slug: string;
  title: string;
  summary?: string;
  category?: string;
  tags?: string[];
  publishedAt?: string;
  featured?: boolean;
  body?: string;
};

// These collections intentionally begin empty. Add entries in Decap CMS under /admin.
const parseFrontmatter = (raw: string): ContentItem | undefined => {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return undefined;
  const body = raw.slice(match[0].length).trim();
  const values: Record<string, string> = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const pair = line.match(/^([\w-]+):\s*(.*)$/);
    if (pair) values[pair[1]] = pair[2].replace(/^['"]|['"]$/g, '');
  });
  return values.title ? { slug: values.slug || values.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), title: values.title, summary: values.summary, category: values.category, publishedAt: values.publishedAt, featured: values.featured === 'true', body } : undefined;
};

const load = (pattern: string): ContentItem[] => Object.entries(import.meta.glob('/content/**/*.md', { eager: true, query: '?raw', import: 'default' }))
  .filter(([path]) => path.includes(pattern))
  .map(([, raw]) => parseFrontmatter(raw as string))
  .filter((item): item is ContentItem => Boolean(item));

export const content: Record<CollectionKey, ContentItem[]> = {
  projects: load('/projects/'),
  research: load('/research-topics/'),
  walkthroughs: load('/walkthroughs/'),
  certifications: load('/certifications/'),
  skills: load('/skills/'),
  homelab: load('/homelab/'),
  blog: load('/blog/'),
  experience: load('/experience/'),
  achievements: load('/achievements/'),
};

export const profile = {
  name: 'Saugat Sharma Paudel',
  title: 'Ethical Hacker | Cybersecurity Engineer',
  education: 'BSc (Hons) Ethical Hacking and Cybersecurity',
  institution: 'Softwarica College',
  years: '2022–2025',
  github: 'https://github.com/Currrent79',
};

export const collectionMeta: Record<CollectionKey, { label: string; description: string; icon: string; fields: string[] }> = {
  projects: { label: 'Projects', description: 'Security work, builds, and technical experiments.', icon: '01', fields: ['Title', 'Description', 'Category', 'Technologies', 'Status', 'Screenshots', 'Documentation', 'GitHub link', 'Content', 'Publication date'] },
  research: { label: 'Research topics', description: 'Technical research and security findings.', icon: '02', fields: ['Title', 'Summary', 'Category', 'Tags', 'Methodology', 'Technical details', 'Findings', 'Code', 'Screenshots', 'References', 'Publication date'] },
  walkthroughs: { label: 'Write-ups & walkthroughs', description: 'Carefully documented labs and challenge walkthroughs.', icon: '03', fields: ['Title', 'Platform', 'Difficulty', 'Category', 'Environment', 'Methodology', 'Commands', 'Screenshots', 'Lessons learned'] },
  certifications: { label: 'Certifications', description: 'Verified certifications and credentials.', icon: '04', fields: ['Name', 'Issuer', 'Issue date', 'Expiry date', 'Credential ID', 'Verification link', 'Certificate file'] },
  skills: { label: 'Skills & arsenal', description: 'Capabilities, tools, and working knowledge.', icon: '05', fields: ['Name', 'Category', 'Proficiency', 'Description', 'Icon or logo', 'Featured'] },
  homelab: { label: 'Home lab', description: 'Lab environments, architecture notes, and configurations.', icon: '06', fields: ['Title', 'Environment', 'Architecture', 'Tools', 'Configuration', 'Screenshots', 'Documentation'] },
  blog: { label: 'Blog & notes', description: 'Notes, explainers, and longer-form security writing.', icon: '07', fields: ['Title', 'Summary', 'Category', 'Tags', 'Cover image', 'Markdown content', 'Publication date', 'Author'] },
  experience: { label: 'Experience', description: 'Professional timeline and role history.', icon: '08', fields: ['Role', 'Organization', 'Location', 'Start date', 'End date', 'Description', 'Responsibilities', 'Technologies'] },
  achievements: { label: 'Achievements', description: 'Milestones and recognitions.', icon: '09', fields: ['Title', 'Summary', 'Date', 'Organization', 'Link', 'Image'] },
};

export const navItems = [
  { href: '/', label: 'Index' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/research', label: 'Research' },
  { href: '/walkthroughs', label: 'Write-ups' },
  { href: '/skills', label: 'Arsenal' },
  { href: '/contact', label: 'Contact' },
];
