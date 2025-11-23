import { TestInjects } from '@test/types/test.types';
import { generateTestModule } from '@test/utils/generateModule';
import { ChatbotService } from '@/modules/chatbot/chatbot.service';
import { VkBotMenuLabelsTypes } from '@/modules/chatbot/types';

export const unknownUserMessageBotWarning = 'user send unknown message';

const getUserMessage = (text: string) => ({
  peer_id: 1234,
  text,
});

describe('ChatbotService', () => {
  let chatbotService: ChatbotService;

  const injects: TestInjects = {
    chatbotService,
  };

  beforeEach(async () => {
    await generateTestModule(injects);
  });

  it('[VALIDATE USER MESSAGE] should send user warning', async () => {
    const result = await injects.chatbotService['validateUserMessage'](getUserMessage('some text'));
    expect(result).toBeUndefined();
  });

  it('[VALIDATE USER MESSAGE] should skip send user warning', async () => {
    const result = await injects.chatbotService['validateUserMessage'](
      getUserMessage(VkBotMenuLabelsTypes.OPEN_APP),
    );
    expect(result).toBeUndefined();
  });
});
