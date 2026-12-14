import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowLeft, ArrowRight, Calendar, MapPin, MessageCircle } from 'lucide-react'
import { getServerLocale } from '@/lib/locale-server'
import {
  buildWhatsappUrl,
  getEventBySlug,
  getSiteData,
  resolveMediaUrl,
} from '@/lib/cms'
import { UI_COPY } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

export default async function CommunityEventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const locale = await getServerLocale()
  const t = UI_COPY[locale]

  const [event, { siteSettings }] = await Promise.all([
    getEventBySlug(slug, locale),
    getSiteData(locale),
  ])

  if (!event) {
    notFound()
  }

  const coverUrl = resolveMediaUrl(event.coverImage, event.fallbackImage)
  const waMessage =
    locale === 'vi'
      ? `Chào Picknis! Mình muốn hỏi thông tin về "${event.title}".`
      : `Hi Picknis! I'd like to inquire about "${event.title}".`
  const waUrl = buildWhatsappUrl(siteSettings.whatsappNumber || '84938737748', waMessage)

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <Link
          href="/#community"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b4fff3] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.cta.backToCommunity}
        </Link>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="bg-[#b4fff3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#170b30]">
            {t.community.typeLabels[event.type]}
          </span>
          <span className="border border-white/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {t.community.statusLabels[event.status]}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
          {event.title}
        </h1>

        <div className="mt-4 flex flex-wrap gap-5 text-sm text-white/75">
          {event.eventDate && (
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#b4fff3]" />
              {new Date(event.eventDate).toLocaleDateString(
                locale === 'vi' ? 'vi-VN' : 'en-US',
                { year: 'numeric', month: 'long', day: 'numeric' },
              )}
            </span>
          )}
          {event.location && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#b4fff3]" />
              {event.location}
            </span>
          )}
        </div>

        {coverUrl && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#221144]">
            <Image
              src={coverUrl}
              alt={event.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="mt-8 rounded-3xl border border-white/15 bg-[#160b2e] p-7 text-white sm:p-10">
          <p className="text-lg font-medium leading-relaxed text-[#b4fff3]">
            {event.excerpt}
          </p>

          {event.content && (
            <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-base leading-relaxed text-white/85 [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-[#b4fff3] [&_a]:underline">
              <RichText data={event.content} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
            <Link
              href={event.registrationLink || '/#book'}
              className="inline-flex items-center gap-2 rounded-full bg-[#b4fff3] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0c0618] hover:bg-white"
            >
              {t.cta.registerEvent}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#b4fff3] hover:text-[#b4fff3]"
            >
              <MessageCircle className="h-4 w-4 text-[#b4fff3]" />
              WhatsApp DM
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
