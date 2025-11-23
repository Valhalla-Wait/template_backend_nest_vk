// NOTE
// 3 цели:
// - рассчитать Axe шаги на основании ВК шагов
// - обновить пользовательские достижения исходя из результатов
// - обновить пользовательские метрики
//
// Axe шаги = axe шаги = автомайн + vk шаги * на модификторы ачивок + бонусы от «времен»

import { UserEntity } from '@/modules/users/entities/user.entity';
import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';

import { UserVkSteps } from '@/modules/users/dto/user.shared.dto';
import { UserAchievementEntity } from '@/modules/achievements/entities/users-achievements.entity';

import CorrectMath from '@/utils/CorrectMath';
import { calculateUserMetrics } from '@/utils/calculations/calculateUserMetrics';
import { calculateUserAchievements } from '@/utils/calculations/calculateUserAchievements';

export type CalculatedUser = Pick<
  UserEntity,
  | 'vkId'
  | 'steps'
  | 'points'
  | 'autoPoints'
  | 'eventPoints'
  | 'modifierPoints'
  | 'lastSelectedAchievementsCount'
>;

export const calculateUserPoints = (
  data: UserVkSteps[],
  users: UserEntity[],
  achievements: AchievementEntity[],
) => {
  const dataToSave: CalculatedUser[] = [];
  const dataToIgnore: Pick<UserEntity, 'vkId' | 'points'>[] = [];

  const dataAchievements: Pick<UserAchievementEntity, 'achievement' | 'user'>[] = [];

  for (let i = 0; i < data.length; i++) {
    const internalUser = data[i];
    const user = users.find(({ vkId }) => vkId === internalUser.vkId);

    // NOTE
    // Игнорируем пользователя, если:
    // - его нет в нашей базе
    // - если пользователь не выбрал команду
    if (!user || !user.team) {
      dataToIgnore.push({ points: 0, vkId: internalUser.vkId });
      continue;
    }

    // NOTE
    // Игнорируем пользователя, если:
    // - сумма шагов не обновилась с последним значением в базе
    // - количество достижений с бонусами не обновилась с последними значениями в базе

    const selectedUserAchievementsCount = user.achievements.filter((a) => Boolean(a.choice)).length;
    const stepsSum = data[i].list.reduce(
      (previous, current) => CorrectMath.addition(previous, current.steps),
      0,
    );

    const isPreviousEqualSteps = stepsSum === user.steps;
    const isPreviousEqualSelectedAchievements =
      selectedUserAchievementsCount === user.lastSelectedAchievementsCount;

    if (isPreviousEqualSteps && isPreviousEqualSelectedAchievements) {
      dataToIgnore.push({ points: user.points, vkId: user.vkId });
      continue;
    }

    //
    //
    //

    const metrics = calculateUserMetrics(user as UserEntity, internalUser.list);
    const userAchievements = calculateUserAchievements(user, metrics, achievements);

    if (userAchievements.length > 0) {
      dataAchievements.push(...userAchievements);
    }

    dataToSave.push({
      vkId: user.vkId,
      steps: stepsSum,
      points: metrics.points,
      autoPoints: metrics.autoPoints,
      eventPoints: metrics.eventPoints,
      modifierPoints: metrics.modifierPoints,
      lastSelectedAchievementsCount: selectedUserAchievementsCount,
    });
  }

  return { dataToSave, dataToIgnore, dataAchievements };
};
