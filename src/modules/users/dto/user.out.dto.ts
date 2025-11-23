import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

import { TeamType } from '@/constants/team-type';

@Exclude()
export class OutputUserStepsSaved {
  @Expose()
  @ApiProperty()
  userID: number;

  @Expose()
  @ApiProperty()
  score: number;
}

@Exclude()
export class OutputTeamsScores {
  @Expose()
  @ApiProperty()
  [TeamType.druids]: number;

  @Expose()
  @ApiProperty()
  [TeamType.cyborgs]: number;
}
