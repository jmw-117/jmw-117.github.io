import { SiteLink } from './site-link';
import { NavigationTools } from './navigation';

export function SiteHeader({ home = false }: { home?: boolean }) {
  const root = home ? '' : '/';
  return (
    <>
      <button className="skip enhanced" type="button" data-skip>Skip to content</button>
      <header className="site-header navy"><div className="wrap header">
        <SiteLink className="brand" href={root + '#main'} aria-label="John Wilson, executive résumé">
          <strong>JW</strong><span>Executive résumé</span>
        </SiteLink>
        <nav aria-label="Main navigation">
          {['Portfolio', 'Experience', 'Insights', 'Contact'].map(label =>
            <SiteLink key={label} href={root + '#' + label.toLowerCase()}>{label}</SiteLink>
          )}
        </nav>
        <NavigationTools />
      </div></header>
    </>
  );
}
