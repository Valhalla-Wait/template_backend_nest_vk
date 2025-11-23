import { Request } from 'express';
import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager';
import { ExecutionContext, Injectable, UseInterceptors, applyDecorators } from '@nestjs/common';

type Seconds = number;

@Injectable()
export class HttpCacheInterceptor extends CacheInterceptor {
  trackBy(context: ExecutionContext): string | undefined {
    const req = context.switchToHttp().getRequest() as Request;
    const key = `${req.method} ${req.url}`;

    return key;
  }
}

@Injectable()
export class VkBotCacheInterceptor extends CacheInterceptor {
  trackBy(context: ExecutionContext): string | undefined {
    const req = context.switchToHttp().getRequest() as Request;
    if (req.body?.event_id) {
      return req.body.event_id;
    }
    return undefined;
  }
}

export function Cache(time?: Seconds) {
  const arr = [UseInterceptors(HttpCacheInterceptor)];

  if (time) {
    arr.unshift(CacheTTL(time * 1000));
  }

  return applyDecorators(...arr);
}
