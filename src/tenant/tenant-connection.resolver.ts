import { Injectable, NotFoundException } from '@nestjs/common';
import type { Request } from 'express';
import type { DataSource } from 'typeorm';
import { TenantRepository } from './catalog/tenant.repository.js';
import { TenantConnectionProvider } from './connection/tenant-connection.provider.js';
import { TenantIdentifier } from './identification/tenant-identifier.js';

/** Liga as etapas: requisição -> tenant -> conexão. */
@Injectable()
export class TenantConnectionResolver {
  constructor(
    private readonly identifier: TenantIdentifier,
    private readonly tenants: TenantRepository,
    private readonly connections: TenantConnectionProvider,
  ) {}

  async resolve(request: Request): Promise<DataSource> {
    const host = this.identifier.identify(request);
    const tenant = await this.tenants.findByHost(host);

    if (!tenant) {
      throw new NotFoundException('Tenant não encontrado');
    }

    return this.connections.getConnection(tenant.name);
  }
}
