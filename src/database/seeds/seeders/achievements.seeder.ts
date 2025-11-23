import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import achievementsConfig from '@/database/seeds/constants/achievements.constants';

export default class AchievementsSeeder implements Seeder {
  public async run(dataSource: DataSource) {
    const repository = dataSource.getRepository(AchievementEntity);

    const achievements: AchievementEntity[] = achievementsConfig.flat().map((item) => {
      const achievement = new AchievementEntity();

      for (const key in item) {
        if (Object.prototype.hasOwnProperty.call(item, key)) {
          achievement[key] = item[key];
        }
      }

      return achievement;
    });

    await repository.save(achievements);

    // Удаленный неактуальный type (достижения не выдавались)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await repository.delete({ condition: { type: 'lose' as any } });

    // Удаленный неактуальный id (достижения не выдавались)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await repository.delete({ id: 'maska-putnika' });
  }
}
