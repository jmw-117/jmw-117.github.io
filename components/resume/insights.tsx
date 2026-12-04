import { SiteLink } from './site-link';
import articles from '../../lib/insights.json';
import content from '../../lib/site-content.json';
import { SiteHeader } from './header';

export type Insight = typeof articles[number];
export const articlePath = (slug: string) => `/insights/${slug}/`;

function Cover({ art, alt, sizes, priority = false }: { art: string; alt: string; sizes: string; priority?: boolean }) {
  const base = `/editorial/${art}`;
  return <img className="editorial-cover" src={base + '-512.webp'}
    srcSet={`${base}-512.webp 512w, ${base}-1024.webp 1024w`} sizes={sizes}
    width="1024" height="576" alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
}

const topics = [{ id: 'all', label: 'All articles' }, { id: 'ai', label: 'AI & data' },
  { id: 'architecture', label: 'Architecture' }, { id: 'leadership', label: 'Leadership' }];

export function Insights() {
  return (
    <section className="section wrap insights" id="insights" aria-labelledby="insights-title">
      <h2 id="insights-title">Insights</h2>
      <article className="lead-story">
        <div className="lead-copy">
          <p className="eyebrow">Published in Business News Malaysia</p>
          <h3><SiteLink href={content.article}>The New Architecture of Financial Trust in the Age of AI</SiteLink></h3>
          <p>When a voice or a message can be imitated, what evidence should a bank require before it moves money?</p>
          <SiteLink className="editorial-link" href={content.article}>Read the publication <span aria-hidden="true">↗</span></SiteLink>
        </div>
        <Cover art="verification" alt="A jeweller’s loupe magnifies the engraved lines of a security print." sizes="(max-width: 640px) 100vw, 520px" />
      </article>
      <div className="journal">
        <fieldset className="topic-filter"><legend className="sr-only">Filter original articles by topic</legend>
          {topics.map(({id, label}) => <label key={id}><input type="radio" name="topic" value={id} defaultChecked={id === 'all'} /><span>{label}</span></label>)}
        </fieldset>
        <div className="story-grid">
          {articles.map(article => <article className="story" key={article.slug} data-category={article.category}>
            <SiteLink href={articlePath(article.slug)} aria-labelledby={article.slug}>
              <Cover art={article.art} alt="" sizes="(max-width: 640px) 100vw, (max-width: 960px) 44vw, 260px" />
              <p className="eyebrow">{article.category}</p>
              <h3 id={article.slug}>{article.title}</h3>
              <p className="story-summary">{article.summary}</p>
              <span className="editorial-link">Read article <span aria-hidden="true">→</span></span>
            </SiteLink>
          </article>)}
        </div>
      </div>
    </section>
  );
}

export function InsightPage({ article }: { article: Insight }) {
  const next = articles[(articles.findIndex(item => item.slug === article.slug) + 1) % articles.length];
  return <><SiteHeader />
    <main id="main" tabIndex={-1} className="reader wrap">
      <article>
        <header className="reader-head">
          <SiteLink className="back-link" href="/#insights">← All insights</SiteLink>
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="reader-deck">{article.summary}</p>
          <p className="byline">John Wilson <span aria-hidden="true">·</span> <time dateTime="2026-12-03">3 December 2026</time></p>
        </header>
        <Cover art={article.art} alt={article.alt} sizes="(max-width: 960px) 100vw, 960px" priority />
        <div className="reader-body"><p className="reader-intro">{article.intro}</p>
          {article.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>)}
        </div>
      </article>
      <nav className="read-next" aria-label="More insights">
        <SiteLink className="back-link" href="/#insights">← All insights</SiteLink>
        <SiteLink href={articlePath(next.slug)}><small>Read next</small>{next.title} <span aria-hidden="true">→</span></SiteLink>
      </nav>
    </main></>;
}
