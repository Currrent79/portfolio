import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { collectionMeta, content, navItems, profile, type CollectionKey, type ContentItem } from './content';

type Theme = 'dark' | 'light';

const routes = [
  { path: '/about', label: 'About', eyebrow: '01 / profile' },
  { path: '/projects', label: 'Projects', eyebrow: '02 / collection' },
  { path: '/research', label: 'Research Topics', eyebrow: '03 / collection' },
  { path: '/walkthroughs', label: 'Write-ups & Walkthroughs', eyebrow: '04 / collection' },
  { path: '/certifications', label: 'Certifications', eyebrow: '05 / collection' },
  { path: '/skills', label: 'Skills & Arsenal', eyebrow: '06 / capability map' },
  { path: '/homelab', label: 'Home Lab', eyebrow: '07 / collection' },
  { path: '/blog', label: 'Blog & Notes', eyebrow: '08 / collection' },
  { path: '/experience', label: 'Experience', eyebrow: '09 / timeline' },
  { path: '/resume', label: 'CV / Resume', eyebrow: '10 / document' },
  { path: '/contact', label: 'Contact', eyebrow: '11 / connect' },
];

function go(path: string) {
  window.location.hash = path === '/' ? '/' : path;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function usePath() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onChange = () => setPath(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('ssp-theme') as Theme | null;
    return saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ssp-theme', theme);
  }, [theme]);
  return [theme, () => setTheme((value) => value === 'dark' ? 'light' : 'dark')];
}

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    }), { threshold: 0.08 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  });
}

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></>,
    moon: <><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"/></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 3.7 5 5 0 0 0 19.2 0S18 0 15 2.1a13.4 13.4 0 0 0-6 0C6 0 4.8 0 4.8 0a5 5 0 0 0-.1 3.7A5.4 5.4 0 0 0 3.2 7.5c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 9 18v4"/><path d="M9 18c-4.5 2-5-2-7-2"/></>,
    terminal: <><path d="m4 17 6-5-6-5M12 19h8"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    external: <><path d="M14 3h7v7M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
  };
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Header({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <a className="wordmark" href="#/" onClick={() => setOpen(false)} aria-label="Saugat Sharma Paudel home">
      <span className="wordmark-mark">S<span>/</span>P</span><span className="wordmark-name">Saugat Sharma<br />Paudel</span>
    </a>
    <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Primary navigation">
      {navItems.map((item, index) => <a href={`#${item.href}`} key={item.href} className={index === 0 ? 'active-nav' : ''} onClick={() => setOpen(false)}>{item.label}<sup>{String(index).padStart(2, '0')}</sup></a>)}
    </nav>
    <div className="header-actions">
      <button className="theme-toggle" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /><span>{theme === 'dark' ? 'Light' : 'Dark'}</span></button>
      <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu"><Icon name="menu" /></button>
    </div>
  </header>;
}

function StatusPill({ children = 'Available for opportunities' }: { children?: React.ReactNode }) {
  return <span className="status-pill"><span className="status-dot" />{children}</span>;
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div data-reveal className={`reveal ${className}`} style={{ '--delay': `${delay}ms` } as React.CSSProperties}>{children}</div>;
}

function BackgroundCode() {
  const rows = ['0x53 0x41 0x55 0x47 0x41 0x54', 'const perimeter = observe(surface);', '01001000 01000001 01000011 01001011', 'AUTH / INTEGRITY / ACCESS / SIGNAL', 'if (threat.detected) { isolate(); }', 'sha256: 8f4c...d19a / verified', 'map["exposure"] = reduce(attack_surface);'];
  return <div className="code-field" aria-hidden="true">{rows.concat(rows).map((row, index) => <span key={index}>{row}</span>)}</div>;
}

function Terminal() {
  type Line = { command?: string; response: React.ReactNode };
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Line[]>([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);
  const commands = ['help', 'whoami', 'about', 'skills', 'projects', 'research', 'walkthroughs', 'certificates', 'github', 'contact', 'clear'];
  const execute = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') { setHistory([]); setInput(''); return; }
    const response: Record<string, React.ReactNode> = {
      help: <span>Available: {commands.map((item) => <b key={item}>{item} </b>)}</span>,
      whoami: <span><strong>{profile.name}</strong><br />{profile.title}</span>,
      about: <span>Security-focused builder. Explore the profile at <a href="#/about">#/about</a>.</span>,
      skills: <span>{content.skills.length ? `${content.skills.length} entries indexed.` : 'Arsenal is being indexed. Add skills through /admin.'}</span>,
      projects: <span>{content.projects.length ? `${content.projects.length} project(s) available.` : 'No public projects indexed yet.'}</span>,
      research: <span>{content.research.length ? `${content.research.length} research notes available.` : 'No public research notes indexed yet.'}</span>,
      walkthroughs: <span>{content.walkthroughs.length ? `${content.walkthroughs.length} walkthrough(s) available.` : 'No walkthroughs indexed yet.'}</span>,
      certificates: <span>{content.certifications.length ? `${content.certifications.length} credential(s) available.` : 'No certifications indexed yet.'}</span>,
      github: <span>Remote: <a href={profile.github} target="_blank" rel="noreferrer">github.com/Currrent79 ↗</a></span>,
      contact: <span>Open <a href="#/contact">#/contact</a> to find the available channels.</span>,
    };
    setHistory((current) => [...current, { command: raw.trim(), response: response[command] || <span>Command not found. Type <strong>help</strong> for the index.</span> }]);
    setInput('');
  };
  useEffect(() => { terminalRef.current?.scrollTo({ top: terminalRef.current.scrollHeight }); }, [history]);
  const complete = () => {
    const match = commands.find((command) => command.startsWith(input.toLowerCase()));
    if (match) setInput(match);
  };
  return <div className="terminal-window" data-reveal>
    <div className="terminal-bar"><div className="terminal-dots"><i /><i /><i /></div><span>ssp@portfolio: ~</span><span className="terminal-live"><span className="status-dot" /> SIMULATED SHELL</span></div>
    <div className="terminal-body" ref={terminalRef}>
      <div className="terminal-line muted">Last login: <span>now</span> · session is read-only</div>
      <div className="terminal-line"><span className="prompt">ssp@portfolio</span><span className="prompt-separator">:</span><span className="prompt-path">~</span><span className="prompt-symbol">$</span> <span>type <b>help</b> to inspect available routes</span></div>
      {history.map((line, index) => <div key={`${line.command}-${index}`} className="history-block"><div className="terminal-line"><span className="prompt">ssp@portfolio</span><span className="prompt-separator">:</span><span className="prompt-path">~</span><span className="prompt-symbol">$</span> {line.command}</div><div className="terminal-response">{line.response}</div></div>)}
      <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); execute(input); setHistoryCursor(-1); }}><span className="prompt-symbol">$</span><input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Tab') { event.preventDefault(); complete(); } else if (event.key === 'ArrowUp') { event.preventDefault(); const next = Math.min(historyCursor + 1, history.length - 1); setHistoryCursor(next); setInput(history[history.length - 1 - next]?.command || ''); } else if (event.key === 'ArrowDown') { event.preventDefault(); const next = Math.max(historyCursor - 1, -1); setHistoryCursor(next); setInput(next < 0 ? '' : history[history.length - 1 - next]?.command || ''); } }} aria-label="Simulated terminal input" autoComplete="off" spellCheck="false" placeholder="enter command…" /><span className="cursor-block" /></form>
    </div>
    <div className="terminal-foot"><span>↑ ↓ history</span><span>tab autocomplete</span><span>no OS commands executed</span></div>
  </div>;
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="arrow-link" href={href}>{children}<Icon name="arrow" /></a>;
}

