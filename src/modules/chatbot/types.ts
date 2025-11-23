import { Keyboard } from 'vk-io';

export enum VkBotCallbackTypes {
  confirmation = 'confirmation',
  message_new = 'message_new',
  posts_mention = 'posts_mention',
  stories_mention = 'stories_mention',
  message_deny = 'message_deny',
  message_allow = 'message_allow',
}

export interface VkBotHashtagMention {
  user_id: number;
  hashtag_matched: string[];
  owner_id: number;
}

export interface VkBotMessageThroughCallBack {
  entity_version: number;
  date: number;
  from_id: number;
  id: number;
  out: number;
  attachments: [];
  conversation_message_id: number;
  fwd_messages: [];
  important: boolean;
  is_hidden: boolean;
  payload: string;
  peer_id: number;
  random_id: number;
  text: string;
}

export type VkBotMessageThroughLongPoll = {
  peer_id: number;
  text: string;
};

export type VkBotMessage = VkBotMessageThroughCallBack | VkBotMessageThroughLongPoll;

export type VkBotSendMessageParamsType =
  | { keyboard?: Keyboard }
  | { template?: string }
  | { message?: string };

export type VkBotSendStickersResponse = {
  response: {
    count: number;
    items: {
      user_id: number;
      is_successful: boolean;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      error: any;
    };
  };
};

export enum VkBotMenuLabelsTypes {
  FAQ = 'FAQ',
  BUY = 'Купить AXE',
  OPEN_APP = 'Открыть эпичный вызов',
}

export enum VkBotCommandMessagesTypes {
  RESTART_BOT = '/restart',
  GIVE_NEW_MASK_NOTIFY = '/maskNotify',
}
