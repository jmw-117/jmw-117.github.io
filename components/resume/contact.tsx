import content from '../../lib/site-content.json';
import { SiteLink } from './site-link';

const links = [
  { label:'Email John', href:'mailto:'+content.email, path:'M3 5h18v14H3zM3 6l9 7 9-7' },
  { label:'LinkedIn', href:content.linkedin, path:'M5 10v9m0-14v.4M10 19v-9m0 4c0-5 8-6 8 0v5' },
  { label:'GitHub', href:content.github, path:'m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20' },
  { label:'Open CV', href:content.cv, path:'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6' },
];

export function Contact() {
  return <section id="contact" className="navy" aria-labelledby="contact-title"><div className="wrap contact">
    <div className="contact-intro">
      <svg className="contact-drawing" viewBox="0 0 128 58" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="30" cy="29" r="24"/><ellipse cx="30" cy="29" rx="12" ry="24"/><path d="M6 29h48M11 15c12 5 26 5 38 0M11 43c12-5 26-5 38 0M54 29h16l14-15h20"/><circle cx="105" cy="14" r="3" fill="currentColor"/>
      </svg>
      <h2 id="contact-title">Get in touch</h2><p>Nairobi · Remote or relocation</p>
    </div>
    <div className="contact-links">{links.map(item=><SiteLink key={item.label} href={item.href} className={item.label==='Email John'?'contact-email':''}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.path}/></svg>
      <span>{item.label}</span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg>
    </SiteLink>)}</div>
  </div></section>;
}