function Home() {
  return <main>
    <section className="hero section-shell">
      <BackgroundCode />
      <div className="hero-grid">
        <Reveal className="hero-copy"><StatusPill /><p className="overline">Cybersecurity / ethical hacking / Nepal</p><h1>Security is a<br /><em>practice,</em><br /><span>not a posture.</span></h1><p className="hero-intro">I’m <strong>{profile.name}</strong>, an ethical hacker and cybersecurity engineer interested in understanding systems deeply — then making them harder to break.</p><div className="hero-links"><ArrowLink href="#/about">Read the profile</ArrowLink><a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub ↗</a></div></Reveal>
        <Reveal className="hero-aside" delay={140}><div className="hero-index"><span>FIELD NOTE / 0001</span><span>27.7172° N, 85.3240° E</span></div><div className="signal-box"><div className="signal-ring"><span>SP</span></div><div><span className="small-label">SYSTEM / STATUS</span><strong>Curious by default<span className="blink">_</span></strong><span className="signal-caption">Build. Break. Learn. Document.</span></div></div><div className="hero-stats"><div><strong>2022—25</strong><span>Education</span></div><div><strong>01</strong><span>Open channel</span></div><div><strong>∞</strong><span>Learning loop</span></div></div></Reveal>
      </div>
      <div className="scroll-cue"><span className="scroll-line" /> scroll to explore</div>
    </section>
    <section className="terminal-section section-shell"><div className="section-heading"><div><p className="overline">Interactive / 00</p><h2>Talk to the <em>interface.</em></h2></div><p>A read-only portfolio shell. Try a command — nothing leaves this browser.</p></div><Terminal /></section>
    <section className="feature-section section-shell"><div className="section-heading"><div><p className="overline">Directory / 01</p><h2>Open <em>surfaces.</em></h2></div><ArrowLink href="#/projects">View all routes</ArrowLink></div><div className="feature-grid">{routes.slice(0, 6).map((item, index) => <a className="feature-row" href={`#${item.path}`} key={item.path} data-reveal style={{ '--delay': `${index * 45}ms` } as React.CSSProperties}><span className="feature-number">{String(index + 1).padStart(2, '0')}</span><span className="feature-name">{item.label}</span><span className="feature-status">{item.path === '/about' || item.path === '/contact' ? 'profile' : 'empty / ready'}</span><Icon name="arrow" /></a>)}</div></section>
    <section className="closing-section section-shell"><Reveal className="closing-card"><span className="overline">A quiet invitation</span><h2>Have a system<br />worth <em>understanding?</em></h2><ArrowLink href="#/contact">Start a conversation</ArrowLink></Reveal></section>
  </main>;
}

