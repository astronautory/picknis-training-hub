import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings & CRM Booking',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact & WhatsApp DM',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              required: true,
              defaultValue: 'Picknis Pickleball',
            },
            {
              name: 'email',
              type: 'text',
              required: true,
              defaultValue: 'picknis.pb@gmail.com',
            },
            {
              name: 'phoneDisplay',
              type: 'text',
              required: true,
              defaultValue: '+84 93 873 77 48',
            },
            {
              name: 'whatsappNumber',
              type: 'text',
              required: true,
              defaultValue: '84938737748',
              admin: {
                description: 'Digits only with country code (e.g. 84938737748) for https://wa.me/... links.',
              },
            },
            {
              name: 'whatsappPrefill',
              type: 'text',
              localized: true,
              defaultValue: "Hi Picknis! I'd like to book a pickleball training session.",
              admin: {
                description: 'Pre-filled message when a visitor clicks WhatsApp DM.',
              },
            },
            {
              name: 'showFloatingWhatsapp',
              type: 'checkbox',
              defaultValue: true,
              label: 'Show floating WhatsApp DM button on all pages',
            },
            {
              name: 'instagramHandle',
              type: 'text',
              defaultValue: '@picknis.pb',
            },
            {
              name: 'instagramUrl',
              type: 'text',
              defaultValue: 'https://www.instagram.com/picknis.pb',
            },
            {
              name: 'facebookUrl',
              type: 'text',
              defaultValue: 'https://www.facebook.com/profile.php?id=61565519251848',
            },
            {
              name: 'locationLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Vietnam',
            },
            {
              name: 'mainCourtName',
              type: 'text',
              defaultValue: 'MSC Sport Complex',
              label: 'Main Court Name',
            },
            {
              name: 'mainCourtAddress',
              type: 'text',
              defaultValue: '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City',
              label: 'Main Court Address',
            },
            {
              name: 'mainCourtMapEmbedUrl',
              type: 'text',
              defaultValue:
                'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
              label: 'Main Court Map Embed URL (iframe)',
            },
            {
              name: 'mainCourtGoogleMapsUrl',
              type: 'text',
              defaultValue:
                'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
              label: 'Google Maps Direct Link',
            },
          ],
        },
        {
          label: 'CRM Booking Embed',
          fields: [
            {
              name: 'crmEmbedTitle',
              type: 'text',
              localized: true,
              defaultValue: 'Booking Request',
            },
            {
              name: 'crmEmbedSubtitle',
              type: 'textarea',
              localized: true,
              defaultValue:
                'Submit your training or court session request directly through our CRM booking form, or message us instantly on WhatsApp.',
            },
            {
              name: 'crmEmbedMode',
              type: 'select',
              defaultValue: 'iframe_url',
              options: [
                { label: 'Embed via URL (iframe)', value: 'iframe_url' },
                { label: 'Embed via Raw HTML / Script Snippet', value: 'html_code' },
                { label: 'Hide Embed (WhatsApp & Contact Cards Only)', value: 'disabled' },
              ],
              admin: {
                description: 'Choose whether your CRM provides an iframe URL (e.g. HubSpot, GoHighLevel, Tally, Calendly, Zoho) or an HTML/script embed snippet.',
              },
            },
            {
              name: 'crmEmbedUrl',
              type: 'text',
              label: 'CRM Booking Form URL',
              defaultValue: 'https://picknis-os-qa.b-n-s.workers.dev/?request=a44b05dead0a448dac515ac6d2bebb06',
              admin: {
                description: 'Paste the full https://... embed URL from your CRM here. Leave empty to show the ready-to-connect placeholder on /contact.',
                condition: (_, siblingData) => siblingData?.crmEmbedMode === 'iframe_url',
              },
            },
            {
              name: 'crmEmbedHtml',
              type: 'textarea',
              label: 'CRM Raw HTML / Script Snippet',
              admin: {
                description: 'Paste the <iframe> or <script> embed snippet provided by your CRM.',
                condition: (_, siblingData) => siblingData?.crmEmbedMode === 'html_code',
              },
            },
            {
              name: 'crmEmbedHeight',
              type: 'number',
              defaultValue: 780,
              label: 'Embed Frame Height (px)',
            },
          ],
        },
        {
          label: 'SEO & Metadata',
          fields: [
            {
              name: 'seoTitle',
              type: 'text',
              localized: true,
              defaultValue: 'Picknis Training Hub | Pickleball Vietnam',
            },
            {
              name: 'seoDescription',
              type: 'textarea',
              localized: true,
              defaultValue:
                'Picknis Training Hub | Pickleball Vietnam — Structured coaching, fair tournaments, and social play for every level.',
            },
          ],
        },
      ],
    },
  ],
}
