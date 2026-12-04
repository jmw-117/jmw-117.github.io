export const destinations = [
  ['Portfolio', 'portfolio'], ['Job Radar', 'job-radar'], ['Career Experience', 'experience'],
  ['Education', 'education'], ['Certifications', 'certifications-title'], ['Strategy. Systems. Software.', 'expertise'],
  ['Insights', 'insights'], ['Get in touch', 'contact'],
];

import { SiteLink } from './site-link';

export function NavigationTools() {
  return <>
    <button className="command-trigger enhanced" type="button" aria-haspopup="dialog" aria-controls="commands" aria-label="Search site navigation" title="Search navigation (Ctrl or Command + K)">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>
      <kbd>⌘K</kbd><span className="mobile-menu-label">Navigate</span>
    </button>
    <dialog id="commands" aria-labelledby="command-title">
      <div className="command-head"><h2 id="command-title">Navigate</h2><button type="button" data-close aria-label="Close navigation">×</button></div>
      <input type="search" id="command-query" autoComplete="off" aria-label="Find a section" placeholder="Find a section…" />
      <ul className="command-results">{destinations.map(([label,id])=><li key={id}><SiteLink href={'/#'+id}>{label}<span aria-hidden="true">↗</span></SiteLink></li>)}</ul>
      <p className="command-empty" role="status" hidden>No matching sections.</p>
      <button className="theme-switch" type="button" aria-pressed="false">Dark appearance</button>
    </dialog>
  </>;
}
