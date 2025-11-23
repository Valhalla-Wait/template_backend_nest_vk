import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { ArrayMinSize, IsArray } from 'class-validator';

Exclude();
export class SendingStickersDto {
  @Expose()
  @IsArray()
  @ApiProperty()
  @ArrayMinSize(1)
  readonly ids: number[];
}
