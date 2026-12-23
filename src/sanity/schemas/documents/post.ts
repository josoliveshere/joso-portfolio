import { defineArrayMember, defineField, defineType } from 'sanity';

const altField = defineField({
  name: 'alt',
  title: 'Alt Text',
  description: 'Describe the photo for screen readers and search.',
  type: 'string',
  validation: (Rule) => Rule.required().warning('Add alt text so everyone can follow the photo.')
});

const captionField = defineField({
  name: 'caption',
  title: 'Caption / Credit',
  type: 'string'
});

const sizeField = defineField({
  name: 'size',
  title: 'Size',
  type: 'string',
  options: {
    list: [
      { title: 'Text width', value: 'column' },
      { title: 'Wide', value: 'wide' }
    ],
    layout: 'radio',
    direction: 'horizontal'
  },
  initialValue: 'column'
});

const controlsField = defineField({
  name: 'showControls',
  title: 'Show Player Controls',
  description: 'On: readers press play, with sound. Off: plays by itself, muted, on a loop.',
  type: 'boolean',
  initialValue: true
});

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Web Address',
      description: 'Press Generate. The post will live at /unreasonable-amounts/this-address.',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date',
      description: 'Shown on the post. Posts are listed newest first.',
      type: 'date',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'dek',
      title: 'Subhead',
      description: 'Optional. Shown under the headline, on the list page and in link previews.',
      type: 'text',
      rows: 2
    }),
    defineField({
      name: 'cover',
      title: 'Cover Photo',
      description: 'Optional. Sits at the top of the post and in link previews.',
      type: 'image',
      options: { hotspot: true },
      fields: [altField, captionField]
    }),
    defineField({
      name: 'body',
      title: 'Post',
      description: 'Write here. Use the + menu in the toolbar to drop in photos, videos, a gallery or a social embed between paragraphs.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Subhead', value: 'h2' },
            { title: 'Small Subhead', value: 'h3' },
            { title: 'Quote', value: 'blockquote' }
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' }
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' }
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) => Rule.uri({ scheme: ['http', 'https', 'mailto'] })
                  }
                ]
              }
            ]
          }
        }),
        defineArrayMember({
          name: 'photo',
          title: 'Photo',
          type: 'image',
          options: { hotspot: true },
          fields: [altField, captionField, sizeField]
        }),
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'file',
          description: 'MP4 is the safest format. iPhone .mov files may not play in every browser.',
          options: { accept: 'video/*' },
          fields: [captionField, sizeField, controlsField]
        }),
        defineArrayMember({
          name: 'photoGallery',
          title: 'Gallery',
          type: 'object',
          fields: [
            defineField({
              name: 'images',
              title: 'Photos',
              type: 'array',
              options: { layout: 'grid' },
              of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField] })],
              validation: (Rule) => Rule.min(2)
            }),
            captionField
          ],
          preview: {
            select: { caption: 'caption', media: 'images.0' },
            prepare: ({ caption, media }) => ({ title: caption || 'Gallery', subtitle: 'Gallery', media })
          }
        }),
        defineArrayMember({
          name: 'embed',
          title: 'YouTube / TikTok / Instagram / Vimeo',
          type: 'object',
          fields: [
            defineField({
              name: 'url',
              title: 'Link',
              description: 'Paste the full link to the video or post, not a shortened share link.',
              type: 'url',
              validation: (Rule) => Rule.required()
            }),
            captionField
          ],
          preview: {
            select: { title: 'url', subtitle: 'caption' }
          }
        })
      ]
    })
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'dateDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: { title: 'title', subtitle: 'publishedAt', media: 'cover' }
  }
});
