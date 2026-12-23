import type { PortableTextBlock } from '@portabletext/types';

import { dataset, projectId } from '@/sanity/lib/api';

type AssetRef = { asset?: { _ref?: string } };

export type PostImage = AssetRef & { alt?: string; caption?: string };

export interface PostSummary {
  title: string;
  slug: string;
  publishedAt?: string;
  dek?: string;
}

export interface Post extends Partial<PostSummary> {
  cover?: PostImage;
  body?: PortableTextBlock[];
}

/** Builds a CDN URL from an image asset reference, e.g. image-<id>-1200x800-jpg. */
export function postImage(image: AssetRef | undefined, maxWidth: number) {
  const match = image?.asset?._ref?.match(/^image-([a-zA-Z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/);
  if (!match) return null;
  const [, id, width, height, format] = match;
  const base = `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${width}x${height}.${format}`;
  // Resizing would freeze animated GIFs in some formats, so they go out untouched.
  const src = format === 'gif' || format === 'svg' ? base : `${base}?w=${maxWidth}&fit=max&auto=format`;
  return { src, width: Number(width), height: Number(height) };
}

/** Builds a CDN URL from a file asset reference, e.g. file-<id>-mp4. */
export function postFileUrl(file: AssetRef | undefined): string {
  const match = file?.asset?._ref?.match(/^file-([a-zA-Z0-9]+)-([a-z0-9]+)$/);
  return match ? `https://cdn.sanity.io/files/${projectId}/${dataset}/${match[1]}.${match[2]}` : '';
}

const AP_MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];

/** 2026-12-23 -> Dec. 23, 2026 (AP style). */
export function formatPostDate(date: string | undefined): string {
  const match = date?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return '';
  return `${AP_MONTHS[Number(match[2]) - 1]} ${Number(match[3])}, ${match[1]}`;
}

/** Turns a pasted video or post link into an embeddable player. */
export function getEmbed(url: string | undefined): { src: string; shape: 'landscape' | 'portrait' | 'post' } | null {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^(www|m)\./, '');
  const path = parsed.pathname;

  if (host === 'youtu.be' || host === 'youtube.com') {
    const short = path.match(/^\/shorts\/([\w-]+)/)?.[1];
    const id =
      short ||
      (host === 'youtu.be' ? path.slice(1).match(/^[\w-]+/)?.[0] : undefined) ||
      parsed.searchParams.get('v')?.match(/^[\w-]+$/)?.[0] ||
      path.match(/^\/(?:embed|live)\/([\w-]+)/)?.[1];
    return id ? { src: `https://www.youtube-nocookie.com/embed/${id}`, shape: short ? 'portrait' : 'landscape' } : null;
  }

  if (host === 'vimeo.com') {
    const id = path.match(/^\/(\d+)/)?.[1];
    return id ? { src: `https://player.vimeo.com/video/${id}`, shape: 'landscape' } : null;
  }

  if (host === 'tiktok.com') {
    const id = path.match(/\/video\/(\d+)/)?.[1];
    return id ? { src: `https://www.tiktok.com/player/v1/${id}`, shape: 'portrait' } : null;
  }

  if (host === 'instagram.com') {
    const match = path.match(/\/(p|reel|tv)\/([\w-]+)/);
    return match ? { src: `https://www.instagram.com/${match[1]}/${match[2]}/embed`, shape: 'post' } : null;
  }

  return null;
}
