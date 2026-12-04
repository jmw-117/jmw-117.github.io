import type { AnchorHTMLAttributes } from 'react';

export function SiteLink({ rel, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a aria-description={props.href?.startsWith('mailto:') ? 'Opens your email app' : 'Opens in a new tab'} {...props} target="_blank" rel={['noopener', 'noreferrer', rel].filter(Boolean).join(' ')} />;
}
