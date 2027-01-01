import { ConfigService } from '@nestjs/config';
import type { DataSourceOptions } from 'typeorm';
import { Environment } from './environment.js';

type PostgresOptions = Extract<DataSourceOptions, { type: 'postgres' }>;

/** Opções comuns ao banco central e aos bancos dos tenants. */
export function createDatabaseOptions(
  config: ConfigService<Environment, true>,
  database: string,
): PostgresOptions {
  return {
    type: 'postgres',
    host: config.get('DB_HOST', { infer: true }),
    port: config.get('DB_PORT', { infer: true }),
    username: config.get('DB_USERNAME', { infer: true }),
    password: config.get('DB_PASSWORD', { infer: true }),
    synchronize: config.get('DB_SYNCHRONIZE', { infer: true }),
    database,
  };
}
