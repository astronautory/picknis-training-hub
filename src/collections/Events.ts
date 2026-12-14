import type { CollectionConfig } from 'payload'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'status', 'eventDate', 'featured'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'tournament',
      options: [
        { label: 'Tournament (Showdown)', value: 'tournament' },
        { label: 'Round Robin', value: 'round-robin' },
        { label: 'Social Play', value: 'social' },
        { label: 'Workshop / International Guest', value: 'workshop' },
        { label: 'News / Story', value: 'news' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'upcoming',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Ongoing / Weekly', value: 'ongoing' },
        { label: 'Past / Recap', value: 'past' },
      ],
    },
    {
      name: 'eventDate',
      type: 'date',
      label: 'Event / Publish Date',
    },
    {
      name: 'location',
      type: 'text',
      localized: true,
      defaultValue: 'Ho Chi Minh City, Vietnam',
    },
    {
      name: 'excerpt',
      type: 'textarea',
      localized: true,
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'fallbackImage',
      type: 'text',
    },
    {
      name: 'registrationLink',
      type: 'text',
      label: 'Registration URL (defaults to /contact if empty)',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
