import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsString, ValidateNested } from 'class-validator';

@Exclude()
export class SettingsDto {
  @Expose()
  @IsString()
  @ApiProperty()
  readonly name: string;

  @Expose()
  @IsBoolean()
  @ApiProperty()
  readonly isEnabled: boolean;
}

@Exclude()
export class UpdateSettingsDto {
  @Expose()
  @IsArray()
  @ArrayMinSize(1)
  @Type(() => SettingsDto)
  @ValidateNested({ each: true })
  @ApiProperty({ type: SettingsDto, isArray: true })
  readonly settings: SettingsDto[];
}
