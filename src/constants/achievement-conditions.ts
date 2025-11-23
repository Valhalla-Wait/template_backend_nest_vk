interface AchievingForChoosingSide {
  type: AchievingType.CHOOSING_SIDE;
}

interface AchievingForStepsPerDay {
  type: AchievingType.STEPS_PER_DAY;
  steps: number;
}

interface AchievingForStepsPerDayType {
  type: AchievingType.STEPS_PER_DAY_TYPE;
  dayType: AchievingDayType;
  steps: number;
}

interface AchievingForStepsPerIntervalDays {
  type: AchievingType.STEPS_PER_INTERVAL_OF_DAYS;
  days: PossibleAchievingDaysIntervals;
  steps: number;
}

interface AchievingForDailyStepGoals {
  type: AchievingType.DAILY_STEP_GOALS_IN_ROW;
  days: number;
}

interface AchievingForScanningReceipt {
  type: AchievingType.SCANNING_RECEIPT;
}

interface AchievingForVictory {
  type: AchievingType.VICTORY;
}

interface AchievingForParticipation {
  type: AchievingType.PARTICIPATION;
}

//
//
//

export enum PossibleAchievingDaysIntervals {
  FIVE = 5,
  SEVEN = 7,
}

export enum AchievingDayType {
  WEEKDAY = 'weekday',
  WEEKEND = 'weekend',
}

export enum AchievingType {
  CHOOSING_SIDE = 'choosing a side',
  STEPS_PER_DAY = 'steps per day',
  STEPS_PER_DAY_TYPE = 'steps per day type',
  STEPS_PER_INTERVAL_OF_DAYS = 'steps per interval of days',
  DAILY_STEP_GOALS_IN_ROW = 'daily step goals in a row',
  SCANNING_RECEIPT = 'scanning a receipt',
  VICTORY = 'victory',
  PARTICIPATION = 'participation',
}

export type AchievingCondition =
  | AchievingForChoosingSide
  | AchievingForStepsPerDay
  | AchievingForStepsPerDayType
  | AchievingForStepsPerIntervalDays
  | AchievingForDailyStepGoals
  | AchievingForScanningReceipt
  | AchievingForVictory
  | AchievingForParticipation;
