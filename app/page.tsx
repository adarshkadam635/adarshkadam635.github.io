'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Bookmark, BookOpen, BriefcaseBusiness, Check, Download, Github, Linkedin, Mail, MapPin, Search, UserRound, X } from 'lucide-react';
import ShinyText from '@/components/react-bits/ShinyText/ShinyText';
import ParticleText from '@/components/react-bits/ParticleText/ParticleText';
import StrokeText from '@/components/react-bits/StrokeText/StrokeText';
import { caseStudies, certifications, education, experiences, profile, projects, skills } from '@/data/portfolio';

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const uniqueCompanies = [...new Set(experiences.map((experience) => experience.company))];
const firstName = profile.name.split(' ')[0];
const resumeUrl = '/Adarsh_Kadam_Resume.pdf';

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const image = 'previewImage' in project ? project.previewImage : undefined;
  const source = 'sourceUrl' in project ? project.sourceUrl : undefined;
  return <article className={`showcase-card showcase-card-${index + 1}`} id={`project-${project.id}`}>
    <div className="showcase-copy"><span className="project-meta">{project.category} <span>·</span> {project.period}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div><div className="showcase-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live project`}><ArrowUpRight size={19} /></a>}{source && <a href={source} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code`}><Github size={18} /></a>}</div></div>
    <div className="showcase-media">{image ? <Image src={image} alt={'previewAlt' in project && project.previewAlt ? project.previewAlt : `${project.title} preview`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 800px" unoptimized={image.endsWith('.svg')} /> : <div className="showcase-placeholder"><span>{project.title}</span></div>}</div>
  </article>;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'case-studies'>('portfolio');
  const searchRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const profileTriggerRef = useRef<HTMLElement | null>(null);
  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter((project) => `${project.title} ${project.description} ${project.category} ${project.tech.join(' ')}`.toLowerCase().includes(term));
  }, [query]);

  useEffect(() => {
    try { setSaved(localStorage.getItem('adarsh-portfolio-saved') === 'true'); } catch { /* Storage may be unavailable. */ }
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setProfileOpen(false); setSearchOpen(false); setMobileSearchOpen(false); } };
    const onPointerDown = (event: PointerEvent) => { if (!searchRef.current?.contains(event.target as Node) && !(event.target as Element).closest('.mobile-search-trigger')) { setSearchOpen(false); setMobileSearchOpen(false); } };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => { document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onPointerDown); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = profileOpen ? 'hidden' : '';
    if (profileOpen) modalCloseRef.current?.focus();
    else profileTriggerRef.current?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (!profileOpen || event.key !== 'Tab') return;
      const items = modalCloseRef.current?.closest('[role="dialog"]')?.querySelectorAll<HTMLElement>('button, a[href]');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trapFocus);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', trapFocus); };
  }, [profileOpen]);

  const toggleSaved = () => { const next = !saved; setSaved(next); try { localStorage.setItem('adarsh-portfolio-saved', String(next)); } catch { /* Save only lasts for this visit. */ } };
  const openProfile = () => { profileTriggerRef.current = document.activeElement as HTMLElement; setProfileOpen(true); };
  const openProject = () => { setSearchOpen(false); setMobileSearchOpen(false); setQuery(''); setActiveTab('portfolio'); };

  return <div className="directory-page">
    <a className="skip-link" href="#portfolio">Skip to portfolio</a>
    <header className="directory-header">
      <a className="directory-brand" href="#portfolio" aria-label="Adarsh Kadam portfolio home"><span className="directory-brand-mark">AK<span>.</span></span><span>ADARSH<br />KADAM</span></a>
      <div className={`header-search ${mobileSearchOpen ? 'mobile-search-open' : ''}`} ref={searchRef}>
        <Search size={20} aria-hidden="true" /><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} placeholder="Search projects or skills" aria-label="Search projects or skills" aria-expanded={searchOpen} aria-controls="project-search-results" />
        {searchOpen && <div className="search-results" id="project-search-results"><p>{query.trim() ? `${searchResults.length} matching projects` : 'Explore projects'}</p>{searchResults.length ? searchResults.map((project) => <a key={project.id} href={`#project-${project.id}`} onClick={openProject}><span>{project.title}</span><ArrowUpRight size={15} /></a>) : <span className="no-results">No projects found. Try a skill such as Python or AI.</span>}</div>}
      </div>
      <div className="directory-header-actions"><button className="mobile-search-trigger" type="button" aria-label={mobileSearchOpen ? 'Close search' : 'Open search'} aria-expanded={mobileSearchOpen} onClick={() => { setMobileSearchOpen(!mobileSearchOpen); setSearchOpen(!mobileSearchOpen); }}><Search size={20} /></button><a className="header-resume" href={resumeUrl} download>Download résumé <Download size={15} /></a><a className="header-github" href={profile.contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a></div>
    </header>

    <aside className="profile-sidebar" aria-label="Profile navigation">
      <div className="sidebar-person"><Image src="/adarsh.png" alt="Adarsh Kadam" width={120} height={120} priority /><h2>{profile.name}</h2><p>AI Engineer &amp; ML Builder</p><span className="sidebar-location"><MapPin size={15} fill="currentColor" />India</span><div className="sidebar-experience"><span>Experience includes:</span><strong>{uniqueCompanies.join(' · ')}</strong><small>AI development since 2025</small></div></div>
      <div className="sidebar-actions"><a href={`mailto:${profile.contact.email}`} className="message-button"><Mail size={21} />Message</a><button type="button" className={`save-button ${saved ? 'is-saved' : ''}`} onClick={toggleSaved} aria-label={saved ? 'Remove saved portfolio' : 'Save this portfolio'} aria-pressed={saved}>{saved ? <Check size={21} /> : <Bookmark size={20} />}</button></div>
      <nav className="sidebar-nav" aria-label="Portfolio sections"><button type="button" onClick={openProfile}><UserRound size={22} />Profile</button><a href="#portfolio" className={activeTab === 'portfolio' ? 'active' : ''} onClick={() => setActiveTab('portfolio')}><BriefcaseBusiness size={21} />Portfolio</a><a href="#case-studies" className={activeTab === 'case-studies' ? 'active' : ''} onClick={() => setActiveTab('case-studies')}><BookOpen size={22} />Case studies</a></nav>
      <div className="sidebar-footer"><a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={`mailto:${profile.contact.email}`} aria-label="Email"><Mail size={18} /></a></div>
    </aside>

    <main className="portfolio-main" id="portfolio">
      <nav className="mobile-tabs" aria-label="Portfolio sections"><button type="button" onClick={openProfile}>Profile</button><a href="#portfolio" className={activeTab === 'portfolio' ? 'active' : ''} onClick={() => setActiveTab('portfolio')}>Portfolio</a><a href="#case-studies" className={activeTab === 'case-studies' ? 'active' : ''} onClick={() => setActiveTab('case-studies')}>Case studies</a></nav>
      <section className="intro-section" aria-labelledby="intro-title"><div className="intro-orb" aria-hidden="true" /><div className="intro-lines" aria-hidden="true" /><nav className="intro-nav" aria-label="In-page navigation"><a className="intro-monogram" href="#portfolio" aria-label="Back to top">AK</a><span aria-hidden="true" /><a href="#work">Work</a><a href="#about">About me</a><a href="#contact">Contact</a><a href={resumeUrl} download>Resume ↗</a></nav><div className="intro-portrait"><Image src="/adarsh.png" alt="" fill sizes="120px" /></div><div className="intro-content"><p className="intro-eyebrow"><ShinyText text="AI FULLSTACK ENGINEER" color="#c2aeb4" shineColor="#ffffff" speed={3} /></p><h1 id="intro-title" className="particle-hero-heading" aria-label={`Hi there, I am ${firstName}`}><ParticleText text="Hi there," color="#ffffff" highlightColor="#c2aeb4" intro="gather" gatherDuration={1400} stagger={300} scatter={160} particleSize={2} density={4} glow={true} idleDrift={0.6} pointerRepel={38} repelRadius={110} fontSize="clamp(2.5rem, 7vw, 6rem)" fontWeight={800} fontFamily="inherit" style={{ height: 'clamp(90px, 11vw, 155px)', minHeight: 'clamp(90px, 11vw, 155px)' }} /><ParticleText text={`I am ${firstName}`} color="#ffffff" highlightColor="#c2aeb4" intro="gather" gatherDuration={1600} stagger={350} scatter={180} particleSize={2} density={4} glow={true} idleDrift={0.6} pointerRepel={38} repelRadius={110} fontSize="clamp(2.5rem, 7vw, 6rem)" fontWeight={800} fontFamily="inherit" style={{ height: 'clamp(90px, 11vw, 155px)', minHeight: 'clamp(90px, 11vw, 155px)' }} /></h1><div className="stroke-hero-heading" aria-hidden="true"><StrokeText text="Hi there," strokeColor="#c2aeb4" fillColor="#ffffff" trigger="mount" fillMode="wipe" wipeFrom="left" fontSize={80} fontWeight={800} fontFamily="inherit" letterSpacing={-2} drawDuration={1.3} fillDelay={0.15} stagger={0.04} hoverRedraw={false} /><StrokeText text={`I am ${firstName}`} strokeColor="#c2aeb4" fillColor="#ffffff" trigger="mount" fillMode="wipe" wipeFrom="left" fontSize={80} fontWeight={800} fontFamily="inherit" letterSpacing={-2} drawDuration={1.5} fillDelay={0.15} stagger={0.04} hoverRedraw={false} /></div><p>{profile.positioning} I build practical AI applications, from intelligent agents to machine learning systems.</p><a className="intro-cta" href="#contact">Get in touch <ArrowUpRight size={18} /></a></div><a className="intro-scroll" href="#work">Scroll to explore <ArrowDown size={15} /></a></section>

      <motion.section className="content-section work-section" id="work" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}}><motion.div className="section-header" variants={fadeUp}><span>01 / SELECTED WORK</span><h2>A few things I&apos;ve built</h2><p>Real projects across AI, enterprise software, and applied machine learning.</p></motion.div><motion.div className="showcase-grid" variants={fadeUp}>{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</motion.div></motion.section>

      <motion.section className="content-section case-section" id="case-studies" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}}><motion.div className="section-header" variants={fadeUp}><span>02 / CASE STUDIES</span><h2>Behind the work</h2><p>The challenge, the approach, and the outcome.</p></motion.div><motion.div className="case-grid" variants={stagger}>{caseStudies.map((study, index) => { const project = projects.find((item) => item.id === study.projectId); if (!project) return null; return <motion.article className="case-card" key={study.projectId} variants={fadeUp}><span>0{index + 1} / {project.category}</span><h3>{project.title}</h3><dl><div><dt>Challenge</dt><dd>{study.challenge}</dd></div><div><dt>Approach</dt><dd>{study.approach}</dd></div><div><dt>Outcome</dt><dd>{study.outcome}</dd></div></dl>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Explore project <ArrowUpRight size={18} /></a>}</motion.article>; })}</motion.div></motion.section>

      <motion.section className="content-section about-section" id="about" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}}><motion.div className="section-header" variants={fadeUp}><span>03 / ABOUT ME</span><h2>A bit about me</h2></motion.div><motion.div className="about-grid" variants={stagger}><motion.article className="about-card about-context" variants={fadeUp}><h3>Some context</h3><p>I&apos;m an AI Engineer and Computer Science graduate from Lovely Professional University. I turn complex problems into practical systems, from intelligent agents to deep learning applications.</p><p>My favorite part is connecting a promising idea to something people can actually use.</p></motion.article><motion.div className="about-photo" variants={fadeUp}><Image src="/adarsh.png" alt="Adarsh Kadam portrait" fill sizes="(max-width: 700px) 100vw, 330px" /></motion.div><motion.article className="about-card education-card" variants={fadeUp}><h3>Education</h3><span>{education.period}</span><strong>{education.degree}</strong><p>{education.field}<br />{education.institution}</p></motion.article><motion.article className="about-card experience-card" variants={fadeUp}><div className="card-heading"><h3>Work experience</h3><a href={resumeUrl} download>Résumé <ArrowUpRight size={17} /></a></div><div className="experience-list">{experiences.map((experience) => <div key={`${experience.company}-${experience.role}`}><span>{experience.period}</span><strong>{experience.role}</strong><p>{experience.company} · {experience.employmentType}</p></div>)}</div></motion.article></motion.div></motion.section>

      <motion.section className="content-section skills-section" id="skills" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}}><motion.div className="section-header" variants={fadeUp}><span>04 / TOOLKIT</span><h2>What I work with</h2></motion.div><motion.div className="skills-grid" variants={stagger}>{Object.entries(skills).map(([category, items]) => <motion.article key={category} className="skill-group" variants={fadeUp}><h3>{category}</h3><div>{items.slice(0, 8).map((item) => <span key={item}>{item}</span>)}</div></motion.article>)}</motion.div><motion.div className="certifications" variants={fadeUp}><h3>Continuing to learn</h3><ul>{certifications.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul></motion.div></motion.section>

      <motion.section className="contact-section" id="contact" variants={stagger} initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}}><div className="contact-orb" aria-hidden="true" /><motion.span variants={fadeUp}>05 / LET&apos;S CONNECT</motion.span><motion.h2 variants={fadeUp}>Your turn. Say hello.</motion.h2><motion.p variants={fadeUp}>Have an interesting challenge, a collaboration in mind, or just want to talk about AI?</motion.p><motion.div className="contact-actions" variants={fadeUp}><a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={24} /></a><a className="contact-email" href={`mailto:${profile.contact.email}`}>Email me <ArrowRight size={18} /></a><a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={24} /></a></motion.div><motion.a className="contact-address" href={`mailto:${profile.contact.email}`} variants={fadeUp}>{profile.contact.email}</motion.a><motion.small variants={fadeUp}>© {new Date().getFullYear()} {profile.name}</motion.small></motion.section>
    </main>

    {profileOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setProfileOpen(false); }}><section className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-dialog-title"><button ref={modalCloseRef} className="modal-close" type="button" onClick={() => setProfileOpen(false)} aria-label="Close profile"><X size={22} /></button><div className="modal-pattern" aria-hidden="true" /><div className="modal-content"><Image src="/adarsh.png" alt="Adarsh Kadam" width={120} height={120} /><h2 id="profile-dialog-title">{profile.name}</h2><p className="modal-handle">@adarshkadam635 · <MapPin size={14} /> India</p><h3>About</h3><p>{profile.summary} {profile.summary2}</p><h3>Experience includes</h3><p>{uniqueCompanies.join(' · ')} — {experiences.map((experience) => experience.role).join(' and ')}</p><a href={resumeUrl} download>Download résumé <ArrowUpRight size={17} /></a></div></section></div>}
  </div>;
}
