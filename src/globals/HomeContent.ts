import type { GlobalConfig } from 'payload'

export const HomeContent: GlobalConfig = {
  slug: 'home-content',
  label: 'Pages & Content',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero & Stats',
          fields: [
            {
              name: 'heroSubline1',
              type: 'text',
              localized: true,
              defaultValue: 'Structured trainings.',
            },
            {
              name: 'heroSubline2',
              type: 'text',
              localized: true,
              defaultValue: 'Clear competition pathways.',
            },
            {
              name: 'heroSubline3',
              type: 'text',
              localized: true,
              defaultValue: 'A community built to grow with you.',
            },
            {
              name: 'heroVideoUrl',
              type: 'text',
              defaultValue: '/media/hero-bg.mp4',
            },
            {
              name: 'heroPosterUrl',
              type: 'text',
              defaultValue: '/images/hero-poster.png',
            },
            {
              name: 'stats',
              type: 'array',
              fields: [
                { name: 'value', type: 'text', required: true },
                { name: 'label', type: 'text', localized: true, required: true },
              ],
            },
          ],
        },
        {
          label: 'Home About & System',
          fields: [
            {
              name: 'homeAboutTitle',
              type: 'text',
              localized: true,
              defaultValue: 'Building players from day one',
            },
            {
              name: 'homeAboutBody',
              type: 'textarea',
              localized: true,
              defaultValue:
                'Picknis Training Hub is a pickleball training and community platform in Vietnam. We help players develop real skills through structured coaching, organized training sessions, and competitive tournaments.',
            },
            {
              name: 'homeAboutImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'homeAboutFallbackImage',
              type: 'text',
              defaultValue: '/images/about-court.jpg',
            },
            {
              name: 'systemPillars',
              type: 'array',
              label: 'The Picknis System (4 Pillars)',
              fields: [
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'description', type: 'textarea', localized: true, required: true },
                {
                  name: 'bullets',
                  type: 'array',
                  fields: [{ name: 'text', type: 'text', localized: true, required: true }],
                },
                { name: 'image', type: 'upload', relationTo: 'media' },
                { name: 'fallbackImage', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Development & Journey',
          fields: [
            {
              name: 'methodPillars',
              type: 'array',
              label: 'Training Method (4 Pillars)',
              fields: [
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'description', type: 'textarea', localized: true },
              ],
            },
            {
              name: 'journeyStages',
              type: 'array',
              label: 'Player Journey Stages',
              fields: [
                { name: 'stepNumber', type: 'text', required: true },
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'description', type: 'textarea', localized: true },
              ],
            },
          ],
        },
        {
          label: 'About Page Story',
          fields: [
            {
              name: 'aboutHeroQuote',
              type: 'text',
              localized: true,
              defaultValue: 'Every player starts somewhere. We make sure they don’t stay there.',
            },
            {
              name: 'aboutSections',
              type: 'array',
              fields: [
                { name: 'eyebrow', type: 'text', localized: true, required: true },
                { name: 'title', type: 'text', localized: true, required: true },
                { name: 'body', type: 'textarea', localized: true, required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
