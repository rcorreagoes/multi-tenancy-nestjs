import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource, type EntitySchema } from 'typeorm';
import { createDatabaseOptions } from '../../config/database-options.js';
import { Environment } from '../../config/environment.js';
import { TenantDataSourceFactory } from './tenant-data-source.factory.js';

export const TENANT_ENTITIES = Symbol('TENANT_ENTITIES');

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export type TenantEntities = (Function | EntitySchema)[];

@Injectable()
export class PostgresTenantDataSourceFactory extends TenantDataSourceFactory {
  constructor(
    private readonly config: ConfigService<Environment, true>,
    @Inject(TENANT_ENTITIES) private readonly entities: TenantEntities,
  ) {
    super();
  }

  create(database: string): DataSource {
    return new DataSource({
      ...createDatabaseOptions(this.config, database),
      entities: this.entities,
    });
  }
}
