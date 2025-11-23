import { CalculatedUser, calculateUserPoints } from '@/utils/calculations/calculateUserPoints';

import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';

import achievementsConfig, {
  StepsPerDayTypeAchievements,
} from '@/database/seeds/constants/achievements.constants';
import { generateStepsData, generateUserWithAchievementsAsArray, mocks } from '@test/constants';
import { AchievementChoice } from '@/constants/achievement-choice';
import Dater from '@/utils/Dater';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';
import { AchievingType } from '@/constants/achievement-conditions';

const achievements = achievementsConfig
  .flat()
  .filter((a) => a.team === mocks.user.team) as AchievementEntity[];

const baseResult: CalculatedUser = {
  vkId: mocks.user.vkId,

  steps: 0,
  points: 0,
  autoPoints: 0,
  eventPoints: 0,
  modifierPoints: 0,
  lastSelectedAchievementsCount: 0,
};

describe('calculateUserPoints', () => {
  it('base response', () => {
    const data = generateStepsData();
    const users = generateUserWithAchievementsAsArray(mocks.user);

    const result = calculateUserPoints(data, users, achievements);
    expect(result.dataToSave).toEqual([baseResult]);
  });

  it('calculate some days', () => {
    const data = generateStepsData([2000, 1000, 3000]);
    const users = generateUserWithAchievementsAsArray(mocks.user);

    const result = calculateUserPoints(data, users, achievements);
    expect(result.dataToSave).toEqual([{ ...baseResult, points: 6000, steps: 6000 }]);
  });

  it('calculate some days with modifier', () => {
    const data = generateStepsData([2000, 1000, 3000]);

    const userAchievements = [
      {
        user: mocks.user,
        achievement: { ...StepsPerDayTypeAchievements[0][0], firstChoiceBonus: 0.05 },
        choice: AchievementChoice.first,
        date: Dater.getMoscowTimeStamp('13.02.2024'),
      },
    ] as UserAchievementEntity[];

    const users = generateUserWithAchievementsAsArray(mocks.user, userAchievements);

    const result = calculateUserPoints(data, users, achievements);
    expect(result.dataToSave).toEqual([
      {
        ...baseResult,
        steps: 6000,
        points: 6200,
        modifierPoints: 200,
        lastSelectedAchievementsCount: 1,
      },
    ]);
  });

  it('check achievements', () => {
    const data = generateStepsData([15000, 15000, 15000, 15000, 15000, 15000, 15000]);
    const users = generateUserWithAchievementsAsArray(mocks.user);

    const result = calculateUserPoints(data, users, achievements);
    expect(result.dataToSave).toEqual([{ ...baseResult, points: 105000, steps: 105000 }]);

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.DAILY_STEP_GOALS_IN_ROW && condition.days === 7,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_DAY && condition.steps === 5000,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_DAY && condition.steps === 7000,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_DAY && condition.steps === 10000,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_DAY && condition.steps === 16000,
      ),
    ).toBeFalsy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.DAILY_STEP_GOALS_IN_ROW && condition.days === 1,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_INTERVAL_OF_DAYS && condition.days === 7,
      ),
    ).toBeTruthy();

    expect(
      !!result.dataAchievements.find(
        ({ achievement: { condition } }) =>
          condition.type === AchievingType.STEPS_PER_INTERVAL_OF_DAYS && condition.days === 5,
      ),
    ).toBeTruthy();
  });

  // TODO
  // it('calculate some days with events', () => {
  //   const data = createStepsData(2000, 1000, 3000);
  //   const result = calculateUserPoints(data, users, achievements);
  //   expect(result.dataToSave).toEqual([{ ...baseResult, points: 6000, steps: 6000 }]);
  // });

  // TODO
  // it('calculate some days with auto', () => {
  //   const data = createStepsData(2000, 1000, 3000);
  //   const result = calculateUserPoints(data, users, achievements);
  //   expect(result.dataToSave).toEqual([{ ...baseResult, points: 6000, steps: 6000 }]);
  // });
});
