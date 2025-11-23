import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import { Mutable } from '@/common/types';
import { SettingsName } from '@/constants/settings-name';
import { SettingsEntity } from '@/modules/settings/settings.entity';

const defaultKeys = [
  SettingsName.NFT,
  SettingsName.CHECK_BACK,
  SettingsName.DRUIDS_WINNER,
  SettingsName.CYBORGS_WINNER,
  SettingsName.EVENT_FINISHED,
];

export default class SettingsSeeder implements Seeder {
  public async run(dataSource: DataSource) {
    const repository = dataSource.getRepository(SettingsEntity);

    const entities: SettingsEntity[] = defaultKeys.map((name) => {
      const entity = new SettingsEntity() as Mutable<SettingsEntity>;

      entity.name = name;
      entity.isEnabled = false;

      return entity;
    });

    // NOTE
    // Не нужно обновлять, если уже созданы свойства
    await repository.createQueryBuilder().insert().values(entities).orIgnore().execute();
  }
}
