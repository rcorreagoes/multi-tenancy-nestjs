import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './tenant.entity.js';
import { TenantRepository } from './tenant.repository.js';

@Injectable()
export class TypeOrmTenantRepository extends TenantRepository {
  constructor(
    @InjectRepository(Tenant)
    private readonly repository: Repository<Tenant>,
  ) {
    super();
  }

  findByHost(host: string): Promise<Tenant | null> {
    return this.repository.findOneBy({ host });
  }
}
