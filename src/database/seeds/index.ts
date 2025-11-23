/* eslint-disable no-console */
import { runSeeder } from 'typeorm-extension';
import { connectionSource } from '@/config/ormconfig';

// import UsersSeeder from '@/database/seeds/users.seeder';
import SettingsSeeder from '@/database/seeds/seeders/settings.seeder';
import AchievementsSeeder from '@/database/seeds/seeders/achievements.seeder';

const runSeederWithLogs: typeof runSeeder = async (source, seeder): Promise<undefined> => {
  const scoup = typeof seeder !== 'string' ? seeder.name : 'No scoup';

  console.log(`\n[${scoup}] Seed generation begins...`);
  await runSeeder(source, seeder);
  console.log(`[${scoup}] Seed creation completed successfully!`);
};

(async () => {
  console.log('Starting seeds...');
  const connection = await connectionSource.initialize();

  // NOTE:
  // Только для разработки
  // await runSeederWithLogs(connection, UsersSeeder);

  await runSeederWithLogs(connection, SettingsSeeder);
  await runSeederWithLogs(connection, AchievementsSeeder);
})();
