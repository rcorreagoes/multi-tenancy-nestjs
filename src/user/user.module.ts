import { Module } from '@nestjs/common';
import { TypeOrmUserRepository } from './typeorm-user.repository.js';
import { UserController } from './user.controller.js';
import { UserRepository } from './user.repository.js';
import { UserService } from './user.service.js';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    { provide: UserRepository, useClass: TypeOrmUserRepository },
  ],
})
export class UserModule {}