function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description: string }) {
  return <div className="page-header section-shell"><Reveal><p className="overline">{eyebrow}</p><h1>{title}</h1><p className="page-lede">{description}</p></Reveal></div>;
}

function About() {
  return <main><PageHeader eyebrow="01 / profile" title={<>The person behind<br /><em>the perimeter.</em></>} description="A profile built around curiosity, disciplined practice, and the habit of documenting what I learn." /><section className="about-body section-shell"><Reveal className="about-lead"><span className="big-index">01</span><p>I’m <strong>{profile.name}</strong> — an {profile.title.toLowerCase()}. My work sits at the intersection of technical curiosity and responsible security practice.</p></Reveal><div className="about-columns"><Reveal><p className="overline">Education</p><h3>{profile.education}</h3><p className="muted-text">{profile.institution}<br />{profile.years}</p></Reveal><Reveal delay={100}><p className="overline">Working principle</p><h3>Understand the system before making a claim about it.</h3><p className="muted-text">This space will grow through published projects, research, write-ups, and notes managed from the CMS.</p></Reveal></div><Reveal className="about-note"><span className="quote-mark">“</span><p>The best security work makes complexity legible.</p></Reveal></section></main>;
}

function EmptyState({ meta, query = '' }: { meta: typeof collectionMeta[CollectionKey]; query?: string }) {
  return <div className="empty-state"><span className="empty-code">{meta.icon} / 204</span><h2>{query ? 'No matching entries.' : 'This index is quiet.'}</h2><p>{query ? 'Try a different search term or clear the filter.' : `${meta.label} will appear here when it is published through the CMS.`}</p><a href="/admin/" className="button-link">Open CMS <Icon name="arrow" /></a></div>;
}

