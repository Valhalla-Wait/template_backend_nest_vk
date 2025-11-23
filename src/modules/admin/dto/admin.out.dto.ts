import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class OutputVkIdsByTeams {
  @Expose()
  @ApiProperty()
  druids: number[];

  @Expose()
  @ApiProperty()
  cyborgs: number[];
}
@Exclude()
export class OutputMetrics {
  @Expose()
  @ApiProperty()
  users: number;

  @Expose()
  @ApiProperty()
  createdChatBot: number;

  @Expose()
  @ApiProperty()
  createdApp: number;

  @Expose()
  @ApiProperty()
  withStickers: number;

  @Expose()
  @ApiProperty()
  withCheck: number;

  @Expose()
  @ApiProperty()
  withCheckAndCheckAchievement: number;

  @Expose()
  @ApiProperty()
  druids: number;

  @Expose()
  @ApiProperty()
  cyborgs: number;
}

export type AddSelectQueryType = {
  query: string;
  alias?: string;
};
