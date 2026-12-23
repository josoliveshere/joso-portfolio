'use client';

import type { UserViewComponent } from 'sanity/structure';

import { PostArticle } from '@/components/post-article';
import type { Post } from '@/lib/thoughts';

/** "Preview" tab on a post: the draft as it will look on the site, updating as you type. */
export const PostPreview: UserViewComponent = ({ document }) => {
  const draft = document.displayed as Omit<Post, 'slug'> & { slug?: { current?: string } };

  return (
    <div className="thoughts-page thoughts-page--studio">
      <PostArticle post={{ ...draft, slug: draft.slug?.current }} />
    </div>
  );
};
