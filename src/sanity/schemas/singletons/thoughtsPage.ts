import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'thoughtsPage',
  title: 'Unreasonable Amounts',
  type: 'document',
  fields: [
    defineField({
      name: 'isLive',
      title: 'Show this section on the site',
      description:
        'Off: /unreasonable-amounts and every post stay hidden, even posts you have published. On (then Publish): the section, its posts and the homepage menu link go live within a couple of minutes.',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'heading',
      title: 'Section Name',
      description: 'Used as the page heading and the menu link.',
      type: 'string',
      initialValue: 'Unreasonable Amounts'
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      description: 'Optional. A line or two under the heading.',
      type: 'text',
      rows: 3
    })
  ],
  preview: {
    prepare: () => ({ title: 'Unreasonable Amounts' })
  }
});
