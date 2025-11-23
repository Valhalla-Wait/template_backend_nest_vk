import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';

export type Optional<T> = T | undefined;

export type Mutable<T> = { -readonly [K in keyof T]: T[K] };

@Exclude()
export class ApiSuccessResponseType {
  @Expose()
  @ApiProperty()
  readonly message: string;

  @Expose()
  @ApiProperty()
  readonly statusCode: number;
}
