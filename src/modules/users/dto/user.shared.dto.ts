import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNumber, IsArray, ValidateNested } from 'class-validator';

export class UserVkStepsPerDay {
  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly date: number;

  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly goal: number;

  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly steps: number;
}

export class UserVkSteps {
  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly vkId: number;

  @Expose()
  @IsArray()
  @Type(() => UserVkStepsPerDay)
  @ValidateNested({ each: true })
  @ApiProperty({ type: UserVkStepsPerDay, isArray: true })
  readonly list: UserVkStepsPerDay[];
}
