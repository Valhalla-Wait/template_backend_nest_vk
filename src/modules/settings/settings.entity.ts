import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('settings')
export class SettingsEntity {
  @PrimaryColumn()
  readonly name: string;

  @Column({ name: 'enabled' })
  readonly isEnabled: boolean;
}
