import { getPayload } from 'payload'
import config from '@payload-config'
import type { Locale } from './i18n'
import { ensureSeeded } from '@/seed/ensureSeeded'
import { getFallbackSiteData } from '@/seed/fallbackData'
export { resolveMediaUrl, buildWhatsappUrl } from './urls'

export async function getSiteData(locale: Locale) {
  try {
    await ensureSeeded()
    const payload = await getPayload({ config })

    const [siteSettings, homeContent, coachesRes, programsRes, eventsRes, partnersRes] =
      await Promise.all([
        payload.findGlobal({ slug: 'site-settings', locale, depth: 2 }),
        payload.findGlobal({ slug: 'home-content', locale, depth: 2 }),
        payload.find({
          collection: 'coaches',
          locale,
          depth: 2,
          sort: 'order',
          limit: 50,
        }),
        payload.find({
          collection: 'programs',
          locale,
          depth: 2,
          sort: 'order',
          limit: 20,
        }),
        payload.find({
          collection: 'events',
          locale,
          depth: 2,
          sort: '-eventDate',
          limit: 50,
        }),
        payload.find({
          collection: 'partners',
          locale,
          depth: 2,
          sort: 'order',
          limit: 50,
        }),
      ])

    return {
      siteSettings,
      homeContent,
      coaches: coachesRes.docs.filter((c) => c.isActive !== false),
      programs: programsRes.docs,
      events: eventsRes.docs,
      partners: partnersRes.docs,
    }
  } catch (err) {
    console.error('[CMS fallback activated]', err)
    return getFallbackSiteData(locale)
  }
}

export async function getEventBySlug(slug: string, locale: Locale) {
  try {
    await ensureSeeded()
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'events',
      locale,
      depth: 2,
      where: {
        slug: { equals: slug },
      },
      limit: 1,
    })
    return res.docs[0] || null
  } catch (err) {
    console.error('[CMS event fallback activated]', err)
    const fallback = getFallbackSiteData(locale)
    return fallback.events.find((e) => e.slug === slug) || null
  }
}
