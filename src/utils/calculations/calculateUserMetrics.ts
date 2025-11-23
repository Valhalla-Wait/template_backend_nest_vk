import Dater from '@/utils/Dater';
import CorrectMath from '@/utils/CorrectMath';
import { UserVkStepsPerDay } from '@/modules/users/dto/user.shared.dto';

import { BonusImpact } from '@/constants/bonus-impact';
import { AchievementChoice } from '@/constants/achievement-choice';
import { PossibleAchievingDaysIntervals } from '@/constants/achievement-conditions';
import { getPointsPerSomeDaysInRow } from '@/utils/calculations/getPointsPerSomeDaysInRow';

import { UserEntity } from '@/modules/users/entities/user.entity';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

export interface UserMetrics {
  points: number;
  autoPoints: number;
  eventPoints: number;
  modifierPoints: number;

  maxPointsPerDay: number;
  maxPointsPerWeekDay: number;
  maxPointsPerWeekendDay: number;
  maxPointsPerFiveDaysInRow: number;
  maxPointsPerSevenDaysInRow: number;
  maxDailyStepGoalsCount: number;
}

const getAchievementBonuses = ({ choice, achievement }: UserAchievementEntity) => {
  const result: { bonus: number; impact: BonusImpact } = {
    bonus: 0,
    impact: BonusImpact.addition,
  };

  if (choice === AchievementChoice.first) {
    result.bonus = achievement.firstChoiceBonus;
    result.impact = achievement.firstChoiceBonusImpact;
  }

  if (choice === AchievementChoice.second) {
    result.bonus = achievement.secondChoiceBonus;
    result.impact = achievement.secondChoiceBonusImpact;
  }

  return result;
};

const calculateDayBonuses = (
  { achievements, events }: UserEntity,
  date: UserVkStepsPerDay['date'],
) => {
  let modifier = 0;
  let autoPoints = 0;
  let eventPoints = 0;

  if (achievements.length > 0) {
    for (let i = 0; i < achievements.length; i++) {
      const achievement = achievements[i];

      if (!achievement.date || !achievement.choice) continue;
      if (Dater.isAfterDay(achievement.date, date)) continue;

      const { bonus, impact } = getAchievementBonuses(achievement);

      if (impact === BonusImpact.addition) autoPoints = CorrectMath.addition(autoPoints, bonus);
      if (impact === BonusImpact.multiplication) modifier = CorrectMath.addition(modifier, bonus);
    }
  }

  if (events.length > 0) {
    const event = events.find((a) => Dater.isEqualDays(Dater.getMoscowTimeStamp(a.date), date));
    if (event) eventPoints = event.bonus;
  }

  return {
    autoPoints,
    eventPoints,
    // TODO: check
    modifier: modifier === 0 ? 0 : modifier > 1 ? modifier - 1 : modifier,
  };
};

const calculateDayPoints = (user: UserEntity, day: UserVkStepsPerDay) => {
  const { modifier, autoPoints, eventPoints } = calculateDayBonuses(user, day.date);

  const modifierPoints = CorrectMath.multiplication(day.steps, modifier);

  return {
    autoPoints,
    eventPoints,
    modifierPoints,
    isWeekend: Dater.isWeekendDay(day.date),
    points: CorrectMath.addition(
      CorrectMath.addition(day.steps, modifierPoints),
      CorrectMath.addition(autoPoints, eventPoints),
    ),
  };
};

export const calculateUserMetrics = (user: UserEntity, days: UserVkStepsPerDay[]): UserMetrics => {
  let points = 0;
  let autoPoints = 0;
  let eventPoints = 0;
  let modifierPoints = 0;
  let dailyStepGoalsCounter = 0;

  let maxPointsPerDay = 0;
  let maxPointsPerWeekDay = 0;
  let maxPointsPerWeekendDay = 0;
  let maxDailyStepGoalsCount = 0;

  const daysPoints = [];

  for (let j = 0; j < days.length; j++) {
    const day = days[j];

    const dayResult = calculateDayPoints(user, day);
    daysPoints.push(dayResult.points);

    points = CorrectMath.addition(points, dayResult.points);
    autoPoints = CorrectMath.addition(autoPoints, dayResult.autoPoints);
    eventPoints = CorrectMath.addition(eventPoints, dayResult.eventPoints);
    modifierPoints = CorrectMath.addition(modifierPoints, dayResult.modifierPoints);

    if (dayResult.points > maxPointsPerDay) {
      maxPointsPerDay = dayResult.points;
    }

    if (dayResult.isWeekend) {
      maxPointsPerWeekendDay = Math.max(maxPointsPerWeekendDay, dayResult.points);
    } else {
      maxPointsPerWeekDay = Math.max(maxPointsPerWeekDay, dayResult.points);
    }

    if (day.goal > 0 && day.steps >= day.goal) {
      dailyStepGoalsCounter++;

      if (dailyStepGoalsCounter > maxDailyStepGoalsCount) {
        maxDailyStepGoalsCount = dailyStepGoalsCounter;
      }
    } else {
      dailyStepGoalsCounter = 0;
    }
  }

  const maxPointsPerFiveDaysInRow = getPointsPerSomeDaysInRow(
    daysPoints,
    PossibleAchievingDaysIntervals.FIVE,
  );

  const maxPointsPerSevenDaysInRow = getPointsPerSomeDaysInRow(
    daysPoints,
    PossibleAchievingDaysIntervals.SEVEN,
  );

  return {
    points,
    autoPoints,
    eventPoints,
    modifierPoints,

    maxPointsPerDay,
    maxPointsPerWeekDay,
    maxPointsPerWeekendDay,
    maxPointsPerFiveDaysInRow,
    maxPointsPerSevenDaysInRow,
    maxDailyStepGoalsCount,
  };
};
