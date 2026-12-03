import { notFound } from 'next/navigation';
import articles from '../../../lib/insights.json';
import content from '../../../lib/site-content.json';
import { articlePath, InsightPage } from '../../../components/resume/insights';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({slug}) => ({slug}));
}
async function findArticle({params}: Params) {
  const {slug} = await params;
  return articles.find(item => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Params) {
  const article = await findArticle(props);
  const url = content.origin + articlePath(article.slug);
  const title = article.title + ' | John Wilson';
  return { title, description: article.summary, alternates: {canonical: url}, openGraph: {
    title, description: article.summary, type: 'article', url,
    images: [{ url: content.origin + '/editorial/' + article.art + '-1024.webp', alt: article.alt }]
  }};
}
export default async function Page(props: Params) {
  return <InsightPage article={await findArticle(props)} />;
}
