import type { CollectionConfig } from 'payload'

export const Programs: CollectionConfig = {
  slug: 'programs',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'priceLabel', 'order'],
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
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'coaching',
      options: [
        { label: '1-on-1 Coaching', value: 'coaching' },
        { label: 'Group Coaching', value: 'group' },
        { label: 'Performance Camp', value: 'camp' },
        { label: 'Drill Support', value: 'support' },
      ],
    },
    {
      name: 'badge',
      type: 'text',
      localized: true,
      label: 'Highlight Badge (optional)',
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      required: true,
    },
    {
      name: 'priceLabel',
      type: 'text',
      localized: true,
      label: 'Pricing Note',
    },
    {
      name: 'features',
      type: 'array',
      label: 'What Is Included / Focus Areas',
      fields: [
        {
          name: 'item',
          type: 'text',
          localized: true,
          required: true,
        },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'fallbackImage',
      type: 'text',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
