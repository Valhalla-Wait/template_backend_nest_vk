import {
  AchievingCondition,
  AchievingDayType,
  AchievingType,
} from '@/constants/achievement-conditions';

import { checkAchievementCondition } from '@/utils/calculations/calculateUserAchievements';
import { mocks } from '@test/constants';

const stepsPerDayCondition: AchievingCondition = {
  type: AchievingType.STEPS_PER_DAY,
  steps: 8000,
};

const dailyStepGoalsInRowCondition: AchievingCondition = {
  type: AchievingType.DAILY_STEP_GOALS_IN_ROW,
  days: 5,
};

const stepsPerIntervalDaysCondition: AchievingCondition = {
  type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS,
  days: 5,
  steps: 10000,
};

const stepsPerDayTypeCondition: AchievingCondition = {
  type: AchievingType.STEPS_PER_DAY_TYPE,
  dayType: AchievingDayType.WEEKEND,
  steps: 10000,
};

describe('checkAchievementCondition', () => {
  it('steps per day', () => {
    expect(
      checkAchievementCondition(stepsPerDayCondition, {
        ...mocks.metrics,
        maxPointsPerDay: stepsPerDayCondition.steps - 1,
      }),
    ).toBeFalsy();

    expect(
      checkAchievementCondition(stepsPerDayCondition, {
        ...mocks.metrics,
        maxPointsPerDay: stepsPerDayCondition.steps,
      }),
    ).toBeTruthy();

    expect(
      checkAchievementCondition(stepsPerDayCondition, {
        ...mocks.metrics,
        maxPointsPerDay: stepsPerDayCondition.steps + 1,
      }),
    ).toBeTruthy();
  });

  it('steps per interval of days', () => {
    expect(
      checkAchievementCondition(stepsPerIntervalDaysCondition, {
        ...mocks.metrics,
        maxDailyStepGoalsCount: stepsPerIntervalDaysCondition.steps - 1,
      }),
    ).toBeFalsy();

    expect(
      checkAchievementCondition(stepsPerIntervalDaysCondition, {
        ...mocks.metrics,
        maxPointsPerFiveDaysInRow: stepsPerIntervalDaysCondition.steps,
      }),
    ).toBeTruthy();

    expect(
      checkAchievementCondition(stepsPerIntervalDaysCondition, {
        ...mocks.metrics,
        maxPointsPerFiveDaysInRow: stepsPerIntervalDaysCondition.steps + 1,
      }),
    ).toBeTruthy();
  });

  it('daily step goals in a row', () => {
    expect(
      checkAchievementCondition(dailyStepGoalsInRowCondition, {
        ...mocks.metrics,
        maxDailyStepGoalsCount: dailyStepGoalsInRowCondition.days - 1,
      }),
    ).toBeFalsy();

    expect(
      checkAchievementCondition(dailyStepGoalsInRowCondition, {
        ...mocks.metrics,
        maxDailyStepGoalsCount: dailyStepGoalsInRowCondition.days,
      }),
    ).toBeTruthy();

    expect(
      checkAchievementCondition(dailyStepGoalsInRowCondition, {
        ...mocks.metrics,
        maxDailyStepGoalsCount: dailyStepGoalsInRowCondition.days + 1,
      }),
    ).toBeTruthy();
  });

  it('steps per day type', () => {
    expect(
      checkAchievementCondition(stepsPerDayTypeCondition, {
        ...mocks.metrics,
        maxPointsPerWeekDay: 0,
        maxPointsPerWeekendDay: stepsPerDayTypeCondition.steps - 1,
      }),
    ).toBeFalsy();

    expect(
      checkAchievementCondition(stepsPerDayTypeCondition, {
        ...mocks.metrics,
        maxPointsPerWeekDay: 0,
        maxPointsPerWeekendDay: stepsPerDayTypeCondition.steps,
      }),
    ).toBeTruthy();

    expect(
      checkAchievementCondition(stepsPerDayTypeCondition, {
        ...mocks.metrics,
        maxPointsPerWeekDay: 0,
        maxPointsPerWeekendDay: stepsPerDayTypeCondition.steps + 1,
      }),
    ).toBeTruthy();
  });
});
