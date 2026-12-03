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
  return <a className={className} href={content.cv} download="John_Wilson_CV.pdf"><Icon name="download" />Download CV</a>;
}

function Portrait() {
  return <div className="portrait-wrap">
    <div className="portrait" role="img" aria-label="John Wilson — open to work">
      <img className="portrait-photo" src="/john-wilson.jpg" alt="" width="294" height="336" fetchPriority="high" decoding="async" />
      <svg className="portrait-frame" viewBox="0 0 210 210" width="210" height="210" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="availability-ring" x1="0" y1="1" x2="1" y2="0">
            <stop offset="58%" stopColor="var(--available)" />
            <stop offset="74%" stopColor="var(--frame-neutral)" />
          </linearGradient>
          <path id="availability-label" d="M11 105a94 94 0 0 0 188 0" />
        </defs>
        <circle cx="105" cy="105" r="103.5" fill="none" stroke="var(--white)" strokeWidth="3" />
        <circle cx="105" cy="105" r="89" fill="none" stroke="url(#availability-ring)" strokeWidth="28" />
        <text className="portrait-label" fill="var(--white)"><textPath href="#availability-label" startOffset="50%" textAnchor="middle">#OPENTOWORK</textPath></text>
      </svg>
    </div>
  </div>;
}

function Experience() {
  return <section id="experience" className="section wrap" aria-labelledby="experience-title">
    <h2 id="experience-title">Career Experience</h2>
    <div className="careers">{content.careers.map(career => <article className="career" key={career.company}>
      <div className="company-logo"><img src={career.logo} alt={career.company} width="150" height="72" loading="lazy" decoding="async" /></div>
      <div className="career-copy"><h3>{career.role}</h3><p>{career.summary}</p></div>
      <p className="career-date">{career.dates}</p>
    </article>)}</div>
  </section>;
}

const careerTitles = ['Chief Technology Officer', 'Solution Architect', 'Seasoned Software Developer'];

function Introduction() {
  return (
    <section className="hero wrap" aria-labelledby="intro">
      <div className="identity">
        <details className="hero-roles">
          <summary>
            <span className="sr-only">Career titles for John Wilson</span>
            <span className="role-cycle" aria-hidden="true">
              {careerTitles.map(title => <span key={title}>{title}</span>)}
            </span>
            <span className="role-list-label" aria-hidden="true">Career titles</span>
          </summary>
          <ul>{careerTitles.map(title => <li key={title}>{title}</li>)}</ul>
        </details>
        <h1 id="intro">John <span>Wilson</span></h1>
      </div>
      <Portrait />
      <div className="hero-copy">
        <p className="hero-description">I lead engineering at ImBalance, building AI platforms for workplace wellbeing. My earlier work spans enterprise banking and national identity systems.</p>
        <div className="actions">
          <CVLink className="button" />
          <a className="text-link" href="#portfolio">View my work <Icon name="arrow" /></a>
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
            <a className="text-link" href={`${content.origin}/compass-web/`}>Try Compass <Icon name="arrow" /></a>
            <a className="text-link source-link" href="https://github.com/jmw-117/compass-web">View source</a>
          </div>
        </div>
        <figure className="project-preview">
          <picture>
            <source media="(max-width: 600px)" srcSet="/compass-profile-mobile.webp" width="812" height="606" />
            <img src="/compass-profile.webp" width="876" height="525" alt="The assessment begins by asking the business owner to describe their organisation." decoding="async" />
          </picture>
          <figcaption>Compass assessment · Organisation profile</figcaption>
        </figure>
        <details className="project-note">
          <summary>How I designed the assessment <Icon name="plus" /></summary>
          <p>Compass scores 14 readiness answers separately from questions about the proposed use. A business with strong systems may still need specialist review before using AI to rank job applicants.</p>
          <p className="project-stack">React · TypeScript · In-browser scoring</p>
        </details>
      </div>
    </section>
  );
}

function Education() {
  return <section id="education" className="wrap education" aria-labelledby="education-title">
    <div className="education-identity" id="about"><h2 id="education-title">Education</h2>
      <img src="/staffordshire-2.png" alt="University of Staffordshire" width="150" height="58" loading="lazy" decoding="async" />
    </div>
    <div><div className="degrees"><p><strong>MBA</strong><span>Distinction · 2015–2017</span></p><p><strong>BSc Computer Science</strong><span>First Class Honours · 2010–2013</span></p></div>
      <details className="certifications"><summary>View certifications <Icon name="plus" /></summary><ul>{content.certifications.map(item => <li key={item}>{item}</li>)}</ul></details>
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
      <section id="contact" className="navy" aria-labelledby="contact-title">
        <div className="wrap contact">
          <h2 id="contact-title">Get in touch</h2>
          <div className="contact-row">
            <a className="contact-email text-link" href={`mailto:${content.email}`}>Email John <Icon name="arrow" /></a>
            <div className="social">
              <a href={content.linkedin} rel="me">LinkedIn <Icon name="arrow" /></a>
              <a href={content.github} rel="me">GitHub <Icon name="arrow" /></a>
              <CVLink />
            </div>
          </div>
        </div>
      </section>
    </main>
    <div className="navy"><footer className="wrap"><span>© {new Date().getFullYear()} John Wilson</span><a href="#main">Back to top <Icon name="up" /></a></footer></div>
  </>;
}
