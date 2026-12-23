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
  	\`main_court_name\` text DEFAULT 'MSC Sport Complex',
  	\`main_court_address\` text DEFAULT '80A Le Huu Kieu, Binh Trung Ward, Ho Chi Minh City',
  	\`main_court_map_embed_url\` text DEFAULT 'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
  	\`main_court_google_maps_url\` text DEFAULT 'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
  	\`crm_embed_mode\` text DEFAULT 'iframe_url',
  	\`crm_embed_url\` text DEFAULT 'https://picknis-os-qa.b-n-s.workers.dev/?request=a44b05dead0a448dac515ac6d2bebb06',
  	\`crm_embed_html\` text,
  	\`crm_embed_height\` numeric DEFAULT 780,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "main_court_name", "main_court_address", "main_court_map_embed_url", "main_court_google_maps_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at") SELECT "id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "main_court_name", "main_court_address", "main_court_map_embed_url", "main_court_google_maps_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`ALTER TABLE \`coaches\` ADD \`hover_photo_id\` integer REFERENCES media(id);`)
  await db.run(sql`ALTER TABLE \`coaches\` ADD \`fallback_hover_image\` text;`)
  await db.run(sql`CREATE INDEX \`coaches_hover_photo_idx\` ON \`coaches\` (\`hover_photo_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_coaches\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`is_active\` integer DEFAULT true,
  	\`active_now\` integer DEFAULT false,
  	\`dupr\` text,
  	\`photo_id\` integer,
  	\`fallback_image\` text,
  	\`featured_on_home\` integer DEFAULT true,
  	\`order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_coaches\`("id", "name", "slug", "is_active", "active_now", "dupr", "photo_id", "fallback_image", "featured_on_home", "order", "updated_at", "created_at") SELECT "id", "name", "slug", "is_active", "active_now", "dupr", "photo_id", "fallback_image", "featured_on_home", "order", "updated_at", "created_at" FROM \`coaches\`;`)
  await db.run(sql`DROP TABLE \`coaches\`;`)
  await db.run(sql`ALTER TABLE \`__new_coaches\` RENAME TO \`coaches\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE UNIQUE INDEX \`coaches_slug_idx\` ON \`coaches\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`coaches_photo_idx\` ON \`coaches\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`coaches_updated_at_idx\` ON \`coaches\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`coaches_created_at_idx\` ON \`coaches\` (\`created_at\`);`)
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
  	\`main_court_name\` text DEFAULT 'MSC Sport Complex',
  	\`main_court_address\` text DEFAULT '80A Le Huu Kieu',
  	\`main_court_map_embed_url\` text DEFAULT 'https://maps.google.com/maps?q=MSC+Sport+Complex+80A+Le+Huu+Kieu&t=&z=16&ie=UTF8&iwloc=&output=embed',
  	\`main_court_google_maps_url\` text DEFAULT 'https://www.google.com/maps/search/?api=1&query=MSC+Sport+Complex+80A+Le+Huu+Kieu',
  	\`crm_embed_mode\` text DEFAULT 'iframe_url',
  	\`crm_embed_url\` text DEFAULT 'http://127.0.0.1:5173/?request=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  	\`crm_embed_html\` text,
  	\`crm_embed_height\` numeric DEFAULT 780,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "main_court_name", "main_court_address", "main_court_map_embed_url", "main_court_google_maps_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at") SELECT "id", "site_name", "email", "phone_display", "whatsapp_number", "show_floating_whatsapp", "instagram_handle", "instagram_url", "facebook_url", "main_court_name", "main_court_address", "main_court_map_embed_url", "main_court_google_maps_url", "crm_embed_mode", "crm_embed_url", "crm_embed_html", "crm_embed_height", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
}
