import CorrectMath from '@/utils/CorrectMath';

const sumArrayElements = (arr: number[]) =>
  arr.reduce((previous, current) => CorrectMath.addition(previous, current), 0);

export const getPointsPerSomeDaysInRow = (originalDayPoints: number[], daysCount: number) => {
  const dayPoints = [...originalDayPoints];

  if (daysCount > dayPoints.length) {
    const emptyDaysCount = daysCount - dayPoints.length;
    const emptyDays: number[] = Array(emptyDaysCount).fill(0);

    dayPoints.push(...emptyDays);
  }

  const allPointIntervals = [];

  for (let j = 0; j <= dayPoints.length - daysCount; j++) {
    const subarray = dayPoints.slice(j, j + daysCount);
    allPointIntervals.push(subarray);
  }

  return Math.max(...allPointIntervals.map(sumArrayElements));
};
