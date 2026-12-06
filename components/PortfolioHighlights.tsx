import Image from 'next/image';
import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react';
import { caseStudies, experiences, profile, projects } from '@/data/portfolio';

export function ProfileOverview() {
  return (
    <section className="shell profile-overview" aria-label="Profile at a glance">
      <div className="profile-overview-person">
        <Image src="/adarsh.png" alt="" width={64} height={64} />
        <div><span className="eyebrow">Profile at a glance</span><h2>{profile.name}</h2><p>AI Engineer · Machine Learning Engineer</p></div>
      </div>
      <div className="profile-overview-facts">
        <span><MapPin size={17} aria-hidden="true" />India</span>
        <span><BriefcaseBusiness size={17} aria-hidden="true" />{experiences.length} professional roles</span>
      </div>
      <div className="profile-overview-experience"><span>Experience includes</span><strong>{[...new Set(experiences.map((experience) => experience.company))].join(' · ')}</strong></div>
      <a href="#case-studies" className="text-link">Explore case studies<ArrowUpRight size={16} /></a>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section className="section case-studies-section" id="case-studies">
      <div className="shell">
        <div className="section-heading"><span className="eyebrow">Behind the work</span><h2>Selected case studies.</h2><p>The problem, approach, and outcome behind three projects.</p></div>
        <div className="case-study-grid">
          {caseStudies.map((study, index) => {
            const project = projects.find((item) => item.id === study.projectId);
            if (!project) return null;
            return <article className="case-study-card panel" key={study.projectId}>
              <div className="case-study-top"><span>CASE STUDY / 0{index + 1}</span><span>{project.category}</span></div>
              <h3>{project.title}</h3>
              <dl>
                <div><dt>Challenge</dt><dd>{study.challenge}</dd></div>
                <div><dt>Approach</dt><dd>{study.approach}</dd></div>
                <div><dt>Outcome</dt><dd>{study.outcome}</dd></div>
              </dl>
              {project.liveUrl && <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">View project<ArrowUpRight size={16} /></a>}
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
