import { Repository } from 'typeorm';
import { TestInjects } from '@test/types/test.types';
import { generateTestModule } from '@test/utils/generateModule';

import { UserEntity } from '@/modules/users/entities/user.entity';

import { TeamType } from '@/constants/team-type';
import { AchievementId } from '@/constants/achievement-id';

import { VkApiService } from '@/modules/vk/api.service';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { AchievementService } from '@/modules/achievements/achievements.service';

// import { VkApiUsersGetResponse } from '@/modules/vk/out.dto';
// import { AchievingType } from '@/constants/achievement-conditions';
// import { AchievementEntity } from '@/modules/achievements/entities/achievement.entity';

export const testUser = {
  vkId: 12345,
  firstName: 'Test',
  lastName: 'Test',
  withReceipt: false,
} as UserEntity;

describe('UsersService', () => {
  let usersRepository: Repository<UserEntity>;
  let vkApiService: VkApiService;
  let achievementService: AchievementService;
  let chatbotService: ChatbotService;

  const injects: TestInjects = {
    usersRepository,
    vkApiService,
    achievementService,
    chatbotService,
  };

  beforeEach(async () => {
    await generateTestModule(injects);
  });

  const selectedTeam = TeamType.druids;

  const createFindOneByIdOrErrorMock = (user: UserEntity) =>
    jest.spyOn(injects.usersService, 'findByIdOrError').mockResolvedValueOnce(user);

  const createUpdateUserMock = () =>
    jest.spyOn(injects.usersRepository, 'update').mockResolvedValue({
      raw: {},
      affected: 1,
      generatedMaps: [],
    });

  // const createFindOneAchievementMock = (id: AchievementId) =>
  //   jest.spyOn(injects.achievementsRepository, 'findOne').mockResolvedValue({
  //     id,
  //     condition: {
  //       type: AchievingType.SCANNING_RECEIPT,
  //     },
  //   } as AchievementEntity);

  const createGiveUserAchievementMock = () =>
    jest
      .spyOn(injects.achievementService, 'giveUserAchievement')
      .mockResolvedValueOnce((async () => {})());

  // const createSendGreetingMessagesMock = () =>
  //   jest.spyOn(injects.chatbotService, 'sendGreetingMessages').mockResolvedValueOnce();

  // const createGetUserProfileInfoMock = (userVkResponse: VkApiUsersGetResponse) =>
  //   jest
  //     .spyOn(injects.vkApiService, 'getUserProfileInfo')
  //     .mockResolvedValueOnce([{ ...userVkResponse }]);

  it('[UPDATE COMMAND] should update user command and give team achievement', async () => {
    const userAfterUpdateCommand = {
      ...testUser,
      team: selectedTeam,
    } as UserEntity;

    const updateMock = createUpdateUserMock();

    const findOneByIdOrErrorMock = createFindOneByIdOrErrorMock(userAfterUpdateCommand);

    const giveUserAchievementMock = createGiveUserAchievementMock();

    const result = await injects.usersService.updateCommand(
      {
        team: selectedTeam,
      },
      testUser,
    );

    expect(result).toEqual({
      message: 'Team selected successfully',
      statusCode: 200,
    });
    expect(updateMock).toHaveBeenCalledWith({ vkId: testUser.vkId }, { team: selectedTeam });
    expect(findOneByIdOrErrorMock).toHaveBeenCalledWith(testUser.vkId);
    expect(giveUserAchievementMock).toHaveBeenCalledWith(userAfterUpdateCommand, [
      AchievementId.MASKA_POSVYASHENIYA,
    ]);
  });

  it('[UPDATE COMMAND] should update user command and give team achievement with receipt', async () => {
    const userAfterUpdateCommand = injects.usersRepository.create({
      ...testUser,
      team: selectedTeam,
      withReceipt: true,
    });

    const updateMock = createUpdateUserMock();

    const findOneByIdOrErrorMock = createFindOneByIdOrErrorMock(userAfterUpdateCommand);

    const giveUserAchievementMock = createGiveUserAchievementMock();

    const result = await injects.usersService.updateCommand(
      {
        team: selectedTeam,
      },
      testUser,
    );

    expect(result).toEqual({
      message: 'Team selected successfully',
      statusCode: 200,
    });
    expect(updateMock).toHaveBeenCalledWith({ vkId: testUser.vkId }, { team: selectedTeam });
    expect(findOneByIdOrErrorMock).toHaveBeenCalledWith(testUser.vkId);
    expect(giveUserAchievementMock).toHaveBeenCalledWith(userAfterUpdateCommand, [
      AchievementId.MASKA_POSVYASHENIYA,
      AchievementId.MASKA_VODNYJ_MIR,
    ]);
  });

  it('[UPDATE COMMAND] should throw error if user already have team', async () => {
    const user = injects.usersRepository.create({
      ...testUser,
      team: TeamType.druids,
    });

    await expect(
      injects.usersService.updateCommand(
        {
          team: selectedTeam,
        },
        user,
      ),
    ).rejects.toThrow('У пользователя уже выбрана команда');
  });

  // it('[ACCEPT RECEIPT] should accept receipt if user not found', async () => {
  //   const findByIdOrErrorMock = createFindOneByIdOrErrorMock(null);

  //   const sendGreetingMessagesMock = createSendGreetingMessagesMock();

  //   const getUserProfileInfo = createGetUserProfileInfoMock({
  //     id: testUser.vkId,
  //     first_name: testUser.firstName,
  //     last_name: testUser.lastName,
  //   });

  //   const result = await injects.usersService.acceptReceipt({ user_id: testUser.vkId });

  //   expect(result).toEqual({
  //     message: 'Receipt accepted successfully',
  //     statusCode: 200,
  //   });
  //   expect(getUserProfileInfo).toHaveBeenCalledWith(['first_name', 'last_name'], [testUser.vkId]);
  //   expect(sendGreetingMessagesMock).toHaveBeenCalledWith(testUser.vkId, true);
  //   expect(findByIdOrErrorMock).toHaveBeenCalledWith(testUser.vkId, true);
  // });

  // it('[ACCEPT RECEIPT] should accept receipt if user not select team', async () => {
  //   const findByIdOrErrorMock = createFindOneByIdOrErrorMock(testUser);

  //   const updateUser = createUpdateUserMock();

  //   const result = await injects.usersService.acceptReceipt({ user_id: testUser.vkId });

  //   expect(result).toEqual({
  //     message: 'Receipt accepted successfully',
  //     statusCode: 200,
  //   });
  //   expect(findByIdOrErrorMock).toHaveBeenCalledWith(testUser.vkId, true);
  //   expect(updateUser).toHaveBeenCalledWith({ vkId: testUser.vkId }, { withReceipt: true });
  // });

  // it('[ACCEPT RECEIPT] should accept receipt if user select team', async () => {
  //   const user = injects.usersRepository.create({
  //     ...testUser,
  //     team: TeamType.druids,
  //   });
  //   const findByIdOrErrorMock = createFindOneByIdOrErrorMock(user);

  //   const findOneAchievementMock = createFindOneAchievementMock(AchievementId.MASKA_VODNYJ_MIR);

  //   const giveUserAchievement = createGiveUserAchievementMock();

  //   const updateUser = createUpdateUserMock();

  //   const result = await injects.usersService.acceptReceipt({ user_id: user.vkId });

  //   expect(result).toEqual({
  //     message: 'Receipt accepted successfully',
  //     statusCode: 200,
  //   });
  //   expect(findByIdOrErrorMock).toHaveBeenCalledWith(user.vkId, true);
  //   expect(giveUserAchievement).toHaveBeenCalledWith(user, [AchievementId.MASKA_VODNYJ_MIR]);
  //   expect(findOneAchievementMock).toHaveBeenCalledWith({
  //     where: {
  //       team: selectedTeam,
  //       condition: { type: AchievingType.SCANNING_RECEIPT },
  //     },
  //     select: {
  //       id: true,
  //     },
  //   });
  //   expect(updateUser).toHaveBeenCalledWith({ vkId: user.vkId }, { withReceipt: true });
  // });

  // it('[ACCEPT RECEIPT] should throw error if user select team and accept receipt', async () => {
  //   const findByIdOrErrorMock = createFindOneByIdOrErrorMock(testUser);

  //   const updateUser = createUpdateUserMock();

  //   const result = await injects.usersService.acceptReceipt({ user_id: testUser.vkId });

  //   expect(result).toEqual({
  //     message: 'Receipt accepted successfully',
  //     statusCode: 200,
  //   });
  //   expect(findByIdOrErrorMock).toHaveBeenCalledWith(testUser.vkId, true);
  //   expect(updateUser).toHaveBeenCalledWith({ vkId: testUser.vkId }, { withReceipt: true });
  // });
});
