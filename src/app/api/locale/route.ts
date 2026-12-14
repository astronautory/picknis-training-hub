import { NextResponse } from 'next/server'
import { LOCALE_COOKIE } from '@/lib/locale-server'
import { normalizeLocale } from '@/lib/i18n'

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { locale?: string }
  const locale = normalizeLocale(body.locale)
  const res = NextResponse.json({ locale })
  res.cookies.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
  return res
}
