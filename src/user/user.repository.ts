import type { User } from './user.entity.js';

export abstract class UserRepository {
  abstract findAll(): Promise<User[]>;
}
