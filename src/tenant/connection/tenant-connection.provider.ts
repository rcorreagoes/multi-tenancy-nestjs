import type { DataSource } from 'typeorm';

/** Entrega uma conexão aberta com o banco de um tenant. */
export abstract class TenantConnectionProvider {
  abstract getConnection(database: string): Promise<DataSource>;
}
