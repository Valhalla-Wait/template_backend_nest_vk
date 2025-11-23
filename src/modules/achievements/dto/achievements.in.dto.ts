import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

import { AchievementChoice } from '@/constants/achievement-choice';

@Exclude()
export class AchievementChoiceDto {
  @Expose()
  @ApiProperty()
  @IsEnum(AchievementChoice)
  choice: AchievementChoice;
}
