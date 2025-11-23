import Dater from '@/utils/Dater';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { UserVkSteps } from '@/modules/users/dto/user.shared.dto';
import { UserMetrics } from '@/utils/calculations/calculateUserMetrics';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { TeamType } from '@/constants/team-type';

export const mocks: {
  user: UserEntity;
  metrics: UserMetrics;
} = {
  user: {
    vkId: 1,
    events: [],
    achievements: [],
    team: TeamType.druids,
  } as UserEntity,
  metrics: {
    points: 0,
    autoPoints: 0,
    eventPoints: 0,
    modifierPoints: 0,

    maxPointsPerDay: 0,
    maxPointsPerWeekDay: 0,
    maxPointsPerWeekendDay: 0,
    maxPointsPerFiveDaysInRow: 0,
    maxPointsPerSevenDaysInRow: 0,
    maxDailyStepGoalsCount: 0,
  },
};

export const generateStepsData = (days: number[] = [], goal = 10000) => {
  const data: UserVkSteps[] = [{ vkId: mocks.user.vkId, list: [] }];

  for (let i = 0; i < days.length; i++) {
    const steps = days[i];
    const date = Dater.getMoscowTimeStamp(`${12 + i}.02.2024`);

    data[0].list.push({ steps, date, goal });
  }

  return data;
};

export const generateUserWithAchievementsAsArray = (
  user: UserEntity,
  achievements: UserAchievementEntity[] = [],
) => {
  return [{ ...user, achievements }] as UserEntity[];
};
