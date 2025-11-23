import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, Unique } from 'typeorm';

import { AchievementChoice } from '@/constants/achievement-choice';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { BaseEntityWithDatesColumns, ColumnNumberTransformer } from '@/resources/base.entity';

@Unique(['achievementId', 'userId'])
@Entity('users_achievements')
export class UserAchievementEntity extends BaseEntityWithDatesColumns {
  @PrimaryColumn({ name: 'user_id' })
  readonly userId: number;

  @PrimaryColumn({ name: 'achievement_id' })
  readonly achievementId: string;

  @Column({
    type: 'enum',
    enumName: 'achievement_choice',
    enum: AchievementChoice,
    nullable: true,
    default: null,
  })
  readonly choice: AchievementChoice;

  @Column({
    type: 'bigint',
    default: null,
    nullable: true,
    transformer: new ColumnNumberTransformer(),
  })
  readonly date: number;

  @Column({ name: 'nft', default: false })
  isNftRequested: boolean;

  @ManyToOne(() => UserEntity, (user) => user.achievements, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  public readonly user: UserEntity;

  @ManyToOne(() => AchievementEntity, (achievement) => achievement.users, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'achievement_id' })
  public readonly achievement: AchievementEntity;
}
