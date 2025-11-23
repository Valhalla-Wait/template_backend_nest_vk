import { IntegrationServiceType } from '@/auth/constants';

export interface UserTokenPayload {
  vkId: number;
}

export type IntegrationTokenPayload = {
  service: IntegrationServiceType;
};
