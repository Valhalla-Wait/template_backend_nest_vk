import { generateStepsData, mocks } from '@test/constants';
import { calculateUserMetrics } from '@/utils/calculations/calculateUserMetrics';

describe('calculateUserMetrics', () => {
  it('check base logic calculate interval 7 days', () => {
    const steps = generateStepsData([10000, 10000, 10000, 10000, 10000, 10000]);
    const result = calculateUserMetrics(mocks.user, steps[0].list);

    expect(result).toEqual({
      ...mocks.metrics,
      points: 60000,
      maxPointsPerFiveDaysInRow: 50000,
      maxPointsPerSevenDaysInRow: 60000,

      maxDailyStepGoalsCount: 6,

      maxPointsPerDay: 10000,
      maxPointsPerWeekDay: 10000,
      maxPointsPerWeekendDay: 10000,
    });
  });

  it('check correct calculate interval 5 days', () => {
    const steps = generateStepsData([0, 10000, 10000, 5000, 0, 0, 0, 0, 15000, 15000, 10000]);
    const result = calculateUserMetrics(mocks.user, steps[0].list);

    expect(result).toEqual({
      ...mocks.metrics,
      points: 65000,
      maxPointsPerFiveDaysInRow: 40000,
      maxPointsPerSevenDaysInRow: 40000,

      maxDailyStepGoalsCount: 3,

      maxPointsPerDay: 15000,
      maxPointsPerWeekDay: 15000,
      maxPointsPerWeekendDay: 0,
    });
  });

  it('check when goal = 0', () => {
    const steps = generateStepsData([1000, 2000, 3000], 0);
    const result = calculateUserMetrics(mocks.user, steps[0].list);

    expect(result).toEqual({
      ...mocks.metrics,
      points: 6000,
      maxPointsPerFiveDaysInRow: 6000,
      maxPointsPerSevenDaysInRow: 6000,

      maxDailyStepGoalsCount: 0,

      maxPointsPerDay: 3000,
      maxPointsPerWeekDay: 3000,
      maxPointsPerWeekendDay: 0,
    });
  });
});
