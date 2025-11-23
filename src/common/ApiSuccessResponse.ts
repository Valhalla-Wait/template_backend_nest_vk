import { ApiSuccessResponseType } from '@/common/types';

export const ApiSuccessResponse = (message: string): ApiSuccessResponseType => ({
  statusCode: 200,
  message,
});
