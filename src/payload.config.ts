import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import fs from 'fs'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Coaches } from './collections/Coaches'
import { Programs } from './collections/Programs'
import { Events } from './collections/Events'
import { Partners } from './collections/Partners'
import { SiteSettings } from './globals/SiteSettings'
import { HomeContent } from './globals/HomeContent'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

function resolveDbClient() {
  const envUrl = process.env.DATABASE_URL
  if (envUrl && (envUrl.startsWith('libsql://') || envUrl.startsWith('https://'))) {
    return {
      url: envUrl,
      authToken: process.env.DATABASE_AUTH_TOKEN,
    }
  }

  // On serverless platforms (e.g. Netlify), /var/task is read-only. Copy bundled SQLite DB to /tmp.
  const isServerless = Boolean(process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME)
  if (isServerless && (!envUrl || envUrl.startsWith('file:./'))) {
    const tmpDb = '/tmp/picknis-pickleball.db'
    const bundledDb = path.resolve(process.cwd(), 'picknis-pickleball.db')
    if (!fs.existsSync(tmpDb) && fs.existsSync(bundledDb)) {
      fs.copyFileSync(bundledDb, tmpDb)
    }
    return { url: `file:${tmpDb}` }
  }

  return {
    url: envUrl || 'file:./picknis-pickleball.db',
  }
}

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— Picknis CMS',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'Tiếng Việt', code: 'vi' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: [Users, Media, Coaches, Programs, Events, Partners],
  globals: [SiteSettings, HomeContent],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'picknis-dev-secret-change-in-production',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: resolveDbClient(),
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
})
