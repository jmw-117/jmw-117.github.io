import { NavigationTools } from './navigation';

export function SiteHeader({ home = false }: { home?: boolean }) {
  const root = home ? '' : '/';
  return (
    <>
      <button className="skip enhanced" type="button" data-skip>Skip to content</button>
      <header className="site-header navy"><div className="wrap header">
        <a className="brand" href={root + '#main'} aria-label="John Wilson, Executive Resume">
          <strong>JW</strong><span>Executive Resume</span>
        </a>
        <nav aria-label="Main navigation">
          {['Portfolio', 'Experience', 'Insights', 'Contact'].map(label =>
            <a key={label} href={root + '#' + label.toLowerCase()}>{label}</a>
          )}
        </nav>
        <NavigationTools />
      </div></header>
    </>
  );
}