function CollectionCard({ item, collection }: { item: ContentItem; collection: CollectionKey }) {
  const route = collection === 'research' ? 'research-topics' : collection;
  return <a className="collection-card" href={`#/${route}/${item.slug}`}><span className="card-kicker">{item.category || 'Entry'} <span>↗</span></span><h3>{item.title}</h3><p>{item.summary || 'Open this entry for the full technical record.'}</p>{item.tags && <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</a>;
}

function CollectionPage({ collection, eyebrow, title, description, filters = true }: { collection: CollectionKey; eyebrow: string; title: React.ReactNode; description: string; filters?: boolean }) {
  const meta = collectionMeta[collection];
  const items = content[collection];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const categories = useMemo(() => ['all', ...Array.from(new Set(items.map((item) => item.category).filter(Boolean) as string[]))], [items]);
  const visible = items.filter((item) => `${item.title} ${item.summary || ''} ${(item.tags || []).join(' ')}`.toLowerCase().includes(query.toLowerCase()) && (category === 'all' || item.category === category));
  return <main><PageHeader eyebrow={eyebrow} title={title} description={description} /><section className="collection-body section-shell">{filters && <div className="collection-tools"><label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${meta.label.toLowerCase()}…`} /></label><div className="filter-row">{categories.map((item) => <button className={category === item ? 'filter active-filter' : 'filter'} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div></div>}{visible.length ? <div className="collection-grid">{visible.map((item) => <CollectionCard item={item} collection={collection} key={item.slug} />)}</div> : <EmptyState meta={meta} query={query} />}<div className="schema-strip"><span className="overline">Template schema</span><p>{meta.fields.join(' · ')}</p></div></section></main>;
}

function Skills() { return <CollectionPage collection="skills" eyebrow="06 / capability map" title={<>Tools are useful.<br /><em>Judgment is the skill.</em></>} description="A structured index for capabilities, tools, and the context in which they are used." />; }

function Resume() {
  return <main><PageHeader eyebrow="10 / document" title={<>Curriculum<br /><em>vitae.</em></>} description="A clean resume surface, ready for a PDF supplied through the CMS." /><section className="resume-body section-shell"><Reveal className="resume-card"><div className="resume-top"><span className="overline">{profile.name}</span><span className="muted-text">Resume / current version</span></div><div className="resume-placeholder"><span className="document-mark">PDF</span><h2>No resume uploaded yet.</h2><p>Upload a PDF in the CMS to make the latest version available here.</p><a className="button-link disabled-link" href="#/resume" aria-disabled="true">Download PDF <Icon name="arrow" /></a></div></Reveal></section></main>;
}

function Contact() {
  return <main><PageHeader eyebrow="11 / connect" title={<>Leave a<br /><em>signal.</em></>} description="For conversations about security, responsible research, or a useful problem to take apart." /><section className="contact-body section-shell"><Reveal className="contact-panel"><span className="overline">Available channels</span><h2>Let’s make the<br /><em>first connection.</em></h2><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /><span><small>Code / public work</small>GitHub <b>↗</b></span></a><div className="contact-link-disabled"><span className="contact-symbol">@</span><span><small>Direct email</small>Add email in CMS</span></div></div></Reveal><Reveal className="contact-aside" delay={120}><span className="overline">Protocol</span><p>Keep it specific. Share context, constraints, and what you have already tried.</p><div className="protocol-line"><span className="status-dot" /> channel ready</div></Reveal></section></main>;
}

function DetailPage({ path }: { path: string }) {
  const [collection, slug] = path.replace(/^\//, '').split('/');
  const key = collection === 'research-topics' ? 'research' : collection as CollectionKey;
  const item = content[key]?.find((entry) => entry.slug === slug);
  if (item) return <main><PageHeader eyebrow={`${collection} / entry`} title={<>{item.title}</>} description={item.summary || 'Technical record.'} /><section className="detail-body section-shell"><article className="detail-content">{item.body ? item.body.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph.replace(/^#+\s*/, '').replace(/[*_`]/g, '')}</p>) : <p>No body content has been added yet.</p>}</article></section></main>;
  const meta = collectionMeta[key];
  return meta ? <main><PageHeader eyebrow={`${meta.label} / entry`} title={<>Entry<br /><em>not found.</em></>} description="This route is ready for a CMS entry, but no published content matches it." /><section className="detail-body section-shell"><EmptyState meta={meta} /></section></main> : <NotFound />;
}

function NotFound() { return <main><PageHeader eyebrow="404 / signal lost" title={<>Route not<br /><em>found.</em></>} description="The requested surface is not indexed in this portfolio." /><section className="detail-body section-shell"><ArrowLink href="#/">Return to index</ArrowLink></section></main>; }

function App() {
  const path = usePath();
  const [theme, toggle] = useTheme();
  useReveal();
  const exact = path.replace(/\/$/, '') || '/';
  const knownCollection = exact === '/research-topics' ? 'research' : exact.slice(1) as CollectionKey;
  let page: React.ReactNode;
  if (exact === '/') page = <Home />;
  else if (exact === '/about') page = <About />;
  else if (exact === '/skills') page = <Skills />;
  else if (exact === '/resume') page = <Resume />;
  else if (exact === '/contact') page = <Contact />;
  else if (collectionMeta[knownCollection]) { const route = routes.find((item) => item.path === exact); page = <CollectionPage collection={knownCollection} eyebrow={route?.eyebrow || `${collectionMeta[knownCollection].label} / collection`} title={route?.label || collectionMeta[knownCollection].label} description={collectionMeta[knownCollection].description} />; }
  else page = <DetailPage path={exact} />;
  return <><Header theme={theme} toggle={toggle} /><div className="page-transition" key={exact}>{page}</div><footer className="site-footer section-shell"><span>© {new Date().getFullYear()} {profile.name}</span><span>Built with care / <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></span><a href="#/resume">CV / Resume</a></footer></>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
