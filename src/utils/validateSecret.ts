import envConfig from '@/config/envConfig';
import { ChatbotExceptions } from '@/exceptions/chatbot';

const botSecret = envConfig.chatbot.secret;

const validateCallbackSecretOrError = (value: string) => {
  if ([botSecret, value, botSecret === value].some((a) => !a)) {
    return ChatbotExceptions.Forbidden();
  }
};

export default validateCallbackSecretOrError;
