import React from 'react'
import Image from 'next/image'
import { Check, ExternalLink, Mail, MapPin, MessageCircle } from 'lucide-react'
import { HeroAnimatedContent } from '@/components/onepage/HeroAnimatedContent'
import {
  MarqueeBanner,
  ReversibleReveal,
  ScrollScrubHeading,
  ScrollScrubLine,
  StaggerCard,
  StaggerGrid,
} from '@/components/onepage/MotionPrimitives'
import { InteractiveAbout } from '@/components/onepage/InteractiveAbout'
import { ProgramShowcase } from '@/components/onepage/ProgramShowcase'
import { CoachCarousel } from '@/components/onepage/CoachCarousel'
import { EventsShowcase } from '@/components/onepage/EventsShowcase'
import { GrayscalePartnerMarquee } from '@/components/onepage/GrayscalePartnerMarquee'
import { CrmBookingEmbed } from '@/components/CrmBookingEmbed'
import { InstagramIcon, FacebookIcon } from '@/components/SocialIcons'
import { getServerLocale } from '@/lib/locale-server'
import { buildWhatsappUrl, getSiteData, resolveMediaUrl } from '@/lib/cms'
import { UI_COPY } from '@/lib/i18n'

export const dynamic = 'force-dynamic'

export default async function OnePageHome() {
  const locale = await getServerLocale()
  const t = UI_COPY[locale]
  const { siteSettings, homeContent, coaches, programs, events, partners } =
    await getSiteData(locale)

  const waUrl = buildWhatsappUrl(
    siteSettings.whatsappNumber || '84938737748',
    siteSettings.whatsappPrefill,
  )

  const aboutImage = resolveMediaUrl(
    homeContent.homeAboutImage,
    homeContent.homeAboutFallbackImage || '/images/about-court.jpg',
  )

  const programItems = programs.map((p) => ({
    slug: p.slug,
    title: p.title,
    badge: p.badge,
    summary: p.summary,
    priceLabel: p.priceLabel,
    features: (p.features || []).map((f) => f.item),
    imageUrl: resolveMediaUrl(p.image, p.fallbackImage),
  }))

  const coachItems = coaches.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    specialty: c.specialty,
    tagline: c.tagline,
    dupr: c.dupr,
    languages: c.languages,
    highlights: c.highlights,
    photoUrl: resolveMediaUrl(c.photo, c.fallbackImage),
    hoverPhotoUrl: resolveMediaUrl(
      (c as { hoverPhoto?: unknown }).hoverPhoto,
      (c as { fallbackHoverImage?: string | null }).fallbackHoverImage,
    ),
    activeNow: c.activeNow,
  }))

  const eventItems = events.map((e) => ({
    id: e.id,
    slug: e.slug,
    title: e.title,
    type: e.type,
    status: e.status,
    eventDate: e.eventDate,
    location: e.location,
    excerpt: e.excerpt,
    content: e.content,
    coverUrl: resolveMediaUrl(e.coverImage, e.fallbackImage),
    registrationLink: e.registrationLink,
  }))

  const marqueeItems =
    locale === 'vi'
      ? [
          'Picknis Training Hub',
          'Pickleball Vietnam',
          'Huấn luyện bài bản',
          'Picknis Showdown',
          'Round Robins',
          'Giao lưu cộng đồng',
        ]
      : [
          'Picknis Training Hub',
          'Pickleball Vietnam',
          'Structured Trainings',
          'Picknis Showdown',
          'Round Robins',
          'Community Social Play',
        ]

  return (
    <div id="top" className="w-full">
      {/* 1. FULL-SCREEN SCROLL-SCRUBBED HERO */}
      <HeroAnimatedContent
        locationLabel={siteSettings.locationLabel || 'Vietnam'}
        subline1={homeContent.heroSubline1 || 'Structured trainings.'}
        subline2={homeContent.heroSubline2 || 'Clear competition pathways.'}
        subline3={
          homeContent.heroSubline3 || 'A community built to grow with you.'
        }
        joinLabel={t.cta.joinSession}
        exploreLabel={t.cta.exploreMore}
        waUrl={waUrl}
        heroVideoUrl={homeContent.heroVideoUrl}
        heroPosterUrl={homeContent.heroPosterUrl}
        stats={homeContent.stats || []}
      />

      {/* 2. VELOCITY MARQUEE */}
      <MarqueeBanner items={marqueeItems} />

      {/* 3. STARK LIGHT EDITORIAL STORY SECTION */}
      <InteractiveAbout
        locale={locale}
        quote={
          homeContent.aboutHeroQuote ||
          'Every player starts somewhere. We make sure they don’t stay there.'
        }
        aboutTitle={homeContent.homeAboutTitle || 'Building players from day one'}
        aboutBody={homeContent.homeAboutBody || ''}
        aboutImage={aboutImage}
        sections={(homeContent.aboutSections || []).map((s) => ({
          eyebrow: s.eyebrow,
          title: s.title,
          body: s.body,
        }))}
      />

      {/* 4. SYSTEM, METHOD & PATHWAY (Dark Architectural Band + Scroll-Scrubbed Progress) */}
      <section
        id="system"
        className="scroll-mt-20 w-full bg-[#0d0719] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <ReversibleReveal>
            <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#b4fff3]">
                  02 — {t.sections.systemEyebrow}
                </span>
                <ScrollScrubHeading direction="right">
                  <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                    {t.sections.systemTitle}
                  </h2>
                </ScrollScrubHeading>
              </div>
              <span className="font-mono-label text-xs uppercase tracking-widest text-white/45">
                Picknis Training Hub
              </span>
            </div>
            <ScrollScrubLine className="mb-10" />
          </ReversibleReveal>

          {/* 4-Column Architectural Hairline System Grid */}
          <StaggerGrid className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {(homeContent.systemPillars || []).map((pillar, idx) => {
              const imgUrl = resolveMediaUrl(pillar.image, pillar.fallbackImage)
              return (
                <StaggerCard
                  key={pillar.id || idx}
                  className="group flex flex-col bg-[#0d0719] transition-colors hover:bg-[#140a28]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#170b30]">
                    {imgUrl && (
                      <Image
                        src={imgUrl}
                        alt={pillar.title}
                        fill
                        className="object-cover grayscale-[20%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      />
                    )}
                    <span className="font-mono-label absolute left-4 top-4 bg-[#0d0719]/90 px-2.5 py-1 text-xs font-bold text-[#b4fff3]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#b4fff3]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {pillar.description}
                    </p>
                    {pillar.bullets && pillar.bullets.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs font-medium text-white/90">
                        {pillar.bullets.map((b, bIdx) => (
                          <li key={b.id || bIdx} className="flex items-center gap-2.5">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#b4fff3]" />
                            <span>{b.text}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </StaggerCard>
              )
            })}
          </StaggerGrid>

          {/* Method & Player Pathway (Asymmetric Split Table) */}
          <div className="mt-12 grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-12">
            <ReversibleReveal className="lg:col-span-6">
              <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#b4fff3]">
                {t.development.methodEyebrow} · {t.development.methodTitle}
              </span>
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {(homeContent.methodPillars || []).map((m, idx) => (
                  <div
                    key={m.id || idx}
                    className="group flex items-baseline gap-5 px-2 py-4 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="font-mono-label w-10 shrink-0 text-xs font-bold text-[#b4fff3]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-white group-hover:text-[#b4fff3]">
                        {m.title}
                      </h4>
                      {m.description && (
                        <p className="mt-1 text-xs leading-relaxed text-white/65">
                          {m.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ReversibleReveal>

            <ReversibleReveal delay={0.1} className="lg:col-span-6">
              <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#b4fff3]">
                {t.development.journeyEyebrow} · {t.development.journeyTitle}
              </span>
              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {(homeContent.journeyStages || []).map((stage, idx) => (
                  <div
                    key={stage.id || idx}
                    className="group flex items-baseline gap-5 px-2 py-4 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="font-mono-label w-10 shrink-0 text-xs font-bold text-[#b4fff3]">
                      {stage.stepNumber}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-white group-hover:text-[#b4fff3]">
                        {stage.title}
                      </h4>
                      {stage.description && (
                        <p className="mt-1 text-xs leading-relaxed text-white/65">
                          {stage.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ReversibleReveal>
          </div>
        </div>
      </section>

      {/* 5. TRAINING PROGRAMS */}
      <ProgramShowcase locale={locale} programs={programItems} />

      {/* 6. COACHES ROSTER */}
      <CoachCarousel coaches={coachItems} locale={locale} />

      {/* 7. EVENTS & COMMUNITY (Stark Light Contrast Band) */}
      <EventsShowcase
        events={eventItems}
        locale={locale}
        whatsappNumber={siteSettings.whatsappNumber}
      />

      {/* 8. COMPACT GRAYSCALE SLOW-SLIDING PARTNERS STRIP */}
      <GrayscalePartnerMarquee
        locale={locale}
        partners={partners.map((p) => ({
          name: p.name,
          logoUrl: resolveMediaUrl(p.logo, p.fallbackLogo),
        }))}
      />

      {/* 9. WIDE 12-COL BOOKING REQUEST (CRM EMBED) & WHATSAPP DM */}
      <section
        id="book"
        className="scroll-mt-20 w-full bg-[#0d0719] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <ReversibleReveal>
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div>
                  <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#b4fff3]">
                    06 — {t.contact.eyebrow}
                  </span>
                  <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-white/75">
                    {t.contact.subtitle}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-[#b4fff3] p-6 text-[#0d0719] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  <div>
                    <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider opacity-75">
                      01 · {t.contact.whatsappCardTitle}
                    </span>
                    <p className="font-display mt-1 text-2xl font-extrabold tracking-tight">
                      {t.contact.whatsappButton}
                    </p>
                    <p className="mt-1 text-xs font-medium opacity-80">
                      {t.contact.whatsappCardDesc}
                    </p>
                  </div>
                  <MessageCircle className="h-7 w-7 shrink-0 transition-transform group-hover:scale-110" />
                </a>

                {siteSettings.instagramUrl && (
                  <a
                    href={siteSettings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-white/15 bg-[#140926] p-5 text-white transition-colors hover:border-[#b4fff3]"
                  >
                    <div>
                      <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#b4fff3]">
                        02 · {t.contact.instagramCardTitle}
                      </span>
                      <p className="font-display mt-1 text-lg font-bold">
                        {siteSettings.instagramHandle || '@picknis.pb'}
                      </p>
                    </div>
                    <InstagramIcon className="h-5 w-5 shrink-0 text-[#b4fff3] transition-transform group-hover:scale-110" />
                  </a>
                )}

                <a
                  href={`mailto:${siteSettings.email || 'picknis.pb@gmail.com'}`}
                  className="group flex items-center justify-between border border-white/15 bg-[#140926] p-5 text-white transition-colors hover:border-[#b4fff3]"
                >
                  <div className="min-w-0">
                    <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#b4fff3]">
                      03 · {t.contact.emailCardTitle}
                    </span>
                    <p className="font-display mt-1 truncate text-lg font-bold">
                      {siteSettings.email || 'picknis.pb@gmail.com'}
                    </p>
                  </div>
                  <Mail className="h-5 w-5 shrink-0 text-[#b4fff3] transition-transform group-hover:scale-110" />
                </a>

                {/* Our Main Court + Interactive Visual Map */}
                <div className="flex flex-1 flex-col border border-white/15 bg-[#140926]">
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#b4fff3]">
                        {t.contact.mainCourtTitle}
                      </span>
                      {siteSettings.facebookUrl && (
                        <a
                          href={siteSettings.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono-label text-[11px] font-semibold text-white/65 hover:text-[#b4fff3]"
                        >
                          <FacebookIcon className="h-3.5 w-3.5" />
                          Facebook
                        </a>
                      )}
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-white">
                      {siteSettings.mainCourtName || 'MSC Sport Complex'}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm text-white/75">
                        <MapPin className="h-4 w-4 shrink-0 text-[#b4fff3]" />
                        {siteSettings.mainCourtAddress ||
                          '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City'}
                      </span>
                      <a
                        href={
                          siteSettings.mainCourtGoogleMapsUrl ||
                          'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu'
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-label text-[11px] font-semibold text-[#b4fff3] hover:text-white"
                      >
                        {t.contact.openMaps}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="relative min-h-[240px] w-full flex-1 overflow-hidden border-t border-white/15 bg-[#0d0719]">
                    {/* Architectural fallback map visual (visible behind or if external map iframe is blocked) */}
                    <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
                      <svg
                        viewBox="0 0 600 260"
                        preserveAspectRatio="xMidYMid slice"
                        className="h-full w-full"
                        aria-hidden="true"
                      >
                        <rect width="600" height="260" fill="#0e081d" />
                        <path d="M0 70 L600 45 M0 150 L600 135 M0 220 L600 205" stroke="#ffffff14" strokeWidth="1.5" />
                        <path d="M120 0 L150 260 M285 0 L310 260 M460 0 L435 260" stroke="#ffffff14" strokeWidth="1.5" />
                        <path d="M40 250 Q 220 165, 340 120 T 580 30" fill="none" stroke="#b4fff328" strokeWidth="10" strokeLinecap="round" />
                        <path d="M90 135 L520 112" stroke="#b4fff345" strokeWidth="2.5" strokeDasharray="6 6" />
                        <circle cx="300" cy="124" r="24" fill="#b4fff318" />
                        <circle cx="300" cy="124" r="8" fill="#b4fff3" />
                      </svg>
                      <div className="absolute bottom-3 left-4 bg-[#0d0719]/90 px-3 py-1.5 font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#b4fff3] border border-[#b4fff3]/30">
                        MSC Sport Complex · 80A Le Huu Kieu, Binh Trung Ward
                      </div>
                    </div>

                    <iframe
                      src={
                        siteSettings.mainCourtMapEmbedUrl ||
                        'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed'
                      }
                      title={siteSettings.mainCourtName || 'MSC Sport Complex'}
                      className="absolute inset-0 z-10 h-full w-full border-0"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:col-span-7">
                <CrmBookingEmbed
                  locale={locale}
                  title={siteSettings.crmEmbedTitle}
                  subtitle={siteSettings.crmEmbedSubtitle}
                  mode={siteSettings.crmEmbedMode}
                  embedUrl={siteSettings.crmEmbedUrl}
                  embedHtml={siteSettings.crmEmbedHtml}
                  height={siteSettings.crmEmbedHeight}
                  whatsappNumber={siteSettings.whatsappNumber}
                  programs={programs.map((p) => ({ slug: p.slug, title: p.title }))}
                />
              </div>
            </div>
          </ReversibleReveal>
        </div>
      </section>
    </div>
  )
}
