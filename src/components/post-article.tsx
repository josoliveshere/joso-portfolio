import { PortableText, type PortableTextComponents } from '@portabletext/react';

import { formatPostDate, getEmbed, postFileUrl, postImage, type Post, type PostImage } from '@/lib/thoughts';

function Figure({ size, caption, children }: { size?: string; caption?: string; children: React.ReactNode }) {
  return (
    <figure className={`post-figure ${size === 'wide' ? 'post-figure--wide' : ''}`}>
      {children}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function Photo({ image, maxWidth }: { image: PostImage; maxWidth: number }) {
  const photo = postImage(image, maxWidth);
  if (!photo) return null;
  return <img src={photo.src} width={photo.width} height={photo.height} alt={image.alt ?? ''} />;
}

const components: PortableTextComponents = {
  marks: {
    link: ({ children, value }) =>
      value?.href ? (
        <a href={value.href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ) : (
        <>{children}</>
      )
  },
  types: {
    photo: ({ value }) =>
      value?.asset ? (
        <Figure size={value.size} caption={value.caption}>
          <Photo image={value} maxWidth={value.size === 'wide' ? 2200 : 1500} />
        </Figure>
      ) : null,
    video: ({ value }) => {
      const src = postFileUrl(value);
      if (!src) return null;
      return (
        <Figure size={value.size} caption={value.caption}>
          {value.showControls === false ? (
            <video src={src} autoPlay muted loop playsInline />
          ) : (
            <video src={src} controls playsInline preload="metadata" />
          )}
        </Figure>
      );
    },
    photoGallery: ({ value }) => (
      <Figure size="wide" caption={value?.caption}>
        <div className="post-gallery">
          {(value?.images ?? []).map((image: PostImage & { _key?: string }, index: number) => (
            <Photo key={image._key ?? index} image={image} maxWidth={1200} />
          ))}
        </div>
      </Figure>
    ),
    embed: ({ value }) => {
      const embed = getEmbed(value?.url);
      if (!embed) {
        return value?.url ? (
          <p>
            <a href={value.url} target="_blank" rel="noopener noreferrer">
              {value.caption || value.url}
            </a>
          </p>
        ) : null;
      }
      return (
        <Figure caption={value.caption}>
          <iframe
            className={`post-embed post-embed--${embed.shape}`}
            src={embed.src}
            title={value.caption || 'Embedded post'}
            loading="lazy"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </Figure>
      );
    }
  }
};

/** The post itself. Shared by /unreasonable-amounts/[slug] and the Preview tab in the Studio. */
export function PostArticle({ post }: { post: Post }) {
  const date = formatPostDate(post.publishedAt);

  return (
    <article className="post">
      <header className="post-header">
        {date ? <p className="post-date">{date}</p> : null}
        <h1>{post.title || 'Untitled'}</h1>
        {post.dek ? <p className="post-dek">{post.dek}</p> : null}
      </header>
      {post.cover?.asset ? (
        <Figure size="wide" caption={post.cover.caption}>
          <Photo image={post.cover} maxWidth={2200} />
        </Figure>
      ) : null}
      {post.body?.length ? (
        <div className="post-body">
          <PortableText value={post.body} components={components} />
        </div>
      ) : null}
    </article>
  );
}
