import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`main_court_name\` text DEFAULT 'MSC Sport Complex';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`main_court_address\` text DEFAULT '80A Le Huu Kieu';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`main_court_map_embed_url\` text DEFAULT 'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`main_court_google_maps_url\` text DEFAULT 'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`main_court_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`main_court_address\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`main_court_map_embed_url\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`main_court_google_maps_url\`;`)
}
