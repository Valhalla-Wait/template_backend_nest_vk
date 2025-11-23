import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';

import { TeamType } from '@/constants/team-type';
import { AchievementChoice } from '@/constants/achievement-choice';
import { OutputAchievementDto } from '@/modules/achievements/dto/achievements.out.dto';

@Exclude()
export class OutputUserAchievement {
  @Expose()
  @ApiProperty({ enum: AchievementChoice })
  choice: AchievementChoice;

  @Expose()
  @ApiProperty()
  isNftRequested: boolean;

  @Expose()
  @ApiProperty()
  createdAt: Date;

  @Expose()
  @ApiProperty({ type: OutputAchievementDto })
  @Type(() => OutputAchievementDto)
  achievement: OutputAchievementDto;
}

@Exclude()
export class OutputUser {
  @Expose()
  @ApiProperty()
  createdAt: string;

  @Expose()
  @ApiProperty()
  updatedAt: string;

  @Expose()
  @ApiProperty()
  vkId: number;

  @Expose()
  @ApiProperty()
  firstName: string;

  @Expose()
  @ApiProperty()
  lastName: string;

  @Expose()
  @ApiProperty({ enum: TeamType })
  team: TeamType;

  @Expose()
  @ApiProperty()
  steps: number;

  @Expose()
  @ApiProperty()
  points: number;

  @Expose()
  @ApiProperty()
  autoPoints: number;

  @Expose()
  @ApiProperty()
  eventPoints: number;

  @Expose()
  @ApiProperty()
  modifierPoints: number;

  @Expose()
  @Type(() => OutputUserAchievement)
  @ApiProperty({ type: OutputUserAchievement, isArray: true })
  achievements: OutputUserAchievement[];
}
@Exclude()
export class OutputUserWithAwardedPoints extends OutputUser {
  @Expose()
  @ApiProperty()
  awardedPoints: number;
}
