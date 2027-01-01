import { ApiProperty } from '@nestjs/swagger';
import type { User } from '../user.entity.js';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 'Ana' })
  name!: string;

  static fromEntity({ id, name }: User): UserResponseDto {
    return { id, name };
  }
}
