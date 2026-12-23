import type { Post, PostSummary } from '@/lib/thoughts';
import { isSanityConfigured } from '@/sanity/lib/api';
import { sanityFetch } from '@/sanity/lib/fetch';
import { postQuery, thoughtsPageQuery } from '@/sanity/lib/queries';

export interface ThoughtsPageData {
  heading: string;
  intro?: string;
  posts: PostSummary[];
}

/** Returns null unless "Show this section on the site" is on and published in the Studio. */
export async function getThoughtsPage(): Promise<ThoughtsPageData | null> {
  if (!isSanityConfigured) return null;
  try {
    const result = (await sanityFetch({
      query: thoughtsPageQuery,
      perspective: 'published',
      stega: false,
      tags: ['thoughts']
    })) as unknown as { isLive?: boolean; heading?: string; intro?: string; posts?: PostSummary[] } | null;

    if (result?.isLive !== true) return null;
    return {
      heading: result.heading?.trim() || 'Unreasonable Amounts',
      intro: result.intro?.trim() || undefined,
      posts: result.posts ?? []
    };
  } catch (error) {
    console.error('Failed to load Thoughts from Sanity:', error);
    return null;
  }
}

/** Returns null when the section is off or the post isn't published. */
export async function getPost(slug: string): Promise<Post | null> {
  if (!(await getThoughtsPage())) return null;
  try {
    return (await sanityFetch({
      query: postQuery,
      params: { slug },
      perspective: 'published',
      stega: false,
      tags: ['thoughts']
    })) as unknown as Post | null;
  } catch (error) {
    console.error(`Failed to load post "${slug}" from Sanity:`, error);
    return null;
  }
}
