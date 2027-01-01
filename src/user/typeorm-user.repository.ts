import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { TENANT_CONNECTION } from '../tenant/tenant.constants.js';
import { User } from './user.entity.js';
import { UserRepository } from './user.repository.js';

@Injectable()
export class TypeOrmUserRepository extends UserRepository {
  constructor(
    @Inject(TENANT_CONNECTION) private readonly connection: DataSource,
  ) {
    super();
  }

  findAll(): Promise<User[]> {
    return this.connection.getRepository(User).find({ order: { id: 'ASC' } });
  }
}
