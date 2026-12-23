import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PageNav } from '@/components/page-nav';
import { formatPostDate } from '@/lib/thoughts';
import { getThoughtsPage } from '@/sanity/lib/thoughts-content';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getThoughtsPage();
  if (!page) return {};
  return {
    title: `${page.heading} | Jordan Sowunmi`,
    description: page.intro || 'Writing by Jordan Sowunmi.',
    alternates: { canonical: '/unreasonable-amounts' }
  };
}

export default async function ThoughtsPage() {
  const page = await getThoughtsPage();
  if (!page) notFound();

  return (
    <div className="thoughts-page">
      <PageNav />
      <div className="thoughts-index">
        <h1>{page.heading}</h1>
        {page.intro ? <p className="thoughts-intro">{page.intro}</p> : null}
        <ul>
          {page.posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/unreasonable-amounts/${post.slug}`}>
                <span className="post-date">{formatPostDate(post.publishedAt)}</span>
                <span className="thoughts-item">
                  <span className="thoughts-title">{post.title}</span>
                  {post.dek ? <span className="thoughts-dek">{post.dek}</span> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
