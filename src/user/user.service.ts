import { Injectable } from '@nestjs/common';
import type { User } from './user.entity.js';
import { UserRepository } from './user.repository.js';

@Injectable()
export class UserService {
  constructor(private readonly users: UserRepository) {}

  findAll(): Promise<User[]> {
    return this.users.findAll();
  }
}
