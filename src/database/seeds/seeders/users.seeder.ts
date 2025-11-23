/* eslint-disable @typescript-eslint/ban-ts-comment */

import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import { Mutable } from '@/common/types';
import { UserEntity } from '@/modules/users/entities/user.entity';

export default class UsersSeeder implements Seeder {
  public async run(dataSource: DataSource) {
    const repository = dataSource.getRepository(UserEntity);

    const user = new UserEntity() as Mutable<UserEntity>;
    user.vkId = 1;
    user.lastName = 'Wick';
    user.firstName = 'John';

    await repository.save(user);
  }
}
