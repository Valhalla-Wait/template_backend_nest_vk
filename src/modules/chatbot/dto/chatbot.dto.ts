import {
  VkBotCallbackTypes,
  VkBotHashtagMention,
  VkBotMessageThroughCallBack,
} from '@/modules/chatbot/types';

export type VkBotCallbackDto =
  | VkBotCallbackMessageDto
  | VkBotCallbackPostDto
  | VkBotCallbackConfirmationDto
  | VkBotCallbackAllowMessageDto
  | VkBotCallbackDenyMessageDto
  | VkBotCallbackStoryDto;

export interface VkBotCallbackMessageDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.message_new;
  object: { message: VkBotMessageThroughCallBack };
}

export interface VkBotCallbackPostDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.posts_mention;
  object: VkBotHashtagMention;
}

export interface VkBotCallbackStoryDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.stories_mention;
  object: { user_id: number; hashtag_matched: string[] };
}

export interface VkBotCallbackAllowMessageDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.message_allow;
  object: { user_id: number };
}

export interface VkBotCallbackDenyMessageDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.message_deny;
  object: { user_id: number };
}

export interface VkBotCallbackConfirmationDto extends VkBotCallbackDtoBase {
  type: VkBotCallbackTypes.confirmation;
}

export interface VkBotCallbackDtoBase {
  secret: string;
  group_id: number;
  event_id: string;
}
