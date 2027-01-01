import { Controller, Get } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiHeader,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import { TENANT_HEADER } from '../tenant/identification/header-tenant-identifier.js';
import { UserResponseDto } from './dto/user-response.dto.js';
import { UserService } from './user.service.js';

@ApiTags('user')
@ApiHeader({
  name: TENANT_HEADER,
  description: 'Identificador do tenant',
  required: true,
  example: 'acme.local',
})
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOkResponse({ type: [UserResponseDto] })
  @ApiBadRequestResponse({ description: 'Header do tenant ausente' })
  @ApiNotFoundResponse({ description: 'Tenant não encontrado' })
  @ApiServiceUnavailableResponse({ description: 'Banco indisponível' })
  async findAll(): Promise<UserResponseDto[]> {
    const users = await this.userService.findAll();
    return users.map((user) => UserResponseDto.fromEntity(user));
  }
}
