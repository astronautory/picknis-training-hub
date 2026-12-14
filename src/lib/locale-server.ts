import { cookies } from 'next/headers'
import { normalizeLocale, type Locale } from './i18n'

export const LOCALE_COOKIE = 'picknis_locale'

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  return normalizeLocale(cookieStore.get(LOCALE_COOKIE)?.value)
}
