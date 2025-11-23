import { Column, Entity, OneToMany, PrimaryColumn, Unique } from 'typeorm';
import { BaseEntityWithDatesColumns, ColumnNumberTransformer } from '@/resources/base.entity';

import { TeamType } from '@/constants/team-type';
import { BonusImpact } from '@/constants/bonus-impact';
import { AchievementGrade } from '@/constants/achievement-grade';
import { AchievingCondition } from '@/constants/achievement-conditions';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

@Unique(['name'])
@Entity('achievements')
export class AchievementEntity extends BaseEntityWithDatesColumns {
  @PrimaryColumn()
  readonly id: string;

  @Column({ nullable: false })
  readonly name: string;

  @Column({ type: 'text', nullable: false })
  readonly description: string;

  @Column({ type: 'enum', enum: TeamType, enumName: 'users_team', nullable: false })
  readonly team: TeamType;

  @Column({ type: 'enum', enum: AchievementGrade, enumName: 'achievement_grade', nullable: false })
  readonly grade: AchievementGrade;

  @Column({ type: 'jsonb', nullable: false })
  readonly condition: AchievingCondition;

  @Column({ name: 'first_choice_label', nullable: true, default: null })
  readonly firstChoiceLabel?: string;

  @Column({
    type: 'numeric',
    name: 'first_choice_bonus',
    nullable: true,
    default: null,
    transformer: new ColumnNumberTransformer(),
  })
  readonly firstChoiceBonus?: number;

  @Column({
    type: 'enum',
    enum: BonusImpact,
    name: 'first_choice_bonus_impact',
    enumName: 'bonus_impact',
    default: null,
    nullable: true,
  })
  readonly firstChoiceBonusImpact?: BonusImpact;

  @Column({ name: 'second_choice_label', nullable: true, default: null })
  readonly secondChoiceLabel?: string;

  @Column({
    type: 'numeric',
    name: 'second_choice_bonus',
    nullable: true,
    default: null,
    transformer: new ColumnNumberTransformer(),
  })
  readonly secondChoiceBonus?: number;

  @Column({
    type: 'enum',
    enum: BonusImpact,
    name: 'second_choice_bonus_impact',
    enumName: 'bonus_impact',
    default: null,
    nullable: true,
  })
  readonly secondChoiceBonusImpact?: BonusImpact;

  // NOTE: NFT id
  @Column({ nullable: false, name: 'external_id' })
  readonly externalId: string;

  @OneToMany(() => UserAchievementEntity, (userAchievement) => userAchievement.achievement, {
    onDelete: 'CASCADE',
  })
  readonly users: UserAchievementEntity[];
}
