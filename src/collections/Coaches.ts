import type { CollectionConfig } from 'payload'

export const Coaches: CollectionConfig = {
  slug: 'coaches',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'isActive', 'activeNow', 'dupr', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'isActive',
          type: 'checkbox',
          defaultValue: true,
          label: 'Visible on Website (On / Off)',
          admin: {
            description: 'Uncheck to hide this coach from the website without deleting.',
            width: '50%',
          },
        },
        {
          name: 'activeNow',
          type: 'checkbox',
          defaultValue: false,
          label: 'Active Now (Highlight Row)',
          admin: {
            description: 'Check to feature this coach in the top "Active Now" row.',
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'specialty',
      type: 'text',
      localized: true,
      required: true,
      label: 'Specialty / Focus',
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
      label: 'Short Card Tagline',
    },
    {
      name: 'dupr',
      type: 'text',
      label: 'DUPR Rating',
    },
    {
      name: 'languages',
      type: 'text',
      localized: true,
      label: 'Languages Spoken',
    },
    {
      name: 'highlights',
      type: 'array',
      label: 'Coaching Highlights',
      fields: [
        {
          name: 'text',
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      label: 'Portrait Photo (Default Full)',
    },
    {
      name: 'fallbackImage',
      type: 'text',
      label: 'Fallback Default Image (-full)',
      admin: {
        description:
          'Local image path fallback shown by default (e.g. /images/coaches/trong-full.jpg) when no uploaded Media is selected.',
      },
    },
    {
      name: 'hoverPhoto',
      type: 'upload',
      relationTo: 'media',
      label: 'Portrait Photo on Hover (Half)',
    },
    {
      name: 'fallbackHoverImage',
      type: 'text',
      label: 'Fallback Hover Image (-half)',
      admin: {
        description:
          'Local image path revealed on hover (e.g. /images/coaches/trong-half.jpg) when no uploaded Hover Media is selected.',
      },
    },
    {
      name: 'featuredOnHome',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
