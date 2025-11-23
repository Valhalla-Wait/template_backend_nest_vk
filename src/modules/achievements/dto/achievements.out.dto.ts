import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Transform, Type } from 'class-transformer';

import { BonusImpact } from '@/constants/bonus-impact';
import { AchievementGrade } from '@/constants/achievement-grade';
import { AchievingDayType, AchievingType } from '@/constants/achievement-conditions';

@Exclude()
class OutputAchievementCondition {
  @Expose()
  @ApiProperty()
  @ApiProperty({ enum: AchievingType })
  type: AchievingType;

  @Expose()
  @ApiProperty()
  steps?: number;

  @Expose()
  @ApiProperty()
  days?: number;

  @Expose()
  @ApiProperty()
  @ApiProperty({ enum: AchievingDayType })
  dayType?: AchievingDayType;
}

@Exclude()
export class AchievementChoice {
  @Expose()
  @ApiProperty()
  @Type(() => String)
  impact: BonusImpact;

  @Expose()
  @ApiProperty()
  @Type(() => String)
  label: string;

  @Expose()
  @ApiProperty()
  @Type(() => Number)
  bonus: number;
}

@Exclude()
export class OutputAchievementDto {
  @Expose()
  @ApiProperty()
  id: string;

  @Expose()
  @ApiProperty()
  name: string;

  @Expose()
  @ApiProperty()
  description: string;

  @Expose()
  @ApiProperty({ enum: AchievementGrade })
  grade: AchievementGrade;

  @Expose()
  @ApiProperty()
  @ApiProperty({ type: OutputAchievementCondition })
  condition: OutputAchievementCondition;

  @Expose()
  @Type(() => AchievementChoice)
  @ApiProperty({ type: AchievementChoice })
  @Transform(({ obj }) => {
    return {
      label: obj.firstChoiceLabel,
      bonus: obj.firstChoiceBonus,
      impact: obj.firstChoiceBonusImpact,
    };
  })
  firstChoice: AchievementChoice;

  @Expose()
  @Type(() => AchievementChoice)
  @ApiProperty({ type: AchievementChoice })
  @Transform(({ obj }) => {
    return {
      label: obj.secondChoiceLabel,
      bonus: obj.secondChoiceBonus,
      impact: obj.secondChoiceBonusImpact,
    };
  })
  secondChoice: AchievementChoice;
}
