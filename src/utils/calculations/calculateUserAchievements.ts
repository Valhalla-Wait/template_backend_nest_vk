import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

import { UserMetrics } from '@/utils/calculations/calculateUserMetrics';
import {
  AchievingDayType,
  AchievingType,
  PossibleAchievingDaysIntervals,
} from '@/constants/achievement-conditions';

export const checkAchievementCondition = (
  condition: AchievementEntity['condition'],
  metrics: UserMetrics,
) => {
  switch (condition.type) {
    case AchievingType.STEPS_PER_DAY: {
      return metrics.maxPointsPerDay >= condition.steps;
    }

    case AchievingType.DAILY_STEP_GOALS_IN_ROW: {
      return metrics.maxDailyStepGoalsCount >= condition.days;
    }

    case AchievingType.STEPS_PER_DAY_TYPE: {
      const value =
        condition.dayType === AchievingDayType.WEEKDAY
          ? metrics.maxPointsPerWeekDay
          : metrics.maxPointsPerWeekendDay;

      return value >= condition.steps;
    }

    case AchievingType.STEPS_PER_INTERVAL_OF_DAYS: {
      // NOTE
      // Тут гибче кажется не выйдет

      let value = 0;

      if (condition.days === PossibleAchievingDaysIntervals.FIVE) {
        value = metrics.maxPointsPerFiveDaysInRow;
      }

      if (condition.days === PossibleAchievingDaysIntervals.SEVEN) {
        value = metrics.maxPointsPerSevenDaysInRow;
      }

      return value >= condition.steps;
    }

    default:
      return false;
  }
};

export const calculateUserAchievements = (
  user: UserEntity,
  metrics: UserMetrics,
  achievements: AchievementEntity[],
) => {
  const result: Pick<UserAchievementEntity, 'user' | 'achievement'>[] = [];

  for (let i = 0; i < achievements.length; i++) {
    const achievement = achievements[i];

    if (user.team !== achievement.team) continue;
    if (user.achievements.find((a) => a.achievementId === achievement.id)) continue;

    const isAchieved = checkAchievementCondition(achievement.condition, metrics);
    if (isAchieved) result.push({ achievement, user });
  }

  return result;
};
