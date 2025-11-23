import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, Unique } from 'typeorm';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { BaseEntityWithDatesColumns } from '@/resources/base.entity';

@Unique(['userId', 'date'])
@Entity('users_events')
export class UserEventEntity extends BaseEntityWithDatesColumns {
  @PrimaryColumn({ name: 'user_id' })
  readonly userId: string;

  @PrimaryColumn({ nullable: false })
  readonly date: string;

  @Column({ type: 'integer', nullable: false })
  readonly bonus: number;

  @ManyToOne(() => UserEntity, (user) => user.events, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  public readonly user: UserEntity;
}
