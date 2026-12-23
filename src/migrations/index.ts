import * as migration_20261214_052322 from './20261214_052322';
import * as migration_20261214_061802 from './20261214_061802';
import * as migration_20261214_064704 from './20261214_064704';
import * as migration_20261223_051729_coach_hover_photo from './20261223_051729_coach_hover_photo';

export const migrations = [
  {
    up: migration_20261214_052322.up,
    down: migration_20261214_052322.down,
    name: '20261214_052322',
  },
  {
    up: migration_20261214_061802.up,
    down: migration_20261214_061802.down,
    name: '20261214_061802',
  },
  {
    up: migration_20261214_064704.up,
    down: migration_20261214_064704.down,
    name: '20261214_064704',
  },
  {
    up: migration_20261223_051729_coach_hover_photo.up,
    down: migration_20261223_051729_coach_hover_photo.down,
    name: '20261223_051729_coach_hover_photo'
  },
];
