import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

import { TeamType } from '@/constants/team-type';
import { UserVkSteps } from '@/modules/users/dto/user.shared.dto';

@Exclude()
export class CreateUserDto {
  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly vkId: number;

  @Expose()
  @IsString()
  @ApiProperty()
  readonly firstName: string;

  @Expose()
  @IsString()
  @ApiProperty()
  readonly lastName: string;

  @Expose()
  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional()
  readonly isStartChatBot?: boolean;

  @Expose()
  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional()
  readonly withReceipt?: boolean;
}

@Exclude()
export class UpdateUserTeamDto {
  @Expose()
  @IsEnum(TeamType)
  @ApiProperty({ enum: TeamType })
  readonly team: TeamType;
}

@Exclude()
export class UpdateUsersStepsDto {
  @Expose()
  @IsArray()
  @Type(() => UserVkSteps)
  @ValidateNested({ each: true })
  @ApiProperty({ type: UserVkSteps, isArray: true })
  readonly data: UserVkSteps[];
}

@Exclude()
export class NotifyReceiptDto {
  @Expose()
  @IsNumber()
  @ApiProperty()
  readonly user_id: number;
}
