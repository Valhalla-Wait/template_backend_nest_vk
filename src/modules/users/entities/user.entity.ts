import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';

import { TeamType } from '@/constants/team-type';
import { BaseEntityWithDatesColumns, ColumnNumberTransformer } from '@/resources/base.entity';

import { UserEventEntity } from '@/modules/events/entities/event.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

@Entity('users')
export class UserEntity extends BaseEntityWithDatesColumns {
  @PrimaryColumn({ name: 'vk_id' })
  readonly vkId: number;

  @Column({ name: 'first_name', default: '' })
  readonly firstName: string;

  @Column({ name: 'last_name', default: '' })
  readonly lastName: string;

  @Column({ type: 'enum', enum: TeamType, enumName: 'users_team', nullable: true, default: null })
  readonly team: TeamType;

  @Column({ type: 'integer', default: 0 })
  readonly steps: number;

  @Column({ name: 'is_start_chat_bot', type: 'boolean', default: false, nullable: false })
  readonly isStartChatBot: boolean;

  @Column({ name: 'with_receipt', type: 'boolean', default: false, nullable: false })
  readonly withReceipt: boolean;

  @Column({ name: 'is_created_chat_bot', type: 'boolean', default: false, nullable: false })
  readonly isCreatedChatBot: boolean;

  @OneToMany(() => UserAchievementEntity, (achievement) => achievement.user, {
    onDelete: 'CASCADE',
  })
  readonly achievements: UserAchievementEntity[];

  @OneToMany(() => UserEventEntity, (event) => event.user, {
    onDelete: 'CASCADE',
  })
  readonly events: UserEventEntity[];

  @Column({ type: 'numeric', default: 0, transformer: new ColumnNumberTransformer() })
  readonly points: number;

  @Column({
    type: 'numeric',
    default: 0,
    name: 'auto_points',
    transformer: new ColumnNumberTransformer(),
  })
  readonly autoPoints: number;

  @Column({
    type: 'numeric',
    default: 0,
    name: 'event_points',
    transformer: new ColumnNumberTransformer(),
  })
  readonly eventPoints: number;

  @Column({
    type: 'numeric',
    default: 0,
    name: 'modifier_points',
    transformer: new ColumnNumberTransformer(),
  })
  readonly modifierPoints: number;

  @Column({ type: 'integer', default: 0, name: 'last_selected_achievements_count' })
  readonly lastSelectedAchievementsCount: number;
}
