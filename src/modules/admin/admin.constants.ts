import { AchievementId } from '@/constants/achievement-id';
import { TeamType } from '@/constants/team-type';
import { AchievementChoice } from '@/constants/achievement-choice';
import { AddSelectQueryType } from '@/modules/admin/dto/admin.out.dto';

export const usersSelectCountQueries: AddSelectQueryType[] = [
  {
    query: 'COUNT(CASE WHEN user.is_created_chat_bot = true THEN 1 END)::int',
    alias: 'createdChatBot',
  },
  {
    query: 'COUNT(CASE WHEN user.is_created_chat_bot = false THEN 1 END)::int',
    alias: 'createdApp',
  },
  {
    query: 'COUNT(CASE WHEN user.team IS NOT NULL THEN 1 END)::int',
    alias: 'withStickers',
  },
  {
    query: 'COUNT(CASE WHEN user.with_receipt = true THEN 1 END)::int',
    alias: 'withCheck',
  },
  {
    query: 'COUNT(CASE WHEN user.with_receipt = true AND user.team IS NOT NULL THEN 1 END)::int',
    alias: 'withCheckAndCheckAchievement',
  },
  {
    query: `COUNT(CASE WHEN user.team = '${TeamType.druids}' THEN 1 END)::int`,
    alias: 'druids',
  },
  {
    query: `COUNT(CASE WHEN user.team = '${TeamType.cyborgs}' THEN 1 END)::int`,
    alias: 'cyborgs',
  },
];

export const finishedAchievements = [
  AchievementId.MASKA_TYSYACHA_AROMATOV,
  AchievementId.MASKA_DOSTIGATORA,
];

export const usersAchievementsChoicesSelectCountQueries = [
  {
    query: `COUNT(CASE WHEN userAchievement.choice = '${AchievementChoice.first}' THEN 1 END)::int`,
    alias: 'passive',
  },
  {
    query: `COUNT(CASE WHEN userAchievement.choice = '${AchievementChoice.second}' THEN 1 END)::int`,
    alias: 'active',
  },
];
