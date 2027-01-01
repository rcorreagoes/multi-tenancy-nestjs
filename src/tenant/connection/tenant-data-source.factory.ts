import type { DataSource } from 'typeorm';

/** Cria a conexão, ainda fechada, com o banco de um tenant. */
export abstract class TenantDataSourceFactory {
  abstract create(database: string): DataSource;
}
