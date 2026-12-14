import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_name\` text DEFAULT 'Picknis Pickleball' NOT NULL,
  	\`email\` text DEFAULT 'picknis.pb@gmail.com' NOT NULL,
  	\`phone_display\` text DEFAULT '+84 93 873 77 48' NOT NULL,
  	\`whatsapp_number\` text DEFAULT '84938737748' NOT NULL,
  	\`show_floating_whatsapp\` integer DEFAULT true,
  	\`instagram_handle\` text DEFAULT '@picknis.pb',
  	\`instagram_url\` text DEFAULT 'https://www.instagram.com/picknis.pb',
  	\`facebook_url\` text DEFAULT 'https://www.facebook.com/profile.php?id=61565519251848',
  	\`crm_embed_mode\` text DEFAULT 'iframe_url',
  	\`crm_embed_url\` text DEFAULT 'http://127.0.0.1:5173/?request=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  	\`crm_embed_html\` text,
  	\`crm_embed_height\` numeric DEFAULT 780,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at") SELECT "id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings_locales\` (
  	\`whatsapp_prefill\` text DEFAULT 'Hi Picknis! I''d like to book a pickleball training session.',
  	\`location_label\` text DEFAULT 'Vietnam',
  	\`crm_embed_title\` text DEFAULT 'Booking Request',
  	\`crm_embed_subtitle\` text DEFAULT 'Submit your training or court session request directly through our CRM booking form, or message us instantly on WhatsApp.',
  	\`seo_title\` text DEFAULT 'Picknis Training Hub | Pickleball Vietnam',
  	\`seo_description\` text DEFAULT 'Picknis Training Hub | Pickleball Vietnam — Structured coaching, fair tournaments, and social play for every level.',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings_locales\`("whatsapp_prefill", "location_label", "crm_embed_title", "crm_embed_subtitle", "seo_title", "seo_description", "id", "_locale", "_parent_id") SELECT "whatsapp_prefill", "location_label", "crm_embed_title", "crm_embed_subtitle", "seo_title", "seo_description", "id", "_locale", "_parent_id" FROM \`site_settings_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings_locales\` RENAME TO \`site_settings_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_home_content_journey_stages_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_content_journey_stages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_home_content_journey_stages_locales\`("title", "description", "id", "_locale", "_parent_id") SELECT "title", "description", "id", "_locale", "_parent_id" FROM \`home_content_journey_stages_locales\`;`)
  await db.run(sql`DROP TABLE \`home_content_journey_stages_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_home_content_journey_stages_locales\` RENAME TO \`home_content_journey_stages_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`home_content_journey_stages_locales_locale_parent_id_unique\` ON \`home_content_journey_stages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_content_journey_stages_locales_parent_id_idx\` ON \`home_content_journey_stages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_home_content_locales\` (
  	\`hero_subline1\` text DEFAULT 'Structured trainings.',
  	\`hero_subline2\` text DEFAULT 'Clear competition pathways.',
  	\`hero_subline3\` text DEFAULT 'A community built to grow with you.',
  	\`home_about_title\` text DEFAULT 'Building players from day one',
  	\`home_about_body\` text DEFAULT 'Picknis Training Hub is a pickleball training and community platform in Vietnam. We help players develop real skills through structured coaching, organized training sessions, and competitive tournaments.',
  	\`about_hero_quote\` text DEFAULT 'Every player starts somewhere. We make sure they don’t stay there.',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_home_content_locales\`("hero_subline1", "hero_subline2", "hero_subline3", "home_about_title", "home_about_body", "about_hero_quote", "id", "_locale", "_parent_id") SELECT "hero_subline1", "hero_subline2", "hero_subline3", "home_about_title", "home_about_body", "about_hero_quote", "id", "_locale", "_parent_id" FROM \`home_content_locales\`;`)
  await db.run(sql`DROP TABLE \`home_content_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_home_content_locales\` RENAME TO \`home_content_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`home_content_locales_locale_parent_id_unique\` ON \`home_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_content_locales_parent_id_idx\` ON \`home_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`coaches\` ADD \`is_active\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`coaches\` ADD \`active_now\` integer DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_name\` text DEFAULT 'Picknis Pickleball' NOT NULL,
  	\`email\` text DEFAULT 'picknis.pb@gmail.com' NOT NULL,
  	\`phone_display\` text DEFAULT '+84 93 873 77 48' NOT NULL,
  	\`whatsapp_number\` text DEFAULT '84938737748' NOT NULL,
  	\`show_floating_whatsapp\` integer DEFAULT true,
  	\`instagram_handle\` text DEFAULT '@picknis.pb',
  	\`instagram_url\` text DEFAULT 'https://www.instagram.com/picknis.pb',
  	\`facebook_url\` text DEFAULT 'https://www.facebook.com/profile.php?id=61565519251848',
  	\`crm_embed_mode\` text DEFAULT 'iframe_url',
  	\`crm_embed_url\` text,
  	\`crm_embed_html\` text,
  	\`crm_embed_height\` numeric DEFAULT 640,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at") SELECT "id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings_locales\` (
  	\`whatsapp_prefill\` text DEFAULT 'Hi Picknis! I''d like to book a pickleball training session.',
  	\`location_label\` text DEFAULT 'Ho Chi Minh City, Vietnam',
  	\`crm_embed_title\` text DEFAULT 'Booking Request',
  	\`crm_embed_subtitle\` text DEFAULT 'Submit your training or court session request directly through our CRM booking form, or message us instantly on WhatsApp.',
  	\`seo_title\` text DEFAULT 'Picknis Pickleball — Structured Training & Community in Vietnam',
  	\`seo_description\` text DEFAULT 'Pickleball academy and community platform in Vietnam. Structured coaching, fair tournaments, and social play for every level.',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings_locales\`("whatsapp_prefill", "location_label", "crm_embed_title", "crm_embed_subtitle", "seo_title", "seo_description", "id", "_locale", "_parent_id") SELECT "whatsapp_prefill", "location_label", "crm_embed_title", "crm_embed_subtitle", "seo_title", "seo_description", "id", "_locale", "_parent_id" FROM \`site_settings_locales\`;`)
  await db.run(sql`DROP TABLE \`site_settings_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings_locales\` RENAME TO \`site_settings_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`site_settings_locales_locale_parent_id_unique\` ON \`site_settings_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_locales_parent_id_idx\` ON \`site_settings_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_home_content_journey_stages_locales\` (
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_content_journey_stages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_home_content_journey_stages_locales\`("title", "description", "id", "_locale", "_parent_id") SELECT "title", "description", "id", "_locale", "_parent_id" FROM \`home_content_journey_stages_locales\`;`)
  await db.run(sql`DROP TABLE \`home_content_journey_stages_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_home_content_journey_stages_locales\` RENAME TO \`home_content_journey_stages_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`home_content_journey_stages_locales_locale_parent_id_unique\` ON \`home_content_journey_stages_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_content_journey_stages_locales_parent_id_idx\` ON \`home_content_journey_stages_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`__new_home_content_locales\` (
  	\`hero_subline1\` text DEFAULT 'Structured trainings.',
  	\`hero_subline2\` text DEFAULT 'Clear competition pathways.',
  	\`hero_subline3\` text DEFAULT 'A community built to grow with you.',
  	\`home_about_title\` text DEFAULT 'Building players from day one',
  	\`home_about_body\` text DEFAULT 'Picknis is a pickleball academy and community platform based in Vietnam. We help players develop real skills through professional coaching, organized training sessions, and competitive tournaments.',
  	\`about_hero_quote\` text DEFAULT 'Every player starts somewhere. We make sure they don’t stay there.',
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_content\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_home_content_locales\`("hero_subline1", "hero_subline2", "hero_subline3", "home_about_title", "home_about_body", "about_hero_quote", "id", "_locale", "_parent_id") SELECT "hero_subline1", "hero_subline2", "hero_subline3", "home_about_title", "home_about_body", "about_hero_quote", "id", "_locale", "_parent_id" FROM \`home_content_locales\`;`)
  await db.run(sql`DROP TABLE \`home_content_locales\`;`)
  await db.run(sql`ALTER TABLE \`__new_home_content_locales\` RENAME TO \`home_content_locales\`;`)
  await db.run(sql`CREATE UNIQUE INDEX \`home_content_locales_locale_parent_id_unique\` ON \`home_content_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_content_locales_parent_id_idx\` ON \`home_content_locales\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`coaches\` DROP COLUMN \`is_active\`;`)
  await db.run(sql`ALTER TABLE \`coaches\` DROP COLUMN \`active_now\`;`)
}
