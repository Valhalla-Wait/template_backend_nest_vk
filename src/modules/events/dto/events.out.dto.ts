import { PickType } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';

import { OutputUser } from '@/common/dto';

@Exclude()
export class OutputCurrentEventTeam extends PickType(OutputUser, ['team']) {}
