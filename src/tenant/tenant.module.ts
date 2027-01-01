import { type DynamicModule, Module, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { Request } from 'express';
import { Tenant } from './catalog/tenant.entity.js';
import { TenantRepository } from './catalog/tenant.repository.js';
import { TypeOrmTenantRepository } from './catalog/typeorm-tenant.repository.js';
import { CachedTenantConnectionProvider } from './connection/cached-tenant-connection.provider.js';
import {
  PostgresTenantDataSourceFactory,
  TENANT_ENTITIES,
  type TenantEntities,
} from './connection/postgres-tenant-data-source.factory.js';
import { TenantConnectionProvider } from './connection/tenant-connection.provider.js';
import { TenantDataSourceFactory } from './connection/tenant-data-source.factory.js';
import { HeaderTenantIdentifier } from './identification/header-tenant-identifier.js';
import { TenantIdentifier } from './identification/tenant-identifier.js';
import { TenantConnectionResolver } from './tenant-connection.resolver.js';
import { TENANT_CONNECTION } from './tenant.constants.js';

@Module({})
export class TenantModule {
  /** @param entities entidades que existem no banco de cada tenant */
  static forRoot(entities: TenantEntities): DynamicModule {
    return {
      module: TenantModule,
      global: true,
      imports: [TypeOrmModule.forFeature([Tenant])],
      providers: [
        { provide: TENANT_ENTITIES, useValue: entities },
        { provide: TenantIdentifier, useClass: HeaderTenantIdentifier },
        { provide: TenantRepository, useClass: TypeOrmTenantRepository },
        {
          provide: TenantDataSourceFactory,
          useClass: PostgresTenantDataSourceFactory,
        },
        {
          provide: TenantConnectionProvider,
          useClass: CachedTenantConnectionProvider,
        },
        TenantConnectionResolver,
        {
          provide: TENANT_CONNECTION,
          scope: Scope.REQUEST,
          inject: [REQUEST, TenantConnectionResolver],
          useFactory: (request: Request, resolver: TenantConnectionResolver) =>
            resolver.resolve(request),
        },
      ],
      exports: [TENANT_CONNECTION],
    };
  }
}
