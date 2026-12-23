import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageNav } from '@/components/page-nav';
import { PostArticle } from '@/components/post-article';
import { postImage } from '@/lib/thoughts';
import { getPost } from '@/sanity/lib/thoughts-content';

export const revalidate = 60;

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const title = post.title ?? '';
  const description = post.dek || `${title} by Jordan Sowunmi.`;
  const images = [postImage(post.cover, 1200)?.src ?? '/og-image.jpg'];

  return {
    title: `${title} | Jordan Sowunmi`,
    description,
    alternates: { canonical: `/unreasonable-amounts/${slug}` },
    openGraph: { type: 'article', title, description, url: `/unreasonable-amounts/${slug}`, publishedTime: post.publishedAt, images },
    twitter: { card: 'summary_large_image', title, description, images }
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="thoughts-page">
      <PageNav backHref="/unreasonable-amounts" />
      <PostArticle post={post} />
    </div>
  );
}
