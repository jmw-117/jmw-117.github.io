export function SiteHeader({ home = false }: { home?: boolean }) {
  const root = home ? '' : '/';
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header navy"><div className="wrap header">
        <a className="brand" href={root + '#main'} aria-label="John Wilson, executive résumé">
          <strong>JW</strong><span>Executive résumé</span>
        </a>
        <nav aria-label="Main navigation">
          {['Portfolio', 'Experience', 'Insights', 'Contact'].map(label =>
            <a key={label} href={root + '#' + label.toLowerCase()}>{label}</a>
          )}
        </nav>
      </div></header>
    </>
  );
}
