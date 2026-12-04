import { SiteLink } from '../components/resume/site-link';
import { Contact } from '../components/resume/contact';
import { JobRadar } from '../components/resume/job-radar';
import { Timeline } from '../components/resume/timeline';
import type { ReactNode } from 'react';
import content from '../lib/site-content.json';
import { SiteHeader } from '../components/resume/header';
import { Insights } from '../components/resume/insights';
import { Expertise } from '../components/resume/expertise';

type IconName = 'arrow' | 'download' | 'plus' | 'up';

function Icon({ name }: { name: IconName }) {
  const shapes: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
    plus: <path d="M4 12h16M12 4v16" />,
    up: <path d="M12 20V4m-6 6 6-6 6 6" />,
  };
  return <svg className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[name]}</svg>;
}

function CVLink({ className = '' }: { className?: string }) {
  return <SiteLink className={className} href={content.cv} type="application/pdf"><Icon name="download" />Open CV</SiteLink>;
}

function Portrait() {
  return <div className="portrait-wrap">
    <div className="portrait">
      <img className="portrait-photo" src="/john-wilson.jpg" alt="John Wilson" width="294" height="336" fetchPriority="high" decoding="async" />
    </div>
    <span className="work-badge"><span className="work-dot" aria-hidden="true" />Open to work</span>
  </div>;
}

function Experience() {
  return <section id="experience" className="section wrap" aria-labelledby="experience-title">
    <h2 id="experience-title">Career Experience</h2>
    <div className="careers">{content.careers.map(career => <article className="career" key={career.company}>
      <div className="company-logo"><img src={career.logo} alt={career.company} width="150" height="72" loading="lazy" decoding="async" /></div>
      <div className="career-copy"><h3>{career.role}</h3><p>{career.summary}</p><p>{career.result}</p></div>
      <p className="career-date">{career.dates}</p>
    </article>)}</div>
  </section>;
}

const careerTitles = ['Chief Technology Officer', 'Solution Architect', 'Seasoned Software Developer'];

function Introduction() {
  return (
    <section className="intro-surface" aria-labelledby="intro">
      <svg className="intro-contours" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false">
        <g stroke="currentColor" strokeWidth="1">
          <path d="M104 438C164 313 226 355 306 247S387 85 667 31"/>
          <path d="M133 447C193 322 254 368 334 260S421 99 678 50"/>
          <path d="M162 456C222 331 282 381 362 273S455 113 689 69"/>
          <path d="M191 465C251 340 310 394 390 286S489 127 700 88"/>
        </g>
      </svg>
      <div className="hero wrap">
      <div className="identity">
        <p className="hero-roles">
          <span className="sr-only">{careerTitles.join(', ')}</span>
          <span className="role-cycle" aria-hidden="true">
            {careerTitles.map(title => <span key={title}>{title}</span>)}
          </span>
        </p>
        <h1 id="intro">{content.name}</h1>
      </div>
      <Portrait />
      <div className="hero-copy">
        <p className="hero-description">My work spans AI platforms for workplace wellbeing, enterprise banking and national identity systems.</p>
        <p className="availability">Open to CTO, solution architecture and AI transformation roles · Nairobi · remote or relocation.</p>
        <div className="actions">
          <CVLink className="button" />
          <SiteLink className="text-link" href="#portfolio">View my work <Icon name="arrow" /></SiteLink>
        </div>
      </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="navy" aria-labelledby="compass-title">
      <div className="project wrap">
        <div className="project-copy">
          <p className="eyebrow">Selected work</p>
          <h2 id="compass-title">Silverspark Compass</h2>
          <p>I built Compass for Silverspark Consulting to help business owners decide where to start with AI. Their answers become a PDF with three priority actions.</p>
          <div className="project-links actions">
            <SiteLink className="text-link" href={`${content.origin}/compass-web/`}>Try Compass <Icon name="arrow" /></SiteLink>
            <SiteLink className="text-link source-link" href="https://github.com/jmw-117/compass-web">View source</SiteLink>
          </div>
        </div>
        <figure className="project-preview">
          <video className="compass-film" muted loop playsInline controls preload="none" poster="/compass-profile.webp" aria-label="Compass assessment demonstration with a sample PDF report"><source src="/compass-assessment.mp4" type="video/mp4" /></video>
          <figcaption>Compass assessment · From profile to PDF · 9 seconds</figcaption>
        </figure>
        <details className="project-note">
          <summary>How I designed the assessment <Icon name="plus" /></summary>
          <dl className="case-story">
            <dt>The problem</dt><dd>A readiness score alone cannot tell a business owner which AI use to try first or when a decision needs human review.</dd>
            <dt>What I built</dt><dd>Compass pairs 14 readiness questions with a separate safety check. The business goal, answers and safeguards feed into a PDF with three priority actions.</dd>
            <dt>Lessons learnt</dt><dd>Keep readiness and risk separate. A team may have the skills to run a pilot while its proposed use still needs specialist review.</dd>
          </dl>
          <p className="project-stack">React · TypeScript · In-browser scoring</p>
        </details>
      </div>
      <div className="wrap project-history"><h3>How Compass took shape</h3>
        <Timeline milestones={[
          {date:'2026-11-22',label:'22 Nov 2026',description:'Linked eight business goals to the measures used in the action plan.'},
          {date:'2026-11-23',label:'23 Nov 2026',description:'Carried safety decisions and supporting evidence into the executive report.'},
          {date:'2026-11-24',label:'24 Nov 2026',description:'Added an optional handoff so an owner could share the finished PDF.'}
        ]}/>
      </div>
      <JobRadar />
    </section>
  );
}

function Education() {
  return <section id="education" className="wrap education" aria-labelledby="education-title">
    <div className="education-identity" id="about"><h2 id="education-title">Education</h2>
      <img src="/staffordshire-2.png" alt="University of Staffordshire" width="150" height="58" loading="lazy" decoding="async" />
    </div>
    <div><div className="degrees"><p><strong>MBA</strong><span>Distinction · 2015–2017</span></p><p><strong>BSc Computer Science</strong><span>First Class Honours · 2010–2013</span></p></div>
      <h3 className="certifications-title" id="certifications-title">Certifications</h3>
      <ul className="certifications" aria-labelledby="certifications-title" role="list">
        {content.certifications.map(item => <li key={item}>
          <svg className="certification-mark" width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="m5.7 14.1-1.4 7 3.1-1.9 2 2.6 1.1-5.8m3.6-2 1.6 7.1-3.1-1.9-1 1.3" />
            <circle cx="10" cy="9" r="6.6" />
            <path d="m7.1 9 1.9 1.9 3.9-4" />
          </svg>
          <span>{item}</span>
        </li>)}
      </ul>
    </div>
  </section>;
}

export default function Home() {
  return <>
    <SiteHeader home />
    <main id="main" tabIndex={-1}>
      <Introduction />
      <Portfolio />
      <Experience />
      <Education />
      <Expertise />
      <Insights />
      <Contact />
    </main>
    <div className="navy"><footer className="wrap"><span>© {new Date().getFullYear()} John Wilson</span><SiteLink href="#main">Back to top <Icon name="up" /></SiteLink></footer></div>
  </>;
}
